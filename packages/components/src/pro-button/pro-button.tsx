import React from 'react';
import { Button } from 'antd';
import type { ButtonProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

export interface ProButtonProps extends Omit<ButtonProps, 'data-testid'> {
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
  const { styles, cx } = useStyles();
  const mergedClassName = cx(className, dashed && styles.dashed);
  const testId = createTestId(dataTestid ?? 'pro-button', 'button');

  return <Button {...rest} className={mergedClassName || undefined} style={style} data-testid={testId} />;
};
