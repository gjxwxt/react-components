import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { ProSelect } from '../src/pro-select';

const meta = {
  title: '表单/ProSelect-选择器',
  component: ProSelect,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['multiple', 'tags', undefined],
      description: 'The mode of the select',
    },
    allowClear: {
      control: 'boolean',
      description: 'Show clear button',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder of select',
    },
    showSearch: {
      control: 'boolean',
      description: '是否启用搜索',
    },
  },
} satisfies Meta<typeof ProSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'jack', label: 'Jack' },
  { value: 'lucy', label: 'Lucy' },
  { value: 'Yiminghe', label: 'yiminghe' },
];

export const Basic: Story = {
  name: '基础用法',
  args: {
    options,
    placeholder: 'Please select a value',
    style: { width: 200 },
  },
};

export const Multiple: Story = {
  name: '多选模式',
  args: {
    mode: 'multiple',
    options,
    placeholder: 'Please select multiple values',
    style: { width: '100%' },
  },
};

export const Clearable: Story = {
  name: '可清空',
  args: {
    allowClear: true,
    options,
    placeholder: 'Select a value to clear',
    style: { width: 200 },
  },
};

export const Controlled: Story = {
  name: '受控模式',
  render: () => {
    const [value, setValue] = React.useState<string | undefined>('jack');
    return (
      <ProSelect
        value={value}
        onChange={(next) => setValue(String(next))}
        options={options}
        style={{ width: 240 }}
      />
    );
  },
};

export const EdgeCases: Story = {
  name: '边界场景',
  args: {
    allowClear: true,
    options: [
      ...options,
      { value: 'very-long-option', label: 'This is a very long option label for layout stress test' },
      { value: 'disabled-option', label: 'Disabled Option', disabled: true },
    ],
    placeholder: 'Stress test option rendering',
    style: { width: 320 },
  },
};

export const Searchable: Story = {
  name: '搜索方法（onSearch）',
  render: () => {
    const [keyword, setKeyword] = React.useState('');
    return (
      <div style={{ display: 'grid', gap: 8 }}>
        <ProSelect
          showSearch
          options={options}
          placeholder="输入关键字搜索"
          style={{ width: 280 }}
          onSearch={(value) => setKeyword(value)}
          filterOption={(input, option) =>
            String(option?.label ?? '')
              .toLowerCase()
              .includes(input.toLowerCase())
          }
        />
        <span style={{ color: '#666', fontSize: 12 }}>当前搜索词：{keyword || '（空）'}</span>
      </div>
    );
  },
};
