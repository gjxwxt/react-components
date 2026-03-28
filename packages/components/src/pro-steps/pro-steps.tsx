import React from 'react';
import { Steps } from 'antd';
import type { StepsProps } from 'antd';

import { useStyles } from './style';

export type ProStepItem = NonNullable<StepsProps['items']>[number];

export interface ProStepsProps extends Omit<StepsProps, 'items' | 'direction'> {
  /** 步骤条数据项列表，对应 antd Steps 的 items 属性 */
  items?: ProStepItem[];
  /** @deprecated 请使用 items 属性 */
  steps?: ProStepItem[];
  /**
   * 是否强制使用水平紧凑布局
   * ⚠️ 开启时将覆盖 direction 属性为 horizontal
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
}

export const ProSteps = React.forwardRef<HTMLDivElement, ProStepsProps>(({
  items,
  steps,
  isHorizontal = false,
  dataTestid,
  className,
  responsive = false,
  ...rest
}, ref) => {
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-steps';
  const mergedClassName = cx(className, isHorizontal && styles.horizontal);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const AntdSteps = Steps as any;

  return (
    <AntdSteps
      ref={ref}
      {...rest}
      // direction 已从 ProStepsProps 中 Omit，统一由 isHorizontal 控制
      direction={isHorizontal ? 'horizontal' : undefined}
      items={items ?? steps}
      responsive={responsive}
      className={mergedClassName || undefined}
      data-testid={scope}
    />
  );
});

ProSteps.displayName = 'ProSteps';
