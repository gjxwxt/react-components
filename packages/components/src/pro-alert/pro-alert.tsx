import React from 'react';
import { Alert } from 'antd';
import type { AlertProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProAlertProps extends AlertProps {
  dataTestid?: string;
}

export const ProAlert: React.FC<ProAlertProps> = ({ dataTestid, ...rest }) => {
  const scope = dataTestid ?? 'pro-alert';

  return <Alert {...rest} data-testid={createTestId(scope, 'alert')} />;
};


