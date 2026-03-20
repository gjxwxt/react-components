import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProButton } from '../src/pro-button';
import { SearchForm, type SearchFormRef } from '../src/search-form';

const meta = {
  title: 'Components/SearchForm/基础',
  component: SearchForm,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    submitOnEnter: {
      control: 'boolean',
      description: '是否允许按 Enter 直接触发查询，默认 true',
    },
    collapsible: {
      control: 'boolean',
      description: '是否启用字段展开/收起',
    },
    stripEmptyValues: {
      control: 'boolean',
      description: '是否移除空值后再回调',
    },
    actionsAlign: {
      control: 'inline-radio',
      options: ['left', 'right'],
      description: '操作区对齐方式',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SearchForm>;

export default meta;
type Story = StoryObj<typeof meta>;

const statusOptions = [
  { value: 'running', label: '执行中' },
  { value: 'done', label: '已完成' },
  { value: 'failed', label: '已失败' },
];

export const 基础用法: Story = {
  args: {
    fields: [
      { type: 'text', name: 'keyword', label: '关键词', placeholder: '请输入关键词' },
      {
        type: 'select',
        name: 'status',
        label: '状态',
        placeholder: '请选择状态',
        options: statusOptions,
        style: { width: 160 },
      },
    ],
    onSearch: (values, meta) => console.log('查询', values, meta),
    onReset: (values, meta) => console.log('重置', values, meta),
  },
};

export const 展开收起与标准化: Story = {
  args: { fields: [] },
  render: () => (
    <SearchForm
      collapsible
      defaultCollapsed
      collapseRenderCount={2}
      submitOnEnter
      stripEmptyValues
      actionsAlign="right"
      fields={[
        { type: 'text', name: 'keyword', label: '关键词', placeholder: '输入后可按 Enter 查询', style: { width: 220 } },
        { type: 'select', name: 'status', label: '状态', placeholder: '请选择状态', options: statusOptions, style: { width: 180 } },
        { type: 'text', name: 'owner', label: '负责人', placeholder: '请输入负责人', style: { width: 180 } },
        { type: 'text', name: 'module', label: '业务模块', placeholder: '请输入业务模块', style: { width: 180 } },
      ]}
      normalizeValues={(values) => ({
        ...values,
        keyword: String(values.keyword ?? '').trim(),
      })}
      onSearch={(values, meta) => console.log('查询', values, meta)}
      onReset={(values, meta) => console.log('重置', values, meta)}
    />
  ),
};

export const 日期查询: Story = {
  args: {
    fields: [
      { type: 'text', name: 'keyword', label: '任务关键词', placeholder: '请输入任务关键词', style: { width: 220 } },
      { type: 'date', name: 'startDate', label: '开始日期', style: { width: 180 } },
      { type: 'dateRange', name: 'activeRange', label: '生效区间', style: { width: 260 } },
    ],
  },
};

export const 注册组件与自定义渲染: Story = {
  args: { fields: [] },
  render: () => {
    const UserInput: React.FC<{ value?: string; onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void }> = ({ value, onChange }) => (
      <input
        value={value ?? ''}
        onChange={onChange}
        style={{ width: 220, height: 32, border: '1px solid #d9d9d9', borderRadius: 6, padding: '0 10px' }}
        placeholder="请输入负责人账号"
      />
    );

    return (
      <SearchForm
        componentRegistry={{ userPicker: UserInput }}
        fields={[
          { type: 'userPicker', name: 'owner', label: '负责人' },
          {
            type: 'text',
            name: 'custom',
            label: '自定义字段',
            render: () => <ProButton size="small">打开高级筛选弹窗</ProButton>,
          },
        ]}
      />
    );
  },
};

export const Ref联动: Story = {
  args: { fields: [] },
  render: () => {
    const ref = React.useRef<SearchFormRef>(null);

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <ProButton
            onClick={() => {
              ref.current?.setValues({ keyword: '审批流', status: 'running' });
              ref.current?.submit();
            }}
          >
            命令式查询
          </ProButton>
          <ProButton onClick={() => ref.current?.reset()}>命令式重置</ProButton>
        </div>

        <SearchForm
          ref={ref}
          fields={[
            { type: 'text', name: 'keyword', label: '关键词', placeholder: '请输入关键词' },
            { type: 'select', name: 'status', label: '状态', placeholder: '请选择状态', options: statusOptions, style: { width: 180 } },
          ]}
          onSearch={(values, meta) => console.log('查询', values, meta)}
          onReset={(values, meta) => console.log('重置', values, meta)}
        />
      </div>
    );
  },
};
