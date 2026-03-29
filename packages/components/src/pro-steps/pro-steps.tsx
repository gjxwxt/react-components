import React, { useEffect } from 'react';
import { Steps } from 'antd';
import type { StepsProps } from 'antd';

import { useStyles } from './style';

export type ProStepItem = NonNullable<StepsProps['items']>[number];

type InternalProStepsProps = ProStepsProps & {
  'data-testid'?: string;
};

export interface ProStepsProps extends Omit<StepsProps, 'items'> {
  /** 步骤条数据项列表，对应 antd Steps 的 items 属性 */
  items?: ProStepItem[];
  /** @deprecated 请使用 items 属性 */
  steps?: ProStepItem[];
  /** 步骤条方向，默认沿用 antd Steps 行为 */
  direction?: StepsProps['direction'];
  /**
   * 是否强制使用水平紧凑布局
   * ⚠️ 开启时将覆盖 direction 属性并固定为 horizontal
   */
  isHorizontal?: boolean;
  /**
   * 透传给 antd Steps 的 responsive 属性
   * 注意：ProSteps 默认禁用响应式（false），与 antd 默认值不同
   * @default false
   */
  responsive?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

function assignForwardedRef(ref: React.ForwardedRef<HTMLDivElement>, value: unknown): void {
  const resolvedValue = value as HTMLDivElement | null;
  if (typeof ref === 'function') {
    ref(resolvedValue);
    return;
  }

  if (ref) {
    ref.current = resolvedValue;
  }
}

export const ProSteps = React.forwardRef<HTMLDivElement, ProStepsProps>((rawProps, ref) => {
  const props = rawProps as InternalProStepsProps;
  const {
    items,
    steps,
    direction,
    isHorizontal = false,
    dataTestid,
    className,
    responsive = false,
    ...rest
  } = props;
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-steps';
  const mergedDirection = isHorizontal ? 'horizontal' : direction;
  const mergedClassName = cx(className, isHorizontal && styles.horizontal);
  const testId = props['data-testid'] ?? scope;
  const refProps = ref
    ? {
        ref: (instance: unknown) => {
          // antd Steps 的 ref 类型与我们对外暴露的 HTMLDivElement 不完全一致，
          // 将不安全范围压缩到这一处，避免整颗组件树都被 unknown 放大。
          assignForwardedRef(ref, instance);
        },
      }
    : {};

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      return;
    }

    if (steps !== undefined) {
      console.warn('[ProSteps] `steps` 已废弃，请改用 `items`。');
    }

    if (items !== undefined && steps !== undefined) {
      console.warn('[ProSteps] 同时传入 `items` 和 `steps` 时，将优先使用 `items`。');
    }

    if (isHorizontal && direction !== undefined) {
      console.warn('[ProSteps] `isHorizontal` 为 true 时会忽略 `direction`。');
    }
  }, [direction, isHorizontal, items, steps]);

  return (
    <Steps
      {...refProps}
      {...rest}
      // isHorizontal 是库层的紧凑布局开关，优先级高于外部 direction。
      direction={mergedDirection}
      items={items ?? steps}
      responsive={responsive}
      className={mergedClassName || undefined}
      data-testid={testId}
    />
  );
});

ProSteps.displayName = 'ProSteps';
