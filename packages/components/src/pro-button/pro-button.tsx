import React from 'react';
import { Button } from 'antd';
import type { ButtonProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProButtonProps extends ButtonProps {
  dashed?: boolean;
  dataTestid?: string;
}

export const ProButton: React.FC<ProButtonProps> = ({
  dashed = false,
  dataTestid,
  className,
  style,
  ...rest
}) => {
  const mergedClassName = `${className ?? ''} ${dashed ? 'is-dashed' : ''}`.trim();
  const testId = createTestId(dataTestid ?? 'pro-button', 'button');
  const mergedStyle = dashed ? { ...style, borderStyle: 'dashed' } : style;

  return <Button {...rest} className={mergedClassName || undefined} style={mergedStyle} data-testid={testId} />;
};

