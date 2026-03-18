import React, { useEffect, useRef } from 'react';
import { Drawer } from 'antd';
import type { DrawerProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProDrawerProps extends Omit<DrawerProps, 'open'> {
  drawerVisible?: boolean;
  autoWidth?: string | number;
  dataTestid?: string;
}

let drawerSequence = 0;

function parseSizeNumber(value: string): number {
  const parsed = Number.parseFloat(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function resolveSizeAxis(placement: DrawerProps['placement']): 'width' | 'height' {
  return placement === 'top' || placement === 'bottom' ? 'height' : 'width';
}

function mergeClassName(...values: Array<string | undefined>): string | undefined {
  const merged = values.filter(Boolean).join(' ').trim();
  return merged || undefined;
}

export const ProDrawer: React.FC<ProDrawerProps> = ({
  drawerVisible = false,
  autoWidth = '10%',
  dataTestid,
  className,
  placement = 'right',
  width,
  height,
  ...rest
}) => {
  const scope = dataTestid ?? 'pro-drawer';
  const instanceClassRef = useRef(`pro-drawer-instance-${drawerSequence++}`);
  const parentSizeRef = useRef<string | null>(null);

  useEffect(() => {
    if (!drawerVisible) {
      return;
    }

    const axis = resolveSizeAxis(placement);
    let adjustedParent: HTMLElement | null = null;
    const timer = window.setTimeout(() => {
      const currentDrawer = document.querySelector(`.${instanceClassRef.current}`) as HTMLElement | null;
      if (!currentDrawer) {
        return;
      }

      const currentRootDrawer = currentDrawer.closest('.ant-drawer');
      let parent = currentRootDrawer?.parentElement ?? null;
      let parentDrawer: HTMLElement | null = null;

      while (parent && parent !== document.documentElement) {
        if (parent.classList.contains('ant-drawer')) {
          parentDrawer = parent;
          break;
        }
        parent = parent.parentElement;
      }

      if (!parentDrawer) {
        return;
      }

      adjustedParent = parentDrawer;
      const parentContentWrapper = parentDrawer.querySelector('.ant-drawer-content-wrapper') as HTMLElement | null;
      const originalSize = parentDrawer.style[axis] || '';
      parentSizeRef.current = originalSize;

      const wrapperSize = parentContentWrapper
        ? parentContentWrapper.style[axis] || window.getComputedStyle(parentContentWrapper).getPropertyValue(axis)
        : '';

      const currentParentSize = parseSizeNumber(
        originalSize || wrapperSize || window.getComputedStyle(parentDrawer).getPropertyValue(axis),
      );
      const autoWidthText = String(autoWidth ?? '');
      const autoWidthValue = parseSizeNumber(autoWidthText);
      const childSize = axis === 'width' ? width : height;
      const isPercentMode = typeof childSize === 'string' && childSize.includes('%');

      const nextSize = isPercentMode
        ? `${currentParentSize + autoWidthValue}%`
        : `${currentParentSize + autoWidthValue}px`;

      parentDrawer.style.setProperty(axis, nextSize, 'important');
    }, 0);

    return () => {
      window.clearTimeout(timer);
      if (adjustedParent) {
        adjustedParent.style[axis] = parentSizeRef.current ?? '';
      }
    };
  }, [autoWidth, drawerVisible, height, placement, width]);

  return (
    <Drawer
      {...rest}
      open={drawerVisible}
      placement={placement}
      width={width}
      height={height}
      className={mergeClassName(className, instanceClassRef.current)}
      data-testid={createTestId(scope, 'drawer')}
    />
  );
};

