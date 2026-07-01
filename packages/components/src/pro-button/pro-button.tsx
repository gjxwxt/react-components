import React from 'react';
import { Button } from 'antd';
import type { ButtonProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useStyles } from './style/index.js';

type InternalProButtonProps = ProButtonProps & {
  'data-testid'?: string;
};

export interface ProButtonProps extends Omit<ButtonProps, 'data-testid'> {
  /** 虚线边框样式 */
  dashed?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
}

export const ProButton = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ProButtonProps>(
  (rawProps, ref) => {
    const {
      dashed = false,
      dataTestid,
      className,
      style,
      ...rest
    } = rawProps as InternalProButtonProps;
    const { styles, cx } = useStyles();
    // Keep the wrapper visually identical to antd Button while reserving one library-specific style hook.
    const mergedClassName = cx(
      'cvicse-pro-button',
      styles.root,
      className,
      dashed && styles.dashed,
    );
    const testId = rawProps['data-testid'] ?? createTestId(dataTestid ?? 'pro-button', 'button');

    return (
      <Button
        ref={ref}
        {...rest}
        className={mergedClassName || undefined}
        style={style}
        data-testid={testId}
      />
    );
  },
);

ProButton.displayName = 'ProButton';
