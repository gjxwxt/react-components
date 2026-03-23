import React from 'react';
import { Alert } from 'antd';
import type { AlertProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProAlertProps extends AlertProps {
  dataTestid?: string;
}

export const ProAlert = React.forwardRef<HTMLDivElement, ProAlertProps>(({ dataTestid, ...rest }, ref) => {
  const scope = dataTestid ?? 'pro-alert';

  return (
    <div ref={ref}>
      <Alert {...rest} data-testid={createTestId(scope, 'alert')} />
    </div>
  );
});

ProAlert.displayName = 'ProAlert';


