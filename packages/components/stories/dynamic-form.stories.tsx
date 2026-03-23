import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from 'antd';

import { DynamicForm } from '../src/dynamic-form';

const meta = {
  title: '表单/DynamicForm-动态表单',
  component: DynamicForm,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DynamicForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  name: '基础用法',
  args: {
    defaultValue: [
      { name: '流程审批任务', owner: '陈舟', priority: 'P1' },
      { name: '数据清理任务', owner: '李欣', priority: 'P2' },
    ],
    fields: [
      { name: 'name', label: '任务名称', type: 'input', placeholder: '请输入任务名称' },
      { name: 'owner', label: '负责人', type: 'input', placeholder: '请输入负责人' },
      {
        name: 'priority',
        label: '优先级',
        type: 'select',
        options: [
          { label: 'P0', value: 'P0' },
          { label: 'P1', value: 'P1' },
          { label: 'P2', value: 'P2' },
        ],
      },
    ],
  },
};

export const ValidationAndSubmit: Story = {
  name: '校验与提交',
  args: {
    fields: [],
  },
  render: () => {
    const [message, setMessage] = React.useState('等待提交');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <DynamicForm
          fields={[
            {
              name: 'name',
              label: '任务名称',
              type: 'input',
              formItemProps: { rules: [{ required: true, message: '请输入任务名称' }] },
            },
            {
              name: 'owner',
              label: '负责人',
              type: 'input',
              formItemProps: { rules: [{ required: true, message: '请输入负责人' }] },
            },
          ]}
          onSubmit={(rows) => setMessage(`提交成功，共 ${rows.length} 行`)}
        />
        <Alert type="info" showIcon message={message} />
      </div>
    );
  },
};
