import React from 'react';
import { Descriptions } from 'antd';
import type { DescriptionsProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProDescriptionSchemaItem {
  label?: React.ReactNode;
  prop?: string;
  default?: React.ReactNode;
  span?: number;
  render?: (value: unknown, data: Record<string, unknown>) => React.ReactNode;
}

export interface ProDescriptionProps extends Omit<DescriptionsProps, 'children'> {
  data: Record<string, unknown>;
  schema: ProDescriptionSchemaItem[];
  dataTestid?: string;
}

export const ProDescription: React.FC<ProDescriptionProps> = ({
  data,
  schema,
  dataTestid,
  ...rest
}) => {
  const scope = dataTestid ?? 'pro-description';

  return (
    <Descriptions {...rest} data-testid={createTestId(scope, 'descriptions')}>
      {schema.map((item, index) => {
        const value = item.prop ? data[item.prop] : undefined;
        const content =
          item.render?.(value, data) ??
          (value === undefined || value === null || value === '' ? item.default ?? '-' : value);

        return (
          <Descriptions.Item
            key={`${item.prop ?? 'item'}-${index}`}
            label={item.label}
            span={item.span}
            data-testid={createTestId(scope, `item-${index}`)}
          >
            {content}
          </Descriptions.Item>
        );
      })}
    </Descriptions>
  );
};

