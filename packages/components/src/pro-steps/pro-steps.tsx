import React from 'react';
import { Steps } from 'antd';
import type { StepProps, StepsProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export type ProStepItem = StepProps;

export interface ProStepsProps extends StepsProps {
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
      responsive={responsive}
      className={mergedClassName || undefined}
      data-testid={createTestId(scope, 'steps')}
    >
      {steps.map((step, index) => (
        <Steps.Step {...step} key={index} data-testid={createTestId(scope, `step-${index}`)} />
      ))}
    </Steps>
  );
};

