import React from 'react';
import { Descriptions } from 'antd';
import type { DescriptionsProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProDescriptionSchemaItem {
  /** 描述项的标签文案 */
  label?: React.ReactNode;
  /** 对应数据的字段名 */
  prop?: string;
  /** 数值为 null/undefined/'' 时显示的默认占位符，默认为 '-' */
  default?: React.ReactNode;
  /** 描述项所占用的列数 */
  span?: number;
  /** 自定义渲染函数，接收当前字段值和完整数据行作为参数 */
  render?: (value: unknown, data: Record<string, unknown>) => React.ReactNode;
}

export interface ProDescriptionProps extends Omit<DescriptionsProps, 'children'> {
  /** 数据源对象 */
  data: Record<string, unknown>;
  /** 描述列表的配置模式定义数组 */
  schema: ProDescriptionSchemaItem[];
  /** 测试钩子 ID */
  dataTestid?: string;
}

export const ProDescription = React.forwardRef<HTMLDivElement, ProDescriptionProps>(({
  data,
  schema,
  dataTestid,
  ...rest
}, ref) => {
  const scope = dataTestid ?? 'pro-description';

  return (
    <div ref={ref}>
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
    </div>
  );
});

ProDescription.displayName = 'ProDescription';

