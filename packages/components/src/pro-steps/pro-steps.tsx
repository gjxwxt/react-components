import React from 'react';
import { Steps } from 'antd';
import type { StepsProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export type ProStepItem = NonNullable<StepsProps['items']>[number];

export interface ProStepsProps extends Omit<StepsProps, 'items'> {
  steps?: ProStepItem[];
  isHorizontal?: boolean;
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
  const scope = dataTestid ?? 'pro-steps';
  const mergedClassName = `${className ?? ''} ${isHorizontal ? 'ishorizontal' : ''}`.trim();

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
