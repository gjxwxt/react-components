import React from 'react';
import { Alert } from 'antd';
import type { AlertProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useStyles } from './style/index.js';

type InternalProAlertProps = ProAlertProps & {
  'data-testid'?: string;
};

export interface ProAlertProps extends Omit<AlertProps, 'data-testid'> {
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

export const ProAlert = React.forwardRef<HTMLDivElement, ProAlertProps>((rawProps, ref) => {
  const props = rawProps as InternalProAlertProps;
  const { dataTestid, className, ...rest } = props;
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-alert';
  const testId = props['data-testid'] ?? createTestId(scope, 'alert');

  return (
    <div ref={ref} data-testid={createTestId(scope, 'root')}>
      <Alert
        {...rest}
        className={cx('cvicse-pro-alert', styles.root, className)}
        data-testid={testId}
      />
    </div>
  );
});

ProAlert.displayName = 'ProAlert';
