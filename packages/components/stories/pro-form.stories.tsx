import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProForm } from '../src/pro-form';

const meta = {
  title: 'Components/ProForm',
  component: ProForm,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    initialValues: { name: '审批任务', status: 'ready' },
    fields: [
      { name: 'name', label: '任务名称', type: 'input', placeholder: '请输入任务名称' },
      {
        name: 'status',
        label: '状态',
        type: 'select',
        options: [
          { label: '待执行', value: 'ready' },
          { label: '执行中', value: 'running' },
          { label: '已完成', value: 'done' },
        ],
      },
      { name: 'description', label: '说明', type: 'textarea', placeholder: '请输入任务说明' },
    ],
  },
};

export const ConditionalField: Story = {
  args: {
    initialValues: { mode: 'simple' },
    fields: [
      {
        name: 'mode',
        label: '模式',
        type: 'select',
        options: [
          { label: '简单模式', value: 'simple' },
          { label: '高级模式', value: 'advanced' },
        ],
      },
      {
        name: 'advancedConfig',
        label: '高级配置',
        type: 'input',
        placeholder: '仅高级模式显示',
        hidden: (values) => values.mode !== 'advanced',
      },
    ],
  },
};

export const CustomOperation: Story = {
  args: {
    fields: [{ name: 'name', label: '任务名称', type: 'input', placeholder: '请输入任务名称' }],
    showFootButton: true,
    operation: (
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button">保存草稿</button>
        <button type="button">提交审批</button>
      </div>
    ),
  },
};

