import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Alert, Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { DynamicForm, type DynamicFormRef } from '../src/dynamic-form';
import { createObjectTypeDetail } from './story-type-detail';

const proFormFieldDetail = createObjectTypeDetail({
  name: 'ProFormField',
  fields: [
    { name: 'name', type: 'string', description: '字段唯一标识' },
    { name: 'label', type: 'string', description: '字段标签' },
    { name: 'type', type: 'string', description: '字段类型' },
    { name: 'placeholder', type: 'string', optional: true, description: '占位符' },
    { name: 'options', type: "SelectProps['options']", optional: true, description: '下拉选项' },
    { name: 'formItemProps', type: 'FormItemProps', optional: true, description: 'Form.Item 属性' },
  ],
  notes: ['定义动态表单中的一列数据结构。', '与 ProForm 类似，支持内置类型和自定义注册组件。'],
  example: [
    'const fields: ProFormField[] = [',
    "  { name: 'taskName', label: '任务名', type: 'input' },",
    "  { name: 'status', label: '状态', type: 'select', options: [...] },",
    '];',
  ],
});

const rowValuesDetail = createObjectTypeDetail({
  name: 'RowValues',
  fields: [{ name: '[key: string]', type: 'any', description: '行内的任意字段值' }],
  notes: ['每一行数据的键值对集合，其属性通常和 fields 中的 name 一一对齐。'],
  example: ['const value: RowValues = {', "  taskName: '开发需求',", "  status: '进行中',", '};'],
});

const proComponentRegistryDetail = createObjectTypeDetail({
  name: 'ProComponentRegistry',
  fields: [{ name: '[type: string]', type: 'ComponentType', description: '注册的自定义组件' }],
  notes: [
    '允许在表单级别注入自定义组件，优先级高于全局 ConfigProvider 中的注册表。',
    '注入后可以直接在 fields 中通过 type 配置使用。',
  ],
  example: [
    'const registry = {',
    "  'auth-select': AuthSelectComponent,",
    '};',
    '<DynamicForm componentRegistry={registry} fields={[{ type: "auth-select", name: "auth" }]} />',
  ],
});

const meta = {
  title: '数据展示/DynamicForm-动态表单',
  component: DynamicForm,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    fields: {
      description: '动态表单字段配置，决定每列展示的元素类型',
      table: {
        type: {
          summary: 'ProFormField[]',
          detail: proFormFieldDetail,
        },
      },
    },
    defaultValue: {
      description: '默认初始化的数据',
      table: {
        type: {
          summary: 'RowValues[]',
          detail: rowValuesDetail,
        },
      },
    },
    componentRegistry: {
      control: false,
      description: '局部业务组件注册表',
      table: {
        type: {
          summary: 'ProComponentRegistry',
          detail: proComponentRegistryDetail,
        },
      },
    },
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
  parameters: {
    docs: {
      source: {
        code: `
<DynamicForm
  defaultValue={[
    { name: '流程审批任务', owner: '陈舟', priority: 'P1' },
    { name: '数据清理任务', owner: '李欣', priority: 'P2' },
  ]}
  fields={[
    { name: 'name', label: '任务名称', type: 'input' },
    { name: 'owner', label: '负责人', type: 'input' },
    { name: 'priority', label: '优先级', type: 'select', options: [...] },
  ]}
/>`,
      },
    },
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
  parameters: {
    docs: {
      source: {
        code: `
<DynamicForm
  fields={[
    { name: 'name', label: '任务名称', type: 'input', formItemProps: { rules: [{ required: true, message: '请输入任务名称' }] } },
    { name: 'owner', label: '负责人', type: 'input', formItemProps: { rules: [{ required: true, message: '请输入负责人' }] } },
  ]}
  onSubmit={(rows) => console.log('提交', rows)}
/>`,
      },
    },
  },
};

export const MinMaxRowsAndRefApi: Story = {
  name: '最小/最大行与 Ref API',
  args: {
    fields: [],
  },
  render: () => {
    const formRef = React.useRef<DynamicFormRef>(null);
    const [snapshot, setSnapshot] = React.useState('点击按钮查看当前行数据');

    const fields = [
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
    ];

    const refreshSnapshot = (label: string) => {
      window.setTimeout(() => {
        const rows = formRef.current?.getValues() ?? [];
        setSnapshot(`${label}: ${JSON.stringify(rows)}`);
      }, 0);
    };

    return (
      <ProCard header="动态明细录入模板" shadow="never" bodyStyle={{ display: 'grid', gap: 16 }}>
        <Space size={8} wrap>
          <Tag color="blue">minRows = 2</Tag>
          <Tag color="green">maxRows = 3</Tag>
          <Tag color="gold">showActionBar = false</Tag>
        </Space>

        <DynamicForm
          ref={formRef}
          showActionBar={false}
          minRows={2}
          maxRows={3}
          defaultValue={[{ name: '流程审批任务', owner: '陈舟', priority: 'P1' }]}
          fields={fields}
        />

        <Space wrap>
          <ProButton
            type="dashed"
            onClick={() => {
              formRef.current?.addRow({ name: '新增任务', owner: '系统', priority: 'P2' });
              refreshSnapshot('addRow');
            }}
          >
            addRow
          </ProButton>
          <ProButton
            danger
            onClick={() => {
              formRef.current?.removeRow(0);
              refreshSnapshot('removeRow');
            }}
          >
            removeRow
          </ProButton>
          <ProButton
            onClick={() => {
              formRef.current?.setValues([
                { name: '模板A', owner: '系统', priority: 'P0' },
                { name: '模板B', owner: '系统', priority: 'P1' },
                { name: '模板C', owner: '系统', priority: 'P2' },
                { name: '模板D', owner: '系统', priority: 'P2' },
              ]);
              refreshSnapshot('setValues');
            }}
          >
            setValues
          </ProButton>
          <ProButton
            onClick={() => {
              formRef.current?.resetFields();
              refreshSnapshot('resetFields');
            }}
          >
            resetFields
          </ProButton>
        </Space>

        <Alert type="info" showIcon message={snapshot} />
      </ProCard>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const formRef = React.useRef<DynamicFormRef>(null);

return (
  <>
    <DynamicForm
      ref={formRef}
      minRows={2}
      maxRows={3}
      fields={fields}
    />
    <Space>
      <ProButton onClick={() => formRef.current?.addRow({...})}>添加</ProButton>
      <ProButton onClick={() => formRef.current?.removeRow(0)}>删除第一行</ProButton>
    </Space>
  </>
);`,
      },
    },
  },
};

export const GroupedDetailTemplate: Story = {
  name: '复杂录入模板',
  args: {
    fields: [],
  },
  render: () => (
    <ProCard header="复杂录入模板" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
      <Alert type="warning" showIcon message="这个模板强调分组录入、依赖联动和只读态展示边界。" />
      <DynamicForm
        columns={3}
        defaultValue={[
          { mode: 'simple', template: 'basic', remark: '第一条明细' },
          { mode: 'advanced', template: 'flow', remark: '第二条明细' },
        ]}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
            optionsMap: {
              simple: [
                { label: '基础模板', value: 'basic' },
                { label: '审批模板', value: 'approval' },
              ],
              advanced: [
                { label: '流程模板', value: 'flow' },
                { label: '风控模板', value: 'risk' },
              ],
            },
          },
        ]}
        fields={[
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
          { name: 'remark', label: '备注', type: 'input', placeholder: '输入备注' },
        ]}
      />
    </ProCard>
  ),
  parameters: {
    docs: {
      source: {
        code: `
<DynamicForm
  columns={3}
  dependencies={[
    {
      source: 'mode',
      target: 'template',
      optionsMap: {
        simple: [...],
        advanced: [...],
      },
    },
  ]}
  fields={[
    { name: 'mode', label: '模式', type: 'select', options: [...] },
    { name: 'template', label: '模板', type: 'select' },
  ]}
/>`,
      },
    },
  },
};
