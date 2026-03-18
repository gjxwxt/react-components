import React from 'react';
import { PageHeader } from 'antd';
import type { PageHeaderProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProPageHeaderProps extends PageHeaderProps {
  dataTestid?: string;
}

export const ProPageHeader: React.FC<ProPageHeaderProps> = ({ dataTestid, ...rest }) => {
  const scope = dataTestid ?? 'pro-page-header';

  return <PageHeader {...rest} data-testid={createTestId(scope, 'page-header')} />;
};

