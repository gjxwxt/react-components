import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Alert, Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProConfigProvider } from '../src/pro-config-provider';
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

export const CustomListName: Story = {
  name: '自定义 listName',
  args: { fields: [] },
  render: () => {
    const formRef = React.useRef<DynamicFormRef>(null);
    const [snapshot, setSnapshot] = React.useState('点击"读取"查看数据结构');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message={
            <>
              <code>listName</code> 控制 Form.List 挂载路径。默认是 <code>rows</code>，改成
              <code>items</code> 后提交数据结构变为 <code>{'{ items: [...] }'}</code>。 该属性也支持
              NamePath 数组，如 <code>['order', 'lines']</code>。
            </>
          }
        />
        <Space>
          <ProButton
            onClick={() => {
              const val = formRef.current?.getValues();
              setSnapshot(JSON.stringify(val, null, 2));
            }}
          >
            读取 getValues()
          </ProButton>
          <ProButton onClick={() => formRef.current?.resetFields()}>重置</ProButton>
        </Space>
        <DynamicForm
          ref={formRef}
          listName="items"
          defaultValue={[
            { sku: 'SKU-001', qty: 10, unit: 'kg' },
            { sku: 'SKU-002', qty: 5, unit: 'pcs' },
          ]}
          fields={[
            {
              name: 'sku',
              label: 'SKU 编码',
              type: 'input',
              placeholder: '请输入 SKU',
              formItemProps: { rules: [{ required: true, message: '请输入 SKU' }] },
            },
            { name: 'qty', label: '数量', type: 'number', placeholder: '请输入数量' },
            {
              name: 'unit',
              label: '单位',
              type: 'select',
              options: [
                { label: '千克 (kg)', value: 'kg' },
                { label: '件 (pcs)', value: 'pcs' },
                { label: '升 (L)', value: 'L' },
              ],
            },
          ]}
        />
        <Alert
          type="success"
          showIcon
          message={<pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{snapshot}</pre>}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
// listName 改为 "items"，getValues() 返回的是数组而非对象包裹
const formRef = React.useRef<DynamicFormRef>(null);

<DynamicForm
  ref={formRef}
  listName="items"
  defaultValue={[
    { sku: 'SKU-001', qty: 10, unit: 'kg' },
  ]}
  fields={[
    { name: 'sku', label: 'SKU 编码', type: 'input' },
    { name: 'qty', label: '数量', type: 'number' },
    { name: 'unit', label: '单位', type: 'select', options: [...] },
  ]}
/>`,
      },
    },
  },
};

export const ChoiceFieldTypes: Story = {
  name: '选择类字段（multiSelect / radio / checkbox / checkboxGroup）',
  args: { fields: [] },
  render: () => {
    const [message, setMessage] = React.useState('尚未提交');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message="DynamicForm 现已支持 multiSelect、radio、checkbox、checkboxGroup 四种选择类字段，与 ProForm 保持一致。只读态均有对应的文本展示。"
        />
        <DynamicForm
          columns={4}
          defaultValue={[
            {
              tags: ['ops', 'risk'],
              priority: 'P1',
              agreed: true,
              channels: ['email', 'sms'],
            },
          ]}
          fields={[
            {
              name: 'tags',
              label: '标签（多选下拉）',
              type: 'multiSelect',
              options: [
                { label: '运维', value: 'ops' },
                { label: '风控', value: 'risk' },
                { label: '审计', value: 'audit' },
              ],
            },
            {
              name: 'priority',
              label: '优先级（单选组）',
              type: 'radio',
              options: [
                { label: 'P0', value: 'P0' },
                { label: 'P1', value: 'P1' },
                { label: 'P2', value: 'P2' },
              ],
            },
            {
              name: 'agreed',
              label: '我已同意协议',
              type: 'checkbox',
              placeholder: '我已阅读并同意',
            },
            {
              name: 'channels',
              label: '通知渠道（多选组）',
              type: 'checkboxGroup',
              options: [
                { label: '邮件', value: 'email' },
                { label: '短信', value: 'sms' },
                { label: '站内信', value: 'inbox' },
              ],
            },
          ]}
          onSubmit={(rows) => setMessage(`提交成功，共 ${rows.length} 行：${JSON.stringify(rows)}`)}
        />
        <Alert type="success" showIcon message={message} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<DynamicForm
  columns={4}
  defaultValue={[{ tags: ['ops', 'risk'], priority: 'P1', agreed: true, channels: ['email'] }]}
  fields={[
    {
      name: 'tags',
      label: '标签（多选下拉）',
      type: 'multiSelect',
      options: [{ label: '运维', value: 'ops' }, { label: '风控', value: 'risk' }, ...],
    },
    {
      name: 'priority',
      label: '优先级（单选组）',
      type: 'radio',
      options: [{ label: 'P0', value: 'P0' }, { label: 'P1', value: 'P1' }, ...],
    },
    {
      name: 'agreed',
      label: '我已同意',
      type: 'checkbox',
      placeholder: '我已阅读并同意',
    },
    {
      name: 'channels',
      label: '通知渠道（多选组）',
      type: 'checkboxGroup',
      options: [{ label: '邮件', value: 'email' }, { label: '短信', value: 'sms' }, ...],
    },
  ]}
  onSubmit={(rows) => console.log(rows)}
/>`,
      },
    },
  },
};

export const NestedFieldNameAndReadonly: Story = {
  name: '嵌套字段名 + 只读态',
  args: { fields: [] },
  render: () => {
    const [message, setMessage] = React.useState('尚未提交');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message={
            <>
              DynamicForm 的 <code>field.key/name</code> 同样支持 NamePath 数组。
              每行数据可以是嵌套结构，如 <code>{'{ contact: { name: "...", phone: "..." } }'}</code>
              。 只读态下嵌套路径也能正确读取并展示值。
            </>
          }
        />
        <DynamicForm
          columns={3}
          defaultValue={[
            { contact: { name: '陈舟', phone: '138-0000-0001' }, type: 'internal' },
            { contact: { name: '李欣', phone: '138-0000-0002' }, type: 'external' },
          ]}
          dependencies={[
            {
              source: 'type',
              target: ['contact', 'dept'],
              resetOnSourceChange: true,
              hidden: (sourceValue) => sourceValue !== 'internal',
            },
          ]}
          fields={[
            {
              key: ['contact', 'name'],
              label: '姓名',
              type: 'input',
              placeholder: '请输入姓名',
              formItemProps: { rules: [{ required: true, message: '请输入姓名' }] },
            },
            {
              key: ['contact', 'phone'],
              label: '联系电话',
              type: 'input',
              placeholder: '请输入电话',
            },
            {
              name: 'type',
              label: '类型',
              type: 'select',
              options: [
                { label: '内部', value: 'internal' },
                { label: '外部', value: 'external' },
              ],
            },
            {
              // 仅在 type = internal 时显示（由 dependency 控制）
              key: ['contact', 'dept'],
              label: '所属部门（仅内部）',
              type: 'input',
              placeholder: '例：研发部',
            },
          ]}
          onSubmit={(rows) => setMessage(JSON.stringify(rows, null, 2))}
        />
        <Alert
          type="success"
          showIcon
          message={<pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{message}</pre>}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<DynamicForm
  columns={3}
  defaultValue={[
    { contact: { name: '陈舟', phone: '138-0000-0001' }, type: 'internal' },
  ]}
  dependencies={[
    {
      source: 'type',
      target: ['contact', 'dept'],
      resetOnSourceChange: true,
      hidden: (sourceValue) => sourceValue !== 'internal',
    },
  ]}
  fields={[
    { key: ['contact', 'name'], label: '姓名', type: 'input' },
    { key: ['contact', 'phone'], label: '联系电话', type: 'input' },
    {
      name: 'type',
      label: '类型',
      type: 'select',
      options: [{ label: '内部', value: 'internal' }, { label: '外部', value: 'external' }],
    },
    { key: ['contact', 'dept'], label: '所属部门（仅内部）', type: 'input' },
  ]}
  onSubmit={(rows) => console.log(rows)}
/>`,
      },
    },
  },
};

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  args: {
    fields: [],
  },
  render: () => (
    <ProConfigProvider
      sizePreset="adaptive-rem"
      cssVariables={{
        '--cvicse-dynamic-form-row-padding-inline': '2rem',
      }}
    >
      <DynamicForm
        defaultValue={[
          { name: '流程审批任务', owner: '陈舟', priority: 'P1' },
          { name: '数据清理任务', owner: '李欣', priority: 'P2' },
        ]}
        fields={[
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
        ]}
      />
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 DynamicForm 的行间距、行内 padding、只读高度以及内部 Input / Select 等控件都会跟随 scoped field role 同步缩放；这里额外覆盖了行内左右 padding，便于观察 alias 单点覆盖。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-dynamic-form-row-padding-inline': '2rem',
  }}
>
  <DynamicForm
    defaultValue={[{ name: '流程审批任务', owner: '陈舟', priority: 'P1' }]}
    fields={[
      { name: 'name', label: '任务名称', type: 'input' },
      { name: 'owner', label: '负责人', type: 'input' },
      { name: 'priority', label: '优先级', type: 'select', options: [...] },
    ]}
  />
</ProConfigProvider>`,
      },
    },
  },
};
