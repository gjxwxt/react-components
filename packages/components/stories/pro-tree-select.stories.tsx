import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { ProConfigProvider } from '../src/pro-config-provider';
import { ProTreeSelect } from '../src/pro-tree-select';
import { createObjectTypeDetail } from './story-type-detail';

const proTreeSelectNodeDetail = createObjectTypeDetail({
  name: 'ProTreeSelectNode',
  fields: [
    { name: 'title', type: 'ReactNode', description: '节点显示的文本' },
    { name: 'value', type: 'string | number', description: '节点选中的值' },
    { name: 'key', type: 'string', description: 'React key，通常与 value 一致' },
    { name: 'children', type: 'ProTreeSelectNode[]', optional: true, description: '子节点' },
    { name: 'disabled', type: 'boolean', optional: true, description: '是否禁用' },
    { name: 'disableCheckbox', type: 'boolean', optional: true, description: '禁选复选框' },
    { name: 'selectable', type: 'boolean', optional: true, description: '是否可选' },
  ],
  notes: [
    'ProTreeSelect 的选项数据结构，支持无限级嵌套。',
    'value 作为内部关联的唯一标识，通常建议与 key 保持一致。',
  ],
  example: [
    'const treeData: ProTreeSelectNode[] = [',
    "  { title: '业务域', value: 'domain', key: 'domain', children: [...] },",
    '];',
  ],
});

const treeData = [
  {
    title: '业务域',
    value: 'domain',
    key: 'domain',
    children: [
      { title: '运维域', value: 'ops', key: 'ops' },
      { title: '安全域', value: 'security', key: 'security' },
      { title: '数据域', value: 'data', key: 'data' },
      { title: '流程域', value: 'workflow', key: 'workflow' },
    ],
  },
];

const meta = {
  title: '数据展示/ProTreeSelect-树下拉选择',
  component: ProTreeSelect,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    treeData: {
      description: '树形下拉选择的数据源',
      table: {
        type: {
          summary: 'ProTreeSelectNode[]',
          detail: proTreeSelectNodeDetail,
        },
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProTreeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础用法: Story = {
  args: {
    placeholder: '请选择业务域',
    treeData,
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProTreeSelect
  treeData={[
    {
      title: '业务域',
      value: 'domain',
      children: [
        { title: '运维域', value: 'ops' },
        { title: '安全域', value: 'security' },
        ...
      ],
    },
  ]}
  placeholder="请选择业务域"
  style={{ width: 280 }}
/>`,
      },
    },
  },
};

export const 受控模式: Story = {
  args: {
    treeData,
  },
  parameters: {
    docs: {
      source: {
        code: `
const [value, setValue] = React.useState<string | undefined>('ops');

return (
  <ProTreeSelect
    treeData={treeData}
    value={value}
    onChange={(next) => setValue(String(next))}
    style={{ width: 280 }}
  />
);`,
      },
    },
  },
  render: (args) => {
    const [value, setValue] = React.useState<string | undefined>('ops');
    return (
      <ProTreeSelect
        {...args}
        value={value}
        onChange={(next) => setValue(String(next))}
        style={{ width: 280 }}
      />
    );
  },
};

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  args: {
    treeData,
  },
  render: () => (
    <ProConfigProvider
      sizePreset="adaptive-rem"
      cssVariables={{
        '--cvicse-pro-tree-select-min-width': '24rem',
      }}
    >
      <ProTreeSelect placeholder="请选择业务域" treeData={treeData} style={{ width: '28rem' }} />
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProTreeSelect 的默认最小宽度、输入框高度和弹层树节点行高都会通过 scoped field role 同步缩放；这里额外覆盖了默认最小宽度，便于观察 alias 单点覆盖。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-pro-tree-select-min-width': '24rem',
  }}
>
  <ProTreeSelect placeholder="请选择业务域" treeData={treeData} style={{ width: '28rem' }} />
</ProConfigProvider>`,
      },
    },
  },
};
