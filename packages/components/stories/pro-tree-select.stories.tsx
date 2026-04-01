import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { ProTreeSelect } from '../src/pro-tree-select';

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
  title: '表单/ProTreeSelect-树下拉选择',
  component: ProTreeSelect,
  parameters: {
    layout: 'padded',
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
