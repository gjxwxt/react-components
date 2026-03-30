import React, { useContext, useEffect, useRef } from 'react';
import { Drawer } from 'antd';
import type { DrawerProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';

type InternalProDrawerProps = ProDrawerProps & {
  'data-testid'?: string;
};

export interface ProDrawerProps extends Omit<DrawerProps, 'open'> {
  /** 抽屉显示状态 */
  drawerVisible?: boolean;
  /** 嵌套抽屉展开时对父抽屉额外增加的宽/高，支持 px / % 两种语义 */
  autoWidth?: string | number;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

type InlineStyleSnapshot = {
  value: string;
  priority: string;
};

const DrawerParentClassContext = React.createContext<string | null>(null);

function parseSizeNumber(value: string): number {
  const parsed = Number.parseFloat(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function resolveSizeUnit(value: string): '%' | 'px' {
  return value.includes('%') ? '%' : 'px';
}

function normalizeSizeText(value: string): string {
  return value.trim().toLowerCase();
}

function resolveCssSizeText(value: string | number, fallbackUnit: '%' | 'px'): string {
  if (typeof value === 'number') {
    return `${value}${fallbackUnit === '%' ? 'px' : fallbackUnit}`;
  }

  const normalizedValue = normalizeSizeText(value);
  if (!normalizedValue) {
    return '';
  }

  return normalizedValue.includes('%') || normalizedValue.includes('px')
    ? normalizedValue
    : `${normalizedValue}${fallbackUnit === '%' ? 'px' : fallbackUnit}`;
}

function resolveIncrementSize(currentParentSizeText: string, autoWidth: string | number): string {
  const normalizedParentSizeText = normalizeSizeText(currentParentSizeText);
  if (!normalizedParentSizeText) {
    return '';
  }

  const parentSizeValue = parseSizeNumber(normalizedParentSizeText);
  const parentSizeUnit = resolveSizeUnit(normalizedParentSizeText);
  const autoWidthText = resolveCssSizeText(autoWidth, parentSizeUnit);
  const autoWidthValue = parseSizeNumber(autoWidthText);

  if (!autoWidthValue) {
    return normalizedParentSizeText;
  }

  const autoWidthUnit = resolveSizeUnit(autoWidthText);

  if (parentSizeUnit === autoWidthUnit) {
    return `${parentSizeValue + autoWidthValue}${parentSizeUnit}`;
  }

  // 父抽屉本身用像素时，优先保持像素体系，百分比增量也按父尺寸换算。
  if (parentSizeUnit === 'px' && autoWidthUnit === '%') {
    const nextSizeValue = parentSizeValue + (parentSizeValue * autoWidthValue) / 100;
    return `${nextSizeValue}px`;
  }

  // 父抽屉是百分比时无法安全换算为绝对值，保留为 calc 表达式更符合真实语义。
  return `calc(${normalizedParentSizeText} + ${autoWidthText})`;
}

function resolveSizeAxis(placement: DrawerProps['placement']): 'width' | 'height' {
  return placement === 'top' || placement === 'bottom' ? 'height' : 'width';
}

function mergeClassName(...values: Array<string | undefined>): string | undefined {
  const merged = values.filter(Boolean).join(' ').trim();
  return merged || undefined;
}

function findDrawerRootByInstanceClass(instanceClassName: string | null): HTMLElement | null {
  if (!instanceClassName) {
    return null;
  }

  const drawerContent = document.querySelector(`.${instanceClassName}`) as HTMLElement | null;
  return drawerContent?.closest('.ant-drawer') as HTMLElement | null;
}

function scheduleNextFrame(callback: () => void): number {
  if (typeof window.requestAnimationFrame === 'function') {
    return window.requestAnimationFrame(callback);
  }

  return window.setTimeout(callback, 16);
}

function cancelScheduledFrame(frameId: number): void {
  if (typeof window.cancelAnimationFrame === 'function') {
    window.cancelAnimationFrame(frameId);
    return;
  }

  window.clearTimeout(frameId);
}

export const ProDrawer: React.FC<ProDrawerProps> = (rawProps) => {
  const props = rawProps as InternalProDrawerProps;
  const {
    drawerVisible = false,
    autoWidth = '10%',
    dataTestid,
    className,
    placement = 'right',
    width,
    height,
    children,
    ...rest
  } = props;
  const scope = dataTestid ?? 'pro-drawer';
  const testId = props['data-testid'] ?? createTestId(scope, 'drawer');
  const instanceClassRef = useRef(`pro-drawer-instance-${Math.random().toString(36).slice(2, 10)}`);
  const parentInstanceClass = useContext(DrawerParentClassContext);
  const parentStyleRef = useRef<InlineStyleSnapshot | null>(null);

  useEffect(() => {
    if (!drawerVisible) {
      return;
    }

    const axis = resolveSizeAxis(placement);
    let parentContentWrapper: HTMLElement | null = null;
    let frameId = 0;
    let attemptCount = 0;

    const applyParentExpansion = () => {
      const resolvedParentDrawer = findDrawerRootByInstanceClass(parentInstanceClass);
      if (!resolvedParentDrawer) {
        if (attemptCount < 5) {
          attemptCount += 1;
          frameId = scheduleNextFrame(applyParentExpansion);
        }
        return;
      }

      parentContentWrapper = resolvedParentDrawer.querySelector(
        '.ant-drawer-content-wrapper',
      ) as HTMLElement | null;
      if (!parentContentWrapper) {
        return;
      }

      parentStyleRef.current = {
        value: parentContentWrapper.style.getPropertyValue(axis),
        priority: parentContentWrapper.style.getPropertyPriority(axis),
      };

      const originalSize = parentStyleRef.current.value;
      const wrapperSize =
        parentContentWrapper.style[axis] ||
        window.getComputedStyle(parentContentWrapper).getPropertyValue(axis);

      const currentParentSizeText = originalSize || wrapperSize;
      // 内层抽屉打开后，临时放大父抽屉尺寸，避免内容区被裁切。
      // 只操作 content wrapper，避免误伤根节点导致蒙层与定位容器一起偏移。
      const nextSize = resolveIncrementSize(currentParentSizeText, autoWidth);
      if (!nextSize) {
        return;
      }

      parentContentWrapper.style.setProperty(axis, nextSize, 'important');
    };

    applyParentExpansion();

    return () => {
      if (frameId) {
        cancelScheduledFrame(frameId);
      }

      const styleSnapshot = parentStyleRef.current;
      if (!styleSnapshot || !parentContentWrapper) {
        return;
      }

      if (styleSnapshot.value) {
        parentContentWrapper.style.setProperty(axis, styleSnapshot.value, styleSnapshot.priority);
      } else {
        parentContentWrapper.style.removeProperty(axis);
      }
    };
  }, [autoWidth, drawerVisible, parentInstanceClass, placement]);

  return (
    <DrawerParentClassContext.Provider value={instanceClassRef.current}>
      <Drawer
        {...rest}
        open={drawerVisible}
        placement={placement}
        width={width}
        height={height}
        className={mergeClassName(className, instanceClassRef.current)}
        data-testid={testId}
      >
        {children}
      </Drawer>
    </DrawerParentClassContext.Provider>
  );
};
