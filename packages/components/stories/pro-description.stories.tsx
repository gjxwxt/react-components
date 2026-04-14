import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { ProDescription } from '../src/pro-description';
import { createObjectTypeDetail } from './story-type-detail';

const proDescriptionSchemaItemDetail = createObjectTypeDetail({
  name: 'ProDescriptionSchemaItem',
  fields: [
    { name: 'label', type: 'ReactNode', description: '描述项的标签文案' },
    { name: 'prop', type: 'string', description: '对应数据的字段名，支持 a.b.c 嵌套路径' },
    {
      name: 'default',
      type: 'ReactNode',
      optional: true,
      description: '数值为空时显示的默认占位符，默认为 "-"',
    },
    { name: 'span', type: 'number', optional: true, description: '描述项占用的列数' },
    {
      name: 'render',
      type: '(value, data) => ReactNode',
      optional: true,
      description: '自定义渲染函数',
    },
  ],
  notes: [
    '定义 ProDescription 中每项数据的展示规则。',
    '支持多级路径匹配，如 user.address.city，会自动进行安全解析取值。',
  ],
  example: [
    'const schema: ProDescriptionSchemaItem[] = [',
    "  { label: '项目名', prop: 'projectName' },",
    "  { label: '状态', prop: 'status', render: (val) => <Tag>{val}</Tag> },",
    '];',
  ],
});

const meta = {
  title: '数据展示/ProDescription-描述列表',
  component: ProDescription,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    schema: {
      description: '描述列表的数据项配置',
      table: {
        type: {
          summary: 'ProDescriptionSchemaItem[]',
          detail: proDescriptionSchemaItemDetail,
        },
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProDescription>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础示例: Story = {
  args: {
    data: { name: '应用服务器-01', status: 'running', owner: '张三' },
    schema: [
      { label: '资产姓名', prop: 'name' },
      { label: '当前状态', prop: 'status' },
      { label: '归属人', prop: 'owner' },
    ],
  },
  render: () => (
    <ProDescription
      title="资产信息"
      bordered
      data={{ name: '应用服务器-01', status: 'running', owner: '张三' }}
      schema={[
        { label: '资产姓名', prop: 'name' },
        { label: '当前状态', prop: 'status' },
        { label: '归属人', prop: 'owner' },
      ]}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProDescription
  title="资产信息"
  bordered
  data={{ name: '应用服务器-01', status: 'running', owner: '张三' }}
  schema={[
    { label: '资产姓名', prop: 'name' },
    { label: '当前状态', prop: 'status' },
    { label: '归属人', prop: 'owner' },
  ]}
/>`,
      },
    },
  },
};

export const 常用示例: Story = {
  name: '常用示例',
  args: {
    data: {},
    schema: [],
  },
  render: () => {
    const detailData = {
      orderNo: 'ORD-20260413-001',
      status: '运行中',
      owner: '王小明',
      region: '华东-上海',
      createdAt: '2026-04-13 14:35:00',
      updatedAt: '2026-04-13 16:10:00',
      remark: '',
    };

    return (
      <ProDescription
        title="资源详情"
        bordered
        column={2}
        data={detailData}
        schema={[
          { label: '订单编号', prop: 'orderNo' },
          {
            label: '状态',
            prop: 'status',
            render: (value) => (
              <span style={{ color: '#1677ff', fontWeight: 500 }}>{String(value)}</span>
            ),
          },
          { label: '负责人', prop: 'owner' },
          { label: '所属区域', prop: 'region' },
          { label: '创建时间', prop: 'createdAt' },
          { label: '更新时间', prop: 'updatedAt' },
          { label: '备注', prop: 'remark', span: 2, default: '暂无备注' },
        ]}
      />
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProDescription
  title="资源详情"
  bordered
  column={2}
  data={detailData}
  schema={[
    { label: '订单编号', prop: 'orderNo' },
    { label: '状态', prop: 'status', render: (value) => <span>{value}</span> },
    { label: '负责人', prop: 'owner' },
    { label: '所属区域', prop: 'region' },
    { label: '创建时间', prop: 'createdAt' },
    { label: '更新时间', prop: 'updatedAt' },
    { label: '备注', prop: 'remark', span: 2, default: '暂无备注' },
  ]}
/>`,
      },
    },
  },
};

export const 主题变量覆盖: Story = {
  name: '主题变量覆盖',
  args: {
    data: {},
    schema: [],
  },
  render: () => {
    const data = {
      code: 'APP-2401',
      owner: '平台研发组',
      status: '已发布',
      desc: '用于演示 ProDescription 主题变量覆盖效果',
    };

    return (
      <div
        style={
          {
            '--cvicse-pro-description-title-color': '#5f6b7a',
            '--cvicse-pro-description-label-bg': '#eaf3ff',
            '--cvicse-pro-description-label-color': '#1f2d3d',
            '--cvicse-pro-description-content-color': '#1f2d3d',
          } as React.CSSProperties
        }
      >
        <ProDescription
          title="变量覆盖示例"
          bordered
          data={data}
          schema={[
            { label: '应用编码', prop: 'code' },
            { label: '负责人', prop: 'owner' },
            { label: '状态', prop: 'status' },
            { label: '说明', prop: 'desc', span: 2 },
          ]}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<div
  style={{
    '--cvicse-pro-description-title-color': '#5f6b7a',
    '--cvicse-pro-description-label-bg': '#eaf3ff',
    '--cvicse-pro-description-label-color': '#1f2d3d',
    '--cvicse-pro-description-content-color': '#1f2d3d',
  }}
>
  <ProDescription
    title="变量覆盖示例"
    bordered
    data={data}
    schema={[
      { label: '应用编码', prop: 'code' },
      { label: '负责人', prop: 'owner' },
      { label: '状态', prop: 'status' },
      { label: '说明', prop: 'desc', span: 2 },
    ]}
  />
</div>`,
      },
    },
  },
};

export const 复杂渲染与空值处理: Story = {
  name: '复杂渲染与空值处理',
  args: {
    data: {},
    schema: [],
  },
  render: () => {
    const data = {
      id: 'ID_9527',
      type: 'ECS',
      tags: ['Web', 'Production', 'High-Available'],
      price: 128.5,
      description: '',
      creator: null,
    };

    return (
      <ProDescription
        title="详细配置"
        layout="vertical"
        bordered
        data={data}
        schema={[
          { label: '唯一标识', prop: 'id' },
          { label: '资源类型', prop: 'type' },
          {
            label: '标签',
            prop: 'tags',
            render: (val) => (
              <>
                {(val as string[]).map((tag) => (
                  <span
                    key={tag}
                    style={{
                      marginRight: 8,
                      background: '#f5f5f5',
                      padding: '2px 8px',
                      borderRadius: 4,
                      fontSize: 12,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </>
            ),
          },
          {
            label: '费用 (月)',
            prop: 'price',
            render: (val) => (
              <span style={{ color: '#cf1322', fontWeight: 'bold' }}>¥ {val as number}</span>
            ),
          },
          {
            label: '备注说明',
            prop: 'description',
            default: <i style={{ color: '#bfbfbf' }}>暂无备注</i>,
          },
          { label: '创建人', prop: 'creator' },
        ]}
      />
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProDescription
  title="详细配置"
  layout="vertical"
  bordered
  data={data}
  schema={[
    { label: '唯一标识', prop: 'id' },
    {
      label: '标签',
      prop: 'tags',
      render: (val) => val.map(tag => <Tag key={tag}>{tag}</Tag>),
    },
    {
      label: '费用 (月)',
      prop: 'price',
      render: (val) => <b color="red">¥ {val}</b>,
    },
    { label: '备注说明', prop: 'description', default: <i>暂无备注</i> },
  ]}
/>`,
      },
    },
  },
};

export const 嵌套数据路径: Story = {
  name: '嵌套数据路径',
  args: {
    data: {},
    schema: [],
  },
  render: () => {
    const nestedData = {
      basic: {
        name: '订单-20240401',
        time: '2024-04-01 10:00:00',
      },
      user: {
        name: '王五',
        contact: {
          phone: '13812345678',
          email: 'wangwu@example.com',
        },
      },
    };

    return (
      <ProDescription
        title="订单详情"
        data={nestedData}
        schema={[
          { label: '订单名称', prop: 'basic.name' },
          { label: '下单时间', prop: 'basic.time', span: 2 },
          { label: '购买用户', prop: 'user.name' },
          { label: '联系电话', prop: 'user.contact.phone' },
          { label: '联系邮箱', prop: 'user.contact.email' },
        ]}
      />
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
// 支持 a.b.c 路径自动解析，业务方无需手动编写解析逻辑
<ProDescription
  title="订单详情"
  data={nestedData}
  schema={[
    { label: '订单名称', prop: 'basic.name' },
    { label: '联系电话', prop: 'user.contact.phone' },
    { label: '联系邮箱', prop: 'user.contact.email' },
  ]}
/>`,
      },
    },
  },
};
