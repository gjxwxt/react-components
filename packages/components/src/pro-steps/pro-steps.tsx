import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Button, Steps } from 'antd';
import type { StepsProps, StepProps } from 'antd';

import { useLocale } from '../locale/useLocale';
import { useStyles } from './style';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

/**
 * 每一个步骤项的数据项扩展自 antd StepProps
 */
export interface ProStepItem extends Omit<StepProps, 'content'> {
  /**
   * 步骤内容面板
   * ⚠️ 覆盖了 antd 的 content 属性（原本是描述文字），描述文字请改用 description
   * 可选；当仅作为纯步骤条展示时可以不传
   */
  panel?: React.ReactNode;
  /**
   * 进入下一步前的通用守卫
   * 适合在这里组合 Form、Table、Upload 或任意业务 ref 的校验逻辑
   */
  beforeNext?: ProStepsGuard;
  /**
   * 离开当前步骤前的通用守卫
   * 返回 false 或 Promise.reject 时阻止跳转
   */
  beforeLeave?: ProStepsGuard;
}

export type ProStepsAction = 'next' | 'prev' | 'jump' | 'finish';

export interface ProStepsGuardContext {
  /** 当前所在步骤索引 */
  current: number;
  /** 目标步骤索引；完成时为 null */
  target: number | null;
  /** 总步骤数 */
  total: number;
  /** 本次触发类型 */
  action: ProStepsAction;
  /** 是否为向前流转 */
  isForward: boolean;
}

export type ProStepsGuard = (context: ProStepsGuardContext) => boolean | Promise<boolean>;

export interface ProStepsContextValue {
  /** 当前所在步骤索引 */
  current: number;
  /** 总步骤数 */
  total: number;
  /** 是否为第一步 */
  isFirst: boolean;
  /** 是否为最后一步 */
  isLast: boolean;
  /**
   * 尝试进入下一步
   * 会触发当前步骤的 beforeNext / beforeLeave 守卫
   */
  next: () => Promise<void>;
  /**
   * 回到上一步
   * 不会触发校验逻辑
   */
  prev: () => void;
  /**
   * 跳转到指定步骤
   * @param index 目标步骤索引
   */
  goTo: (index: number) => Promise<void>;
  /** 跳转中的加载状态 */
  loading: boolean;
}

export interface ProStepsProps extends Omit<StepsProps, 'items' | 'current' | 'onChange'> {
  /** 步骤项列表（包含对应的内容面板） */
  items: ProStepItem[];
  /**
   * 受控模式：当前步骤索引
   * ⚠️ 与 initialStep 同时传入时，其优先级最高
   */
  current?: number;
  /** 状态切换的回调（常用于受控模式） */
  onChange?: (current: number) => void;
  /**
   * 非受控模式：初始步骤索引
   * @default 0
   */
  initialStep?: number;
  /**
   * 是否允许通过点击步骤条直接跳转
   * ⚠️ 仅限制内部手动点击行为。受控模式下外部修改 current 不受此限。
   * @default false
   */
  allowJump?: boolean;
  /** 完成所有步骤后的回调 */
  onFinish?: () => void | Promise<unknown>;
  /** 自定义底部操作区，不传时根据 onFinish 存在情况决定是否渲染默认按钮 */
  renderFooter?: (ctx: ProStepsContextValue) => React.ReactNode;
  /** 默认底部操作区对齐方式 */
  footerAlign?: 'left' | 'center' | 'right';
  /** 默认底部操作区容器类名 */
  footerClassName?: string;
  /** 默认底部操作区容器样式 */
  footerStyle?: React.CSSProperties;
  /** 隐藏默认底部按钮区 */
  hideFooter?: boolean;
  /** 自定义"上一步"文案 */
  prevText?: React.ReactNode;
  /** 自定义"下一步"文案 */
  nextText?: React.ReactNode;
  /** 自定义"完成"文案 */
  finishText?: React.ReactNode;
  /**
   * @deprecated 请使用 direction="horizontal" 配套样式类。
   * 强制水平紧凑布局
   */
  isHorizontal?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
  /**
   * 自定义扩展内容
   * 渲染在步骤面板下方，页脚上方，常用于协议声明、备注说明等。
   */
  children?: React.ReactNode;
}

// ─────────────────────────────────────────────
// Context & Hook
// ─────────────────────────────────────────────

export const ProStepsContext = createContext<ProStepsContextValue | null>(null);

export function useProSteps(): ProStepsContextValue {
  const ctx = useContext(ProStepsContext);
  if (!ctx) {
    throw new Error('useProSteps must be used inside <ProSteps>');
  }
  return ctx;
}

// ─────────────────────────────────────────────
// Logic Helpers
// ─────────────────────────────────────────────

async function runGuard(
  guard: ProStepsGuard | undefined,
  context: ProStepsGuardContext,
): Promise<boolean> {
  if (!guard) return true;
  try {
    const result = await guard(context);
    return result !== false;
  } catch {
    return false;
  }
}

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────

export const ProSteps = React.forwardRef<HTMLDivElement, ProStepsProps>((props, ref) => {
  const {
    items = [],
    current: controlledCurrent,
    initialStep = 0,
    onFinish,
    onChange,
    allowJump = false,
    renderFooter,
    footerAlign = 'left',
    footerClassName,
    footerStyle,
    hideFooter = false,
    prevText,
    nextText,
    finishText,
    isHorizontal = false,
    dataTestid,
    className,
    responsive = false,
    children,
    ...stepsProps
  } = props;

  const { styles } = useStyles();
  const locale = useLocale('ProSteps');
  const scope = dataTestid ?? 'pro-steps';
  const isControlled = controlledCurrent !== undefined;
  const mergedPrevText = prevText ?? locale.prevText;
  const mergedNextText = nextText ?? locale.nextText;
  const mergedFinishText = finishText ?? locale.finishText;

  const [innerCurrent, setInnerCurrent] = useState(initialStep);
  const [loading, setLoading] = useState(false);

  const current = isControlled ? controlledCurrent! : innerCurrent;
  const isFirst = current === 0;
  const isLast = current === items.length - 1;
  const currentItem = items[current];

  // 执行核心跳转逻辑（校验 + 异步拦截）
  const goTo = useCallback(
    async (targetIndex: number) => {
      // 记录开始跳转时的快照
      const snapshotCurrent = current;

      if (targetIndex === snapshotCurrent) return;
      if (targetIndex < 0 || targetIndex >= items.length) return;

      const currentStep = items[snapshotCurrent];
      const isForward = targetIndex > snapshotCurrent;
      const action: ProStepsAction = isForward
        ? targetIndex === snapshotCurrent + 1
          ? 'next'
          : 'jump'
        : targetIndex === snapshotCurrent - 1
          ? 'prev'
          : 'jump';
      const guardContext: ProStepsGuardContext = {
        current: snapshotCurrent,
        target: targetIndex,
        total: items.length,
        action,
        isForward,
      };

      setLoading(true);
      try {
        if (isForward) {
          const canNext = await runGuard(currentStep.beforeNext, guardContext);
          if (!canNext) return;
        }

        const canLeave = await runGuard(currentStep.beforeLeave, guardContext);
        if (!canLeave) return;
      } finally {
        setLoading(false);
      }

      if (!isControlled) {
        setInnerCurrent(targetIndex);
      }
      onChange?.(targetIndex);
    },
    [current, items, isControlled, onChange],
  );

  const next = useCallback(async () => {
    if (!isLast) {
      await goTo(current + 1);
      return;
    }

    const snapshotCurrent = current;
    const currentStep = items[snapshotCurrent];
    const guardContext: ProStepsGuardContext = {
      current: snapshotCurrent,
      target: null,
      total: items.length,
      action: 'finish',
      isForward: true,
    };
    setLoading(true);
    try {
      const canNext = await runGuard(currentStep.beforeNext, guardContext);
      if (!canNext) return;

      const canLeave = await runGuard(currentStep.beforeLeave, guardContext);
      if (!canLeave) return;

      await onFinish?.();
    } finally {
      setLoading(false);
    }
  }, [isLast, current, items, goTo, onFinish]);

  const prev = useCallback(() => {
    if (!isFirst) {
      const targetIndex = current - 1;
      if (!isControlled) {
        setInnerCurrent(targetIndex);
      }
      onChange?.(targetIndex);
    }
  }, [isFirst, current, isControlled, onChange]);

  const ctx: ProStepsContextValue = useMemo(
    () => ({
      current,
      total: items.length,
      isFirst,
      isLast,
      next,
      prev,
      goTo,
      loading,
    }),
    [current, items.length, isFirst, isLast, next, prev, goTo, loading],
  );

  // 映射 items，剔除 React 不识别的自定义属性
  const mappedItems: StepsProps['items'] = useMemo(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    () =>
      items.map(
        (
          { panel: _panel, beforeNext: _beforeNext, beforeLeave: _beforeLeave, ...rest },
          index,
        ) => ({
          ...rest,
          disabled:
            rest.disabled ?? (!allowJump && index !== current && stepsProps.type !== 'navigation'),
        }),
      ),
    [items, current, allowJump, stepsProps.type],
  );

  const shouldRenderFooter = !hideFooter && (renderFooter !== undefined || onFinish !== undefined);
  const footerJustifyContent =
    footerAlign === 'center' ? 'center' : footerAlign === 'right' ? 'flex-end' : 'flex-start';

  // 默认页脚渲染
  const defaultFooter = (
    <div data-testid={`${scope}-footer-inner`} style={{ display: 'flex', gap: 8 }}>
      {!isFirst && (
        <Button onClick={prev} disabled={loading} data-testid={`${scope}-prev-btn`}>
          {mergedPrevText}
        </Button>
      )}
      <Button type="primary" onClick={next} loading={loading} data-testid={`${scope}-next-btn`}>
        {isLast ? mergedFinishText : mergedNextText}
      </Button>
    </div>
  );

  return (
    <ProStepsContext.Provider value={ctx}>
      <div ref={ref} className={className} data-testid={`${scope}-root`}>
        <Steps
          {...stepsProps}
          responsive={responsive}
          current={current}
          items={mappedItems}
          className={isHorizontal ? styles.horizontal : undefined}
          onChange={
            allowJump || stepsProps.type === 'navigation'
              ? (index) => {
                  goTo(index);
                }
              : undefined
          }
        />

        <div key={current} style={{ marginTop: 24 }} data-testid={`${scope}-panel-container`}>
          {currentItem?.panel}
        </div>

        {children}

        {shouldRenderFooter && (
          <div
            className={[styles.footer, footerClassName].filter(Boolean).join(' ')}
            style={{ justifyContent: footerJustifyContent, ...(footerStyle ?? {}) }}
            data-testid={`${scope}-footer`}
          >
            {renderFooter ? renderFooter(ctx) : defaultFooter}
          </div>
        )}
      </div>
    </ProStepsContext.Provider>
  );
});

ProSteps.displayName = 'ProSteps';
