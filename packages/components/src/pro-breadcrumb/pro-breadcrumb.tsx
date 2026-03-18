import React from 'react';
import { Breadcrumb } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProBreadCrumbItem {
  path: string;
  name: string;
}

export interface ProBreadCrumbProps {
  separator?: React.ReactNode;
  separatorIcon?: React.ReactNode;
  data?: ProBreadCrumbItem[];
  dataTestid?: string;
}

export const ProBreadCrumb: React.FC<ProBreadCrumbProps> = ({
  separator = '/',
  separatorIcon,
  data = [],
  dataTestid,
}) => {
  const scope = dataTestid ?? 'pro-breadcrumb';
  const finalSeparator = separatorIcon ?? separator;
  const items = data.map((item, index) => ({
    key: item.path,
    title: <span data-testid={createTestId(scope, `breadcrumb-text-${index}`)}>{item.name}</span>,
  }));

  return (
    <Breadcrumb
      separator={finalSeparator}
      items={items}
      data-testid={createTestId(scope, 'breadcrumb')}
    />
  );
};


