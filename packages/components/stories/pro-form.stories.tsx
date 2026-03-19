import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProButton } from '../src/pro-button';
import { ProForm, type ProFormRef } from '../src/pro-form';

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

export const DependencyLinkage: Story = {
  args: {
    initialValues: { mode: 'simple' },
    dependencies: [
      {
        source: 'mode',
        target: 'template',
        optionsMap: {
          simple: [
            { label: '基础模板', value: 'basic' },
            { label: '审批模板', value: 'approval' },
          ],
          advanced: [
            { label: '流程编排模板', value: 'flow' },
            { label: '风控模板', value: 'risk' },
          ],
        },
      },
      {
        source: 'mode',
        target: 'advancedConfig',
        hidden: {
          simple: true,
          advanced: false,
        },
      },
    ],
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
      { name: 'template', label: '模板', type: 'select', placeholder: '请选择模板' },
      {
        name: 'advancedConfig',
        label: '高级配置',
        type: 'input',
        placeholder: '仅高级模式显示',
      },
    ],
  },
};

export const CustomRenderField: Story = {
  args: {
    fields: [
      { name: 'name', label: '任务名称', type: 'input', placeholder: '请输入任务名称' },
      {
        name: 'customAction',
        label: '自定义区块',
        type: 'input',
        render: () => (
          <div style={{ display: 'flex', gap: 8 }}>
            <ProButton>校验草稿</ProButton>
            <ProButton type="primary">触发流程预检</ProButton>
          </div>
        ),
      },
    ],
  },
};

export const RefControl: Story = {
  args: { fields: [] },
  render: () => {
    const ref = React.useRef<ProFormRef>(null);

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <ProButton onClick={() => ref.current?.setValues({ name: '自动填充任务', owner: '系统用户' })}>填充示例</ProButton>
          <ProButton onClick={() => ref.current?.resetFields()}>重置</ProButton>
        </div>
        <ProForm
          ref={ref}
          fields={[
            { name: 'name', label: '任务名称', type: 'input', placeholder: '请输入任务名称' },
            { name: 'owner', label: '负责人', type: 'input', placeholder: '请输入负责人' },
          ]}
        />
      </div>
    );
  },
};

