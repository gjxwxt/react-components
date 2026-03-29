import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import type { SelectProps } from 'antd';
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
      description: '选择器模式',
    },
    allowClear: {
      control: 'boolean',
      description: '是否显示清空按钮',
    },
    placeholder: {
      control: 'text',
      description: '占位提示文案',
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
  { value: 'zhangsan', label: '张三' },
  { value: 'lisi', label: '李四' },
  { value: 'wangwu', label: '王五' },
];

export const Basic: Story = {
  name: '基础用法',
  args: {
    options,
    placeholder: '请选择一项',
    style: { width: 200 },
  },
};

export const Multiple: Story = {
  name: '多选模式',
  args: {
    mode: 'multiple',
    options,
    placeholder: '请选择多项',
    style: { width: '100%' },
  },
};

export const Clearable: Story = {
  name: '可清空',
  args: {
    allowClear: true,
    options,
    placeholder: '选择后可清空',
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
      { value: 'very-long-option', label: '这是一个用于测试布局稳定性的超长选项文案示例' },
      { value: 'disabled-option', label: '禁用选项', disabled: true },
    ],
    placeholder: '用于验证选项渲染边界',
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

export const ReadonlyMode: Story = {
  name: '只读模式',
  render: () => {
    return (
      <div style={{ display: 'flex', gap: 16, flexDirection: 'column' }}>
        <div>
          <h4>单选只读：</h4>
          <ProSelect
            readonly
            value="zhangsan"
            options={options}
            style={{ width: 200 }}
          />
        </div>
        <div>
          <h4>多选只读：</h4>
          <ProSelect
            readonly
            mode="multiple"
            value={['zhangsan', 'lisi']}
            options={options}
            style={{ width: 300 }}
          />
        </div>
      </div>
    );
  },
};

export const RemoteSearchMode: Story = {
  name: '远程搜索模式 (防抖)',
  render: () => {
    const fetchUserList = async (username: string) => {
      console.log('搜索用户', username);
      return new Promise<SelectProps['options']>((resolve) => {
        setTimeout(() => {
          resolve([
            { label: `${username} - 结果 1`, value: `${username}_1` },
            { label: `${username} - 结果 2`, value: `${username}_2` },
            { label: `${username} - 结果 3`, value: `${username}_3` },
          ]);
        }, 800);
      });
    };

    return (
      <ProSelect
        onRemoteSearch={fetchUserList}
        placeholder="输入关键字进行远程搜索"
        style={{ width: 300 }}
        options={[
          { value: 'recommended1', label: '默认推荐成员 A' },
          { value: 'recommended2', label: '默认推荐成员 B' },
        ]}
      />
    );
  },
};

export const VirtualScroll: Story = {
  name: '大数据自动开启虚拟滚动',
  render: () => {
    const largeOptions = Array.from({ length: 150 }).map((_, i) => ({
      value: i,
      label: `大数据级连 - 选项 ${i}`,
    }));

    return (
      <ProSelect
        options={largeOptions}
        placeholder="默认 100 条以上开启虚拟滚动"
        style={{ width: 300 }}
      />
    );
  },
};
