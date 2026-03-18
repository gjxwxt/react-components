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

  return (
    <Breadcrumb separator={finalSeparator} data-testid={createTestId(scope, 'breadcrumb')}>
      {data.map((item, index) => (
        <Breadcrumb.Item key={item.path} data-testid={createTestId(scope, `breadcrumb-item-${index}`)}>
          <span data-testid={createTestId(scope, `breadcrumb-text-${index}`)}>{item.name}</span>
        </Breadcrumb.Item>
      ))}
    </Breadcrumb>
  );
};


