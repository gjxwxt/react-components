import React from 'react';
import { Button } from 'antd';
import type { ButtonProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

export interface ProButtonProps extends Omit<ButtonProps, 'data-testid'> {
  /** 虚线边框样式 */
  dashed?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
}

export const ProButton = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ProButtonProps>(({
  dashed = false,
  dataTestid,
  className,
  style,
  ...rest
}, ref) => {
  const { styles, cx } = useStyles();
  const mergedClassName = cx(className, dashed && styles.dashed);
  const testId = createTestId(dataTestid ?? 'pro-button', 'button');

  return <Button ref={ref} {...rest} className={mergedClassName || undefined} style={style} data-testid={testId} />;
});

ProButton.displayName = 'ProButton';
