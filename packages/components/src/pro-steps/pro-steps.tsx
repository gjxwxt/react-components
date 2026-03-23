import React from 'react';
import { Steps } from 'antd';
import type { StepsProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

export type ProStepItem = NonNullable<StepsProps['items']>[number];

export interface ProStepsProps extends Omit<StepsProps, 'items'> {
  /** 步骤条数据项列表 */
  steps?: ProStepItem[];
  /** 是否强制使用水平紧凑布局 */
  isHorizontal?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
}

export const ProSteps: React.FC<ProStepsProps> = ({
  steps = [],
  isHorizontal = false,
  dataTestid,
  className,
  responsive = false,
  ...rest
}) => {
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-steps';
  const mergedClassName = cx(className, isHorizontal && styles.horizontal);

  return (
    <Steps
      {...rest}
      items={steps}
      responsive={responsive}
      className={mergedClassName || undefined}
      data-testid={createTestId(scope, 'steps')}
    />
  );
};
