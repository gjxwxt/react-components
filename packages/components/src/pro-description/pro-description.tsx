import React from 'react';
import { Descriptions } from 'antd';
import type { DescriptionsProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useStyles } from './style/index.js';

type InternalProDescriptionProps = ProDescriptionProps & {
  'data-testid'?: string;
};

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
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

const isRecordValue = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object';

function resolveDataByPath(data: Record<string, unknown>, path?: string): unknown {
  if (!path) {
    return undefined;
  }

  // 支持 a.b.c 形式的嵌套字段读取，减少业务方为简单取值额外编写 render 的成本。
  return path.split('.').reduce<unknown>((current, key) => {
    if (isRecordValue(current) && key in current) {
      return current[key];
    }
    return undefined;
  }, data);
}

export const ProDescription = React.forwardRef<HTMLDivElement, ProDescriptionProps>(
  (rawProps, ref) => {
    const props = rawProps as InternalProDescriptionProps;
    const { data, schema, dataTestid, ...rest } = props;
    const { styles } = useStyles();
    const scope = dataTestid ?? 'pro-description';
    const testId = props['data-testid'] ?? createTestId(scope, 'descriptions');

    return (
      <div ref={ref} className={styles.root}>
        <Descriptions {...rest} data-testid={testId}>
          {schema.map((item, index) => {
            const value = resolveDataByPath(data, item.prop);
            const content =
              item.render?.(value, data) ??
              (value === undefined || value === null || value === ''
                ? (item.default ?? '-')
                : value);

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
  },
);

ProDescription.displayName = 'ProDescription';
