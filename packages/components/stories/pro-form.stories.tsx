import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Alert, Input, Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProForm, type ProFormField, type ProFormRef } from '../src/pro-form';
import { createObjectTypeDetail } from './story-type-detail';

const proFormFieldDetail = createObjectTypeDetail({
  name: 'ProFormField',
  fields: [
    { name: 'key', type: 'string', description: '字段唯一标识（推荐）' },
    { name: 'name', type: 'string', description: '字段唯一标识（兼容写法）' },
    { name: 'label', type: 'ReactNode', description: '字段标签' },
    {
      name: 'type',
      type: 'ProFormFieldType',
      description: '字段类型 ("input" | "select" | "date" 等)',
    },
    { name: 'readonly', type: 'boolean', optional: true, description: '是否只读' },
    { name: 'colSpan', type: 'number', optional: true, description: '网格布局所占列数' },
    { name: 'tooltip', type: 'ReactNode', optional: true, description: '标签旁边的提示信息' },
    { name: 'hidden', type: 'boolean | function', optional: true, description: '是否隐藏' },
    { name: 'placeholder', type: 'string', optional: true, description: '占位符' },
    { name: 'options', type: "SelectProps['options']", optional: true, description: '下拉选项' },
    {
      name: 'formItemProps',
      type: 'FormItemProps',
      optional: true,
      description: '透传给 antd Form.Item 的属性',
    },
    {
      name: 'componentProps',
      type: 'Record<string, any>',
      optional: true,
      description: '透传给具体控件的属性',
    },
    {
      name: 'render',
      type: '(context) => ReactNode',
      optional: true,
      description: '自定义渲染函数',
    },
  ],
  notes: [
    '推荐优先使用 key 作为字段唯一标识，name 仅作为 antd Form 的兼容保留。',
    '80% 的场景可以通过 type + componentProps 完成，复杂逻辑推荐使用 render 逃生舱。',
    'readonly 状态下，ProForm 会自动根据 type 渲染对应的展示态组件。',
  ],
  example: [
    'const field: ProFormField = {',
    "  key: 'status',",
    "  label: '审核状态',",
    "  type: 'select',",
    "  options: [{ label: '通过', value: 'pass' }, { label: '拒绝', value: 'reject' }],",
    '  formItemProps: { rules: [{ required: true }] },',
    '};',
  ],
});

const proFormDependencyDetail = createObjectTypeDetail({
  name: 'ProFormDependency',
  fields: [{ name: 'resetOnSourceChange', type: 'boolean', description: '源变动时是否清空目标值' }],
  notes: [
    '通过声明式联动减少业务代码中的 useEffect 数量，逻辑更内聚。',
    'optionsMap 适合简单的“A 选 1，B 显示 [x, y]”场景；复杂联动建议使用 hidden 函数。',
  ],
  example: [
    '// 当 "type" 字段值为 "external" 时，隐藏 "internalId" 字段',
    '{',
    "  source: 'type',",
    "  target: 'internalId',",
    "  hidden: (sourceValue) => sourceValue === 'external',",
    '  resetOnSourceChange: true,',
    '}',
  ],
});

type Story = StoryObj<typeof meta>;

const meta = {
  title: '数据展示/ProForm-表单',
  component: ProForm,
  parameters: {
    layout: 'padded',
  },
  args: {
    labelWidth: 140,
  },
  argTypes: {
    layout: {
      control: 'inline-radio',
      options: ['horizontal', 'vertical', 'inline'],
      description: '表单布局方式，默认 horizontal',
    },
    size: {
      control: 'inline-radio',
      options: ['small', 'middle', 'large'],
      description: '控件尺寸（透传 antd Form）',
    },
    readonly: {
      control: 'boolean',
      description: '是否全表单只读',
    },
    disabled: {
      control: 'boolean',
      description: '是否全表单禁用',
    },
    columns: {
      control: 'number',
      description: '网格布局列数（非 inline 生效）',
    },
    labelWidth: {
      control: 'text',
      description: 'horizontal 布局下统一标签宽度（如 120 或 "8rem"）',
    },
    labelAlign: {
      control: 'inline-radio',
      options: ['left', 'right'],
      description: '标签文本对齐方式（透传 antd Form）',
    },
    labelPosition: {
      control: 'inline-radio',
      options: ['left', 'right', 'top'],
      description: 'left/right 表示横向标签，top 表示纵向标签',
    },
    labelWrap: {
      control: 'boolean',
      description: '标签长度超出后是否换行（透传 antd Form）',
    },
    showFootButton: {
      control: 'boolean',
      description: '是否显示默认底部按钮区',
    },
    footerAlign: {
      control: 'inline-radio',
      options: ['left', 'center', 'right'],
      description: '底部操作区对齐方式，默认 left',
    },
    footerStyle: {
      control: 'object',
      description: '底部操作区样式覆盖',
    },
    submitOnEnter: {
      control: 'boolean',
      description: '是否允许在单行输入组件按 Enter 提交，默认 true',
    },
    fields: {
      description: '表单字段配置列表。',
      table: {
        type: {
          summary: 'ProFormField[]',
          detail: proFormFieldDetail,
        },
      },
    },
    dependencies: {
      description: '动态联动配置，用于处理字段间的显隐、选项更新等逻辑。',
      table: {
        type: {
          summary: 'ProFormDependency[]',
          detail: proFormDependencyDetail,
        },
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProForm>;

export default meta;

const STORY_LABEL_WIDTH = 140;

const baseFields: ProFormField[] = [
  {
    key: 'name',
    label: <span>任务名称</span>,
    type: 'input',
    placeholder: '请输入任务名称',
    tooltip: '常见场景：这里展示 question icon + tooltip 说明',
  },
  { key: 'owner', label: '负责人', type: 'input', placeholder: '请输入负责人' },
  {
    key: 'priority',
    label: '优先级',
    type: 'select',
    options: [
      { label: 'P0', value: 'P0' },
      { label: 'P1', value: 'P1' },
      { label: 'P2', value: 'P2' },
    ],
  },
];

const basicScenarioFields: ProFormField[] = [
  {
    key: 'name',
    label: <span>任务名称</span>,
    type: 'input',
    placeholder: '请输入任务名称',
    tooltip: '常见场景：这里展示 question icon + tooltip 说明',
    formItemProps: {
      rules: [{ required: true, message: '请输入任务名称' }],
    },
  },
  { key: 'owner', label: '负责人', type: 'input', placeholder: '请输入负责人' },
  {
    key: 'status',
    label: '任务状态',
    type: 'select',
    options: [
      { label: '待处理', value: 'todo' },
      { label: '处理中', value: 'processing' },
      { label: '已完成', value: 'done' },
    ],
  },
  {
    key: 'planRange',
    label: '计划时间',
    type: 'dateRange',
    placeholder: '请选择计划时间',
  },
  {
    key: 'autoNotify',
    label: '自动通知',
    type: 'switch',
    tooltip: '提交后自动通知相关审批人',
  },
];

const readonlyDisabledAllTypeFields: ProFormField[] = [
  { key: 'title', label: '输入框', type: 'input', placeholder: 'input' },
  { key: 'summary', label: '多行输入', type: 'textarea', placeholder: 'textarea' },
  {
    key: 'city',
    label: '自动完成',
    type: 'autoComplete',
    options: [
      { label: '北京', value: 'beijing' },
      { label: '上海', value: 'shanghai' },
      { label: '广州', value: 'guangzhou' },
    ],
  },
  {
    key: 'mode',
    label: '下拉单选',
    type: 'select',
    options: [
      { label: '简单模式', value: 'simple' },
      { label: '高级模式', value: 'advanced' },
    ],
  },
  {
    key: 'tags',
    label: '下拉多选',
    type: 'multiSelect',
    options: [
      { label: '运维', value: 'ops' },
      { label: '风控', value: 'risk' },
      { label: '审计', value: 'audit' },
    ],
  },
  {
    key: 'priority',
    label: '单选组',
    type: 'radio',
    options: [
      { label: 'P0', value: 'P0' },
      { label: 'P1', value: 'P1' },
      { label: 'P2', value: 'P2' },
    ],
  },
  {
    key: 'channels',
    label: '多选组',
    type: 'checkboxGroup',
    options: [
      { label: '邮件', value: 'email' },
      { label: '短信', value: 'sms' },
      { label: '站内信', value: 'inbox' },
    ],
  },
  {
    key: 'agreement',
    label: '单个勾选',
    type: 'checkbox',
    placeholder: '我已阅读并同意协议',
  },
  { key: 'enabled', label: '开关', type: 'switch' },
  { key: 'amount', label: '数字', type: 'number', placeholder: 'number' },
  { key: 'executeDate', label: '日期', type: 'date' },
  { key: 'executeTime', label: '时间', type: 'time' },
  { key: 'activeRange', label: '日期区间', type: 'dateRange', placeholder: '请选择生效时间' },
];

const readonlyDisabledAllTypeInitialValues = {
  title: '流程审批',
  summary: '用于统一禁用态视觉规范',
  city: 'shanghai',
  mode: 'advanced',
  tags: ['ops', 'risk'],
  priority: 'P1',
  agreement: true,
  channels: ['email', 'inbox'],
  amount: 20,
  enabled: true,
};

const RegistryInput: React.FC<{
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  ['data-testid']?: string;
}> = ({ value, onChange, placeholder, 'data-testid': dataTestId }) => {
  return (
    <Input
      data-testid={dataTestId}
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange?.(event.target.value)}
    />
  );
};

export const Basic: Story = {
  name: '基础用法',
  args: {
    labelWidth: STORY_LABEL_WIDTH,
    initialValues: {
      name: '审批任务',
      owner: '陈舟',
      status: 'processing',
      autoNotify: true,
    },
    fields: basicScenarioFields,
  },
  parameters: {
    docs: {
      source: {
        code: `
const fields = [
  {
    key: 'name',
    label: '任务名称',
    type: 'input',
    placeholder: '请输入任务名称',
    tooltip: '常见场景：这里展示 question icon + tooltip 说明',
    formItemProps: {
      rules: [{ required: true, message: '请输入任务名称' }],
    },
  },
  { key: 'owner', label: '负责人', type: 'input', placeholder: '请输入负责人' },
  {
    key: 'status',
    label: '任务状态',
    type: 'select',
    options: [
      { label: '待处理', value: 'todo' },
      { label: '处理中', value: 'processing' },
      { label: '已完成', value: 'done' },
    ],
  },
  { key: 'planRange', label: '计划时间', type: 'dateRange' },
  { key: 'autoNotify', label: '自动通知', type: 'switch' },
];

<ProForm
  labelWidth={140}
  initialValues={{ name: '审批任务', owner: '陈舟' }}
  fields={fields}
  onSubmit={(values) => console.log(values)}
/>`,
      },
    },
  },
};

export const Validation: Story = {
  name: '表单校验',
  args: { fields: [] },
  render: () => {
    const [result, setResult] = React.useState('尚未提交');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <ProForm
          labelWidth={STORY_LABEL_WIDTH}
          initialValues={{ priority: 'P1' }}
          fields={[
            {
              name: 'name',
              label: '任务名称',
              type: 'input',
              placeholder: '必填，至少 3 个字符',
              formItemProps: {
                rules: [
                  { required: true, message: '请输入任务名称' },
                  { min: 3, message: '长度至少 3 个字符' },
                ],
              },
            },
            {
              name: 'owner',
              label: '负责人',
              type: 'input',
              placeholder: '必填',
              formItemProps: { rules: [{ required: true, message: '请输入负责人' }] },
            },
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
          onSubmit={(values) => setResult(`提交成功: ${JSON.stringify(values)}`)}
        />
        <Alert type="info" showIcon message={result} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [result, setResult] = React.useState('尚未提交');

return (
  <div style={{ display: 'grid', gap: 12 }}>
    <ProForm
      labelWidth={140}
      initialValues={{ priority: 'P1' }}
      fields={[
        {
          name: 'name',
          label: '任务名称',
          type: 'input',
          placeholder: '必填，至少 3 个字符',
          formItemProps: {
            rules: [
              { required: true, message: '请输入任务名称' },
              { min: 3, message: '长度至少 3 个字符' },
            ],
          },
        },
        {
          name: 'owner',
          label: '负责人',
          type: 'input',
          formItemProps: { rules: [{ required: true, message: '请输入负责人' }] },
        },
        {
          name: 'priority',
          label: '优先级',
          type: 'select',
          options: [{ label: 'P0', value: 'P0' }, { label: 'P1', value: 'P1' }, { label: 'P2', value: 'P2' }],
        },
      ]}
      onSubmit={(values) => setResult(\`提交成功: \${JSON.stringify(values)}\`)}
    />
    <Alert type="info" showIcon message={result} />
  </div>
);`,
      },
    },
  },
};

export const ReadonlyAndDisabled: Story = {
  name: '只读与禁用',
  args: { fields: [] },
  render: () => (
    <Space direction="vertical" style={{ width: '100%' }} size={16}>
      <ProForm
        labelWidth={STORY_LABEL_WIDTH}
        columns={2}
        readonly
        showFootButton={false}
        fields={readonlyDisabledAllTypeFields}
        initialValues={readonlyDisabledAllTypeInitialValues}
      />
      <ProForm
        labelWidth={STORY_LABEL_WIDTH}
        columns={2}
        disabled
        showFootButton={false}
        fields={readonlyDisabledAllTypeFields}
        initialValues={readonlyDisabledAllTypeInitialValues}
      />
      <ProForm
        labelWidth={STORY_LABEL_WIDTH}
        fields={[
          { name: 'mixReadonly', label: '字段级只读', type: 'input', readonly: true },
          { name: 'mixEditable', label: '字段级可编辑', type: 'input' },
        ]}
        initialValues={{ mixReadonly: '字段只读值', mixEditable: '字段可编辑值' }}
      />
    </Space>
  ),
  parameters: {
    docs: {
      source: {
        code: `
<Space direction="vertical" style={{ width: '100%' }} size={16}>
  {/* 全字段类型只读 */}
  <ProForm
    labelWidth={140}
    columns={2}
    readonly
    showFootButton={false}
    fields={readonlyDisabledAllTypeFields}
    initialValues={readonlyDisabledAllTypeInitialValues}
  />

  {/* 全字段类型禁用（用于视觉一致性检查） */}
  <ProForm
    labelWidth={140}
    columns={2}
    disabled
    showFootButton={false}
    fields={readonlyDisabledAllTypeFields}
    initialValues={readonlyDisabledAllTypeInitialValues}
  />

  {/* 字段级精细控制 */}
  <ProForm
    fields={[
      { name: 'mixReadonly', label: '字段级只读', type: 'input', readonly: true },
      { name: 'mixEditable', label: '字段级可编辑', type: 'input' },
    ]}
  />
</Space>`,
      },
    },
  },
};

export const InlineForm: Story = {
  name: '行内表单',
  args: { fields: [] },
  render: () => (
    <ProForm
      labelWidth={STORY_LABEL_WIDTH}
      layout="inline"
      fields={[
        { name: 'keyword', label: '关键词', type: 'input', placeholder: '任务名称 / 编号' },
        {
          name: 'status',
          label: '状态',
          type: 'select',
          options: [
            { label: '全部', value: 'all' },
            { label: '待执行', value: 'todo' },
            { label: '已完成', value: 'done' },
          ],
          style: { width: 220 },
        },
        {
          name: 'level',
          label: '级别',
          type: 'select',
          options: [
            { label: '高', value: 'high' },
            { label: '中', value: 'mid' },
            { label: '低', value: 'low' },
          ],

          style: { width: 220 },
        },
      ]}
      operation={
        <Space>
          <ProButton type="primary">查询</ProButton>
          <ProButton>重置</ProButton>
        </Space>
      }
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  layout="inline"
  fields={[
    { name: 'keyword', label: '关键词', type: 'input' },
    { name: 'status', label: '状态', type: 'select', options: [...] },
  ]}
  operation={
    <Space>
      <ProButton type="primary">查询</ProButton>
      <ProButton>重置</ProButton>
    </Space>
  }
/>`,
      },
    },
  },
};

export const FieldTypesGallery: Story = {
  name: '字段类型总览',
  args: { fields: [] },
  render: () => (
    <ProForm
      labelWidth={STORY_LABEL_WIDTH}
      columns={2}
      initialValues={{
        title: '流程审批',
        mode: 'advanced',
        tags: ['ops', 'risk'],
        priority: 'P1',
        agreement: true,
        channels: ['email'],
        amount: 20,
        enabled: true,
      }}
      fields={[
        { key: 'title', label: '输入框', type: 'input', placeholder: 'input' },
        { key: 'summary', label: '多行输入', type: 'textarea', placeholder: 'textarea' },
        {
          key: 'mode',
          label: '下拉单选',
          type: 'select',
          options: [
            { label: '简单模式', value: 'simple' },
            { label: '高级模式', value: 'advanced' },
          ],
        },
        {
          key: 'tags',
          label: '下拉多选',
          type: 'multiSelect',
          options: [
            { label: '运维', value: 'ops' },
            { label: '风控', value: 'risk' },
            { label: '审计', value: 'audit' },
          ],
        },
        {
          key: 'priority',
          label: '单选组',
          type: 'radio',
          options: [
            { label: 'P0', value: 'P0' },
            { label: 'P1', value: 'P1' },
            { label: 'P2', value: 'P2' },
          ],
        },
        {
          key: 'channels',
          label: '多选组',
          type: 'checkboxGroup',
          options: [
            { label: '邮件', value: 'email' },
            { label: '短信', value: 'sms' },
            { label: '站内信', value: 'inbox' },
          ],
        },
        {
          key: 'agreement',
          label: '单个勾选',
          type: 'checkbox',
          placeholder: '我已阅读并同意协议',
        },
        { key: 'enabled', label: '开关', type: 'switch' },
        { key: 'amount', label: '数字', type: 'number', placeholder: 'number' },
        { key: 'executeDate', label: '日期', type: 'date' },
        { key: 'executeTime', label: '时间', type: 'time' },
        { key: 'activeRange', label: '日期区间', type: 'dateRange', placeholder: '请选择生效时间' },
      ]}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  columns={2}
  fields={[
    { key: 'title', label: '输入框', type: 'input' },
    { key: 'summary', label: '多行输入', type: 'textarea' },
    { key: 'mode', label: '下拉单选', type: 'select', options: [...] },
    { key: 'tags', label: '下拉多选', type: 'multiSelect', options: [...] },
    { key: 'priority', label: '单选组', type: 'radio', options: [...] },
    { key: 'channels', label: '多选组', type: 'checkboxGroup', options: [...] },
    { key: 'agreement', label: '单个勾选', type: 'checkbox', placeholder: '...' },
    { key: 'enabled', label: '开关', type: 'switch' },
    { key: 'amount', label: '数字', type: 'number' },
    { key: 'executeDate', label: '日期', type: 'date' },
    { key: 'executeTime', label: '时间', type: 'time' },
    { key: 'activeRange', label: '日期区间', type: 'dateRange' },
  ]}
/>`,
      },
    },
  },
};

export const SizeAndLabelLayout: Story = {
  name: '尺寸与标签布局',
  args: { fields: [] },
  render: () => {
    const [layout, setLayout] = React.useState<'horizontal' | 'vertical'>('vertical');
    const [size, setSize] = React.useState<'small' | 'middle' | 'large'>('middle');
    const [labelAlign, setLabelAlign] = React.useState<'left' | 'right'>('right');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Space>
          <ProButton onClick={() => setLayout(layout === 'vertical' ? 'horizontal' : 'vertical')}>
            切换布局: {layout}
          </ProButton>
          <ProButton
            onClick={() =>
              setSize(size === 'small' ? 'middle' : size === 'middle' ? 'large' : 'small')
            }
          >
            切换尺寸: {size}
          </ProButton>
          <ProButton
            onClick={() => setLabelAlign(labelAlign === 'left' ? 'right' : 'left')}
            disabled={layout !== 'horizontal'}
          >
            标签对齐: {labelAlign}
          </ProButton>
        </Space>
        <ProForm
          layout={layout}
          labelAlign={layout === 'horizontal' ? labelAlign : undefined}
          labelWidth={layout === 'horizontal' ? STORY_LABEL_WIDTH : undefined}
          size={size}
          fields={baseFields}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [layout, setLayout] = React.useState('vertical');
const [size, setSize] = React.useState('middle');

return (
  <ProForm
    layout={layout}
    size={size}
    fields={baseFields}
  />
);`,
      },
    },
  },
};

export const AdaptiveRemPreset: Story = {
  name: 'adaptive-rem 尺寸预设',
  args: { fields: [] },
  render: () => (
    <ProConfigProvider sizePreset="adaptive-rem">
      <div style={{ display: 'grid', gap: '1.2rem' }}>
        <ProForm
          labelWidth="14rem"
          columns={2}
          initialValues={{
            name: '流程审批',
            owner: '陈舟',
            status: 'processing',
            readonlySummary: '审批节点已同步',
          }}
          fields={[
            {
              key: 'name',
              label: '任务名称',
              type: 'input',
              placeholder: '请输入任务名称',
              tooltip: '用于展示任务主标题',
            },
            { key: 'owner', label: '负责人', type: 'input', placeholder: '请输入负责人' },
            {
              key: 'status',
              label: '任务状态',
              type: 'select',
              options: [
                { label: '待处理', value: 'todo' },
                { label: '处理中', value: 'processing' },
                { label: '已完成', value: 'done' },
              ],
            },
            {
              key: 'readonlySummary',
              label: '只读摘要',
              type: 'input',
              readonly: true,
            },
          ]}
        />
      </div>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`sizePreset="adaptive-rem"` 注入 ProForm 默认间距、字号和只读态尺寸变量；显式 `labelWidth` 仍遵循 number -> px，rem 宿主可传字符串长度。',
      },
      source: {
        code: `
<ProConfigProvider sizePreset="adaptive-rem">
  <ProForm
    labelWidth="14rem"
    columns={2}
    fields={[
      { key: 'name', label: '任务名称', type: 'input', tooltip: '说明' },
      { key: 'owner', label: '负责人', type: 'input' },
      { key: 'status', label: '任务状态', type: 'select', options: [...] },
      { key: 'readonlySummary', label: '只读摘要', type: 'input', readonly: true },
    ]}
  />
</ProConfigProvider>`,
      },
    },
  },
};

export const HorizontalLabelWidth: Story = {
  name: '横向标签宽度统一',
  args: { fields: [] },
  render: () => {
    const fields: ProFormField[] = [
      { key: 'short', label: '姓名', type: 'input', placeholder: '请输入姓名' },
      {
        key: 'idNo',
        label: '证件号码（身份证/护照）',
        type: 'input',
        placeholder: '请输入证件号码',
      },
      {
        key: 'contact',
        label: '紧急联系人电话',
        type: 'input',
        placeholder: '请输入联系电话',
      },
    ];

    return (
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Alert
          type="info"
          showIcon
          message="对比示例：上方使用默认示例宽度 140，下方使用 180，可快速观察不同 labelWidth 对横向对齐的影响。"
        />
        <ProForm
          layout="horizontal"
          labelWidth={STORY_LABEL_WIDTH}
          showFootButton={false}
          fields={fields}
        />
        <ProForm layout="horizontal" labelWidth={180} showFootButton={false} fields={fields} />
      </Space>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  layout="horizontal"
  labelWidth={140}
  fields={fields}
/>
<ProForm
  layout="horizontal"
  labelWidth={180}
  fields={fields}
/>`,
      },
    },
  },
};

export const LabelPositionCompat: Story = {
  name: 'labelPosition 兼容映射',
  args: { fields: [] },
  render: () => {
    const [labelPosition, setLabelPosition] = React.useState<'left' | 'right' | 'top'>('right');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Space>
          <ProButton
            onClick={() =>
              setLabelPosition(
                labelPosition === 'right' ? 'left' : labelPosition === 'left' ? 'top' : 'right',
              )
            }
          >
            切换 labelPosition: {labelPosition}
          </ProButton>
        </Space>
        <Alert
          type="info"
          showIcon
          message="兼容规则：top -> vertical；left/right -> horizontal + 对应 labelAlign。若同时显式传 layout 或 labelAlign，以显式参数优先。"
        />
        <ProForm
          labelPosition={labelPosition}
          labelWidth={labelPosition === 'top' ? undefined : STORY_LABEL_WIDTH}
          fields={baseFields}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  labelPosition="right" // 可选 left | right | top
  labelWidth={140}
  fields={baseFields}
/>`,
      },
    },
  },
};

export const GridLayout: Story = {
  name: '网格布局',
  args: { fields: [] },
  render: () => (
    <ProForm
      labelWidth={STORY_LABEL_WIDTH}
      columns={3}
      initialValues={{
        name: '审批流程改造',
        owner: '陈舟',
        priority: 'P1',
        startDate: undefined,
        endDate: undefined,
      }}
      fields={[
        { name: 'name', label: '任务名称', type: 'input', colSpan: 2, placeholder: '占两列' },
        { name: 'owner', label: '负责人', type: 'input', placeholder: '占一列' },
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
        { name: 'startDate', label: '开始时间', type: 'date' },
        { name: 'endDate', label: '结束时间', type: 'date' },
      ]}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  columns={3}
  fields={[
    { name: 'name', label: '任务名称', type: 'input', colSpan: 2, placeholder: '占两列' },
    { name: 'owner', label: '负责人', type: 'input', placeholder: '占一列' },
    { name: 'priority', label: '优先级', type: 'select', options: [...] },
    { name: 'startDate', label: '开始时间', type: 'date' },
    { name: 'endDate', label: '结束时间', type: 'date' },
  ]}
/>`,
      },
    },
  },
};

export const CustomOperation: Story = {
  name: '自定义操作区',
  args: { fields: [] },
  render: () => {
    const [message, setMessage] = React.useState('尚未触发');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <ProForm
          labelWidth={STORY_LABEL_WIDTH}
          fields={baseFields}
          operation={
            <Space>
              <ProButton onClick={() => setMessage('已保存草稿')}>保存草稿</ProButton>
              <ProButton type="primary" onClick={() => setMessage('已提交审批')}>
                提交审批
              </ProButton>
            </Space>
          }
        />
        <Alert type="success" showIcon message={message} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  fields={baseFields}
  operation={
    <Space>
      <ProButton onClick={() => setMessage('已保存草稿')}>保存草稿</ProButton>
      <ProButton type="primary" onClick={() => setMessage('已提交审批')}>
        提交审批
      </ProButton>
    </Space>
  }
/>`,
      },
    },
  },
};

export const FooterAlignAndEnter: Story = {
  name: '底部对齐与回车提交',
  args: { fields: [] },
  render: () => {
    const [result, setResult] = React.useState('尚未提交');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message={`Enter 行为说明：按 Enter 触发表单 submit（onSubmit），不是“点击任意 operation 按钮”。当前结果：${result}`}
        />
        <ProForm
          labelWidth={STORY_LABEL_WIDTH}
          footerAlign="right"
          footerStyle={{ paddingTop: 8 }}
          submitOnEnter
          initialValues={{ keyword: '审批流程重构' }}
          fields={[
            {
              name: 'keyword',
              label: '关键词',
              type: 'input',
              placeholder: '输入后按 Enter 直接提交',
            },
            {
              name: 'owner',
              label: '负责人',
              type: 'input',
              placeholder: '支持 Enter 提交',
            },
          ]}
          onSubmit={(values) => setResult(`已提交 ${JSON.stringify(values)}`)}
          operation={
            <Space>
              <ProButton>重置</ProButton>
              <ProButton type="primary" htmlType="submit">
                查询
              </ProButton>
            </Space>
          }
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  footerAlign="right"
  submitOnEnter
  fields={[
    { name: 'keyword', label: '关键词', type: 'input' },
    ...
  ]}
  onSubmit={(values) => ...}
/>`,
      },
    },
  },
};

export const Dependencies: Story = {
  name: '依赖联动',
  args: { fields: [] },
  render: () => {
    const ref = React.useRef<ProFormRef>(null);
    const initialValues = {
      mode: 'simple',
      templateKeep: 'basic',
      templateReset: 'basic',
    };
    const [values, setValues] = React.useState<Record<string, unknown>>(initialValues);

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message="dependency 默认只联动 options/hidden，不会自动清空目标字段。只有显式开启 resetOnSourceChange 时，切换 source 才会清空目标值；这个规则对用户交互和 ref.setValues 都生效。"
        />
        <Space>
          <ProButton onClick={() => ref.current?.setValues({ mode: 'simple' })}>
            切到简单模式
          </ProButton>
          <ProButton onClick={() => ref.current?.setValues({ mode: 'advanced' })}>
            切到高级模式
          </ProButton>
          <ProButton
            onClick={() =>
              ref.current?.setValues({
                templateKeep: 'approval',
                templateReset: 'approval',
              })
            }
          >
            预填两个目标字段
          </ProButton>
        </Space>
        <ProForm
          labelWidth={270}
          ref={ref}
          initialValues={initialValues}
          dependencies={[
            {
              source: 'mode',
              target: 'templateKeep',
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
              target: 'templateReset',
              resetOnSourceChange: true,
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
            {
              name: 'templateKeep',
              label: '模板（默认不清空）',
              type: 'select',
              placeholder: '切换模式后会保留当前值',
            },
            {
              name: 'templateReset',
              label: '模板（显式开启 resetOnSourceChange）',
              type: 'select',
              placeholder: '切换模式后自动清空',
            },
          ]}
          onValuesChange={(_, nextValues) => setValues(nextValues as Record<string, unknown>)}
        />
        <Alert type="success" showIcon message={`当前值：${JSON.stringify(values)}`} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  dependencies={[
    {
      source: 'mode',
      target: 'templateKeep',
      optionsMap: {
        simple: [...],
        advanced: [...],
      },
    },
    {
      source: 'mode',
      target: 'templateReset',
      resetOnSourceChange: true,
      optionsMap: {
        simple: [...],
        advanced: [...],
      },
    },
  ]}
  fields={[
    { name: 'mode', label: '模式', type: 'select', options: [...] },
    { name: 'templateKeep', label: '模板（默认不清空）', type: 'select' },
    { name: 'templateReset', label: '模板（显式开启 resetOnSourceChange）', type: 'select' },
  ]}
/>`,
      },
    },
  },
};

export const CustomFieldSuffix: Story = {
  name: '自定义字段后缀',
  args: { fields: [] },
  render: () => (
    <ProForm
      labelWidth={STORY_LABEL_WIDTH}
      fields={[
        {
          name: 'keyword',
          label: '关键词',
          type: 'input',
          render: () => (
            <Space>
              <Input placeholder="请输入关键词" />
              <Tag color="blue">后缀标签</Tag>
              <ProButton size="small">校验</ProButton>
            </Space>
          ),
          formItemProps: {
            rules: [{ required: true, message: '请输入关键词' }],
          },
        },
      ]}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  fields={[
    {
      name: 'keyword',
      label: '关键词',
      type: 'input',
      render: () => (
        <Space>
          <Input placeholder="请输入关键词" />
          <Tag color="blue">后缀标签</Tag>
          <ProButton size="small">校验</ProButton>
        </Space>
      ),
    },
  ]}
/>`,
      },
    },
  },
};

export const SchemaAndExtensionContract: Story = {
  name: 'schema / 联动 / 扩展路径',
  args: {
    fields: [],
  },
  render: () => {
    const [result, setResult] = React.useState('尚未提交');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message="这组示例把 schema、依赖联动、只读态和注册表扩展放在一起；模式切换时 template 开启 resetOnSourceChange，避免出现“已选值不在下拉列表”的割裂状态。"
        />
        <ProConfigProvider componentRegistry={{ 'custom-note': RegistryInput }}>
          <ProForm
            labelWidth={STORY_LABEL_WIDTH}
            submitOnEnter
            initialValues={{
              mode: 'simple',
              template: 'basic',
              note: '内部说明',
              readonlySummary: 'readonly mode',
            }}
            dependencies={[
              {
                source: 'mode',
                target: 'template',
                resetOnSourceChange: true,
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
              {
                name: 'note',
                label: '扩展字段',
                type: 'custom-note',
                componentProps: { placeholder: '来自 componentRegistry 的扩展输入' },
              },
              {
                name: 'readonlySummary',
                label: '只读摘要',
                type: 'input',
                readonly: true,
              },
            ]}
            onSubmit={(values) => setResult(`提交成功: ${JSON.stringify(values)}`)}
          />
        </ProConfigProvider>
        <Tag color="blue">{result}</Tag>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProConfigProvider componentRegistry={{ 'custom-note': RegistryInput }}>
  <ProForm
    dependencies={[{ source: 'mode', target: 'template', resetOnSourceChange: true, optionsMap: ... }]}
    fields={[
      { name: 'mode', label: '模式', type: 'select', options: [...] },
      { name: 'template', label: '模板', type: 'select' },
      { name: 'note', label: '扩展字段', type: 'custom-note' },
      { name: 'readonlySummary', label: '只读摘要', type: 'input', readonly: true },
    ]}
  />
</ProConfigProvider>`,
      },
    },
  },
};

export const CustomWholeItem: Story = {
  name: '自定义整体表单项',
  args: { fields: [] },
  render: () => {
    type StrategyValue = {
      level: 'strict' | 'normal' | 'flexible';
      timeoutMinutes: number;
      autoEscalate: boolean;
    };

    const defaultStrategy: StrategyValue = {
      level: 'normal',
      timeoutMinutes: 30,
      autoEscalate: true,
    };

    return (
      <ProForm
        labelWidth={200}
        initialValues={{ name: '审批流程重构', strategy: defaultStrategy }}
        fields={[
          {
            name: 'name',
            label: '任务名称',
            type: 'input',
            placeholder: '普通字段',
            formItemProps: { rules: [{ required: true, message: '请输入任务名称' }] },
          },
          {
            name: 'strategy',
            label: '审批策略（整体自定义）',
            type: 'input',
            formItemProps: {
              rules: [{ required: true, message: '请配置审批策略' }],
            },
            render: ({ values, form }) => {
              const strategy = (values.strategy as StrategyValue | undefined) ?? defaultStrategy;

              const updateStrategy = (patch: Partial<StrategyValue>) => {
                form.setFieldValue('strategy', { ...strategy, ...patch });
              };

              return (
                <div
                  style={{
                    border: '1px solid #d9e6ff',
                    borderRadius: 10,
                    padding: 12,
                    background: '#f7faff',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}
                  >
                    <div style={{ fontWeight: 600 }}>企业级审批策略面板</div>
                    <Tag color={strategy.autoEscalate ? 'blue' : 'default'}>
                      {strategy.autoEscalate ? '自动升级已开启' : '自动升级已关闭'}
                    </Tag>
                  </div>
                  <Space direction="vertical" size={10} style={{ width: '100%' }}>
                    <div>
                      <div style={{ marginBottom: 4, color: '#666' }}>策略级别</div>
                      <Space>
                        <ProButton
                          type={strategy.level === 'strict' ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ level: 'strict' })}
                        >
                          严格
                        </ProButton>
                        <ProButton
                          type={strategy.level === 'normal' ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ level: 'normal' })}
                        >
                          标准
                        </ProButton>
                        <ProButton
                          type={strategy.level === 'flexible' ? 'primary' : 'default'}
                          onClick={() => updateStrategy({ level: 'flexible' })}
                        >
                          灵活
                        </ProButton>
                      </Space>
                    </div>
                    <div>
                      <div style={{ marginBottom: 4, color: '#666' }}>超时分钟</div>
                      <Space>
                        <ProButton onClick={() => updateStrategy({ timeoutMinutes: 15 })}>
                          15 分钟
                        </ProButton>
                        <ProButton onClick={() => updateStrategy({ timeoutMinutes: 30 })}>
                          30 分钟
                        </ProButton>
                        <ProButton onClick={() => updateStrategy({ timeoutMinutes: 60 })}>
                          60 分钟
                        </ProButton>
                      </Space>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ color: '#666' }}>自动升级到上级审批人</span>
                      <ProButton
                        type={strategy.autoEscalate ? 'primary' : 'default'}
                        onClick={() => updateStrategy({ autoEscalate: !strategy.autoEscalate })}
                      >
                        {strategy.autoEscalate ? '关闭' : '开启'}
                      </ProButton>
                    </div>
                    <Alert
                      showIcon
                      type={strategy.level === 'strict' ? 'warning' : 'info'}
                      message={`当前策略: ${strategy.level} / ${strategy.timeoutMinutes}分钟 / ${
                        strategy.autoEscalate ? '自动升级' : '不自动升级'
                      }`}
                    />
                  </Space>
                </div>
              );
            },
          },
        ]}
        operation={
          <Space>
            <ProButton>保存草稿</ProButton>
            <ProButton type="primary">提交审批</ProButton>
          </Space>
        }
      />
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  fields={[
    { name: 'name', label: '任务名称', type: 'input' },
    {
      name: 'strategy',
      label: '审批策略（整体自定义）',
      render: ({ values, form }) => {
        const strategy = values.strategy;
        const updateStrategy = (patch) => form.setFieldValue('strategy', { ...strategy, ...patch });
        
        return (
          <div className="custom-panel">
            <Space>
              <ProButton onClick={() => updateStrategy({ level: 'strict' })}>严格</ProButton>
              ...
            </Space>
          </div>
        );
      }
    }
  ]}
/>`,
      },
    },
  },
};

export const HiddenAndMultiHidden: Story = {
  name: '显示隐藏联动',
  args: {
    initialValues: { mode: 'personal' },
    dependencies: [
      {
        source: 'mode',
        target: 'companyName',
        hidden: {
          personal: true,
          company: false,
        },
      },
      {
        source: 'mode',
        target: 'taxId',
        hidden: {
          personal: true,
          company: false,
        },
      },
      {
        source: 'mode',
        target: 'personalName',
        hidden: {
          personal: false,
          company: true,
        },
      },
    ],
    fields: [
      {
        name: 'mode',
        label: '业务类型',
        type: 'select',
        options: [
          { label: '个人', value: 'personal' },
          { label: '企业', value: 'company' },
        ],
      },
      { name: 'companyName', label: '公司名称', type: 'input', placeholder: '企业类型显示' },
      { name: 'taxId', label: '税号', type: 'input', placeholder: '企业类型显示' },
      { name: 'personalName', label: '姓名', type: 'input', placeholder: '个人类型显示' },
    ],
  },
};

export const NormalizeValuesContract: Story = {
  name: 'normalizeValues 契约',
  args: { fields: [] },
  render: () => {
    const ref = React.useRef<ProFormRef>(null);
    const [submitResult, setSubmitResult] = React.useState('尚未提交');
    const [refResult, setRefResult] = React.useState('尚未读取');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message="normalizeValues 作用于提交和 Ref 读取。表单里可以保留原始输入，但 onSubmit 和 ref.getValues() 读到的都是归一化后的值；resetFields 会回到 initialValues。"
        />
        <Space>
          <ProButton
            onClick={() =>
              ref.current?.setValues({
                keyword: '  审批流程重构  ',
                code: ' risk-01 ',
                owner: '  陈舟  ',
              })
            }
          >
            填充脏值
          </ProButton>
          <ProButton onClick={() => setRefResult(JSON.stringify(ref.current?.getValues() ?? {}))}>
            读取 Ref 值
          </ProButton>
        </Space>
        <ProForm
          labelWidth={STORY_LABEL_WIDTH}
          ref={ref}
          initialValues={{
            keyword: '  流程模板  ',
            code: ' tpl-01 ',
            owner: '  系统用户  ',
          }}
          normalizeValues={(values) => ({
            ...values,
            keyword: typeof values.keyword === 'string' ? values.keyword.trim() : values.keyword,
            code: typeof values.code === 'string' ? values.code.trim().toUpperCase() : values.code,
            owner: typeof values.owner === 'string' ? values.owner.trim() : values.owner,
          })}
          fields={[
            {
              name: 'keyword',
              label: '关键词',
              type: 'input',
              placeholder: '提交时会 trim',
            },
            {
              name: 'code',
              label: '编码',
              type: 'input',
              placeholder: '提交时会 trim + uppercase',
            },
            {
              name: 'owner',
              label: '负责人',
              type: 'input',
              placeholder: '提交时会 trim',
            },
          ]}
          onSubmit={(values) => setSubmitResult(JSON.stringify(values))}
        />
        <Alert type="success" showIcon message={`提交结果：${submitResult}`} />
        <Alert type="success" showIcon message={`Ref 结果：${refResult}`} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  normalizeValues={(values) => ({
    ...values,
    keyword: typeof values.keyword === 'string' ? values.keyword.trim() : values.keyword,
    code: typeof values.code === 'string' ? values.code.trim().toUpperCase() : values.code,
  })}
  fields={[
    { name: 'keyword', label: '关键词', type: 'input' },
    { name: 'code', label: '编码', type: 'input' },
  ]}
  onSubmit={(values) => console.log(values)}
/>`,
      },
    },
  },
};

export const RefControl: Story = {
  name: 'Ref 控制',
  args: { fields: [] },
  render: () => {
    const ref = React.useRef<ProFormRef>(null);

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Space>
          <ProButton
            onClick={() =>
              ref.current?.setValues({ name: '自动填充任务', owner: '系统用户', priority: 'P0' })
            }
          >
            填充示例
          </ProButton>
          <ProButton onClick={() => ref.current?.resetFields()}>重置</ProButton>
        </Space>
        <Alert
          type="info"
          showIcon
          message="Ref.setValues 可用于程序化回填，Ref.resetFields 会回到 initialValues；若字段配置了 resetOnSourceChange，命令式改写 source 字段时也会触发相同的联动清空。"
        />
        <ProForm ref={ref} labelWidth={STORY_LABEL_WIDTH} fields={baseFields} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const ref = React.useRef<ProFormRef>(null);

return (
  <>
    <Space>
      <ProButton onClick={() => ref.current?.setValues({ ... })}>填充</ProButton>
      <ProButton onClick={() => ref.current?.resetFields()}>重置</ProButton>
    </Space>
    <ProForm ref={ref} fields={baseFields} />
  </>
);`,
      },
    },
  },
};
export const NestedNamePath: Story = {
  name: 'NamePath 嵌套路径',
  args: { fields: [] },
  render: () => {
    const [result, setResult] = React.useState('尚未提交');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message="key / name 支持 NamePath 数组：['address', 'city'] 会把表单值存储在嵌套对象 address.city 下。dependency 的 source / target 同样支持 NamePath，联动显隐和 resetOnSourceChange 均按嵌套路径读写。"
        />
        <ProForm
          labelWidth={200}
          initialValues={{
            contact: {
              name: '陈舟',
              type: 'internal',
              internal: { employeeId: 'EMP-001' },
            },
          }}
          dependencies={[
            {
              // source 是嵌套路径：contact.type
              source: ['contact', 'type'],
              // target 是嵌套路径：contact.internal.employeeId
              target: ['contact', 'internal', 'employeeId'],
              resetOnSourceChange: true,
              hidden: (sourceValue) => sourceValue !== 'internal',
            },
            {
              source: ['contact', 'type'],
              target: ['contact', 'externalCode'],
              resetOnSourceChange: true,
              hidden: (sourceValue) => sourceValue !== 'external',
            },
          ]}
          fields={[
            {
              // key 是嵌套路径
              key: ['contact', 'name'],
              label: '联系人姓名',
              type: 'input',
              placeholder: '请输入姓名',
              formItemProps: { rules: [{ required: true, message: '请输入联系人姓名' }] },
            },
            {
              key: ['contact', 'type'],
              label: '联系人类型',
              type: 'select',
              options: [
                { label: '内部员工', value: 'internal' },
                { label: '外部合作方', value: 'external' },
              ],
            },
            {
              // 隐藏逻辑由上方 dependency 控制（type = internal 时显示）
              key: ['contact', 'internal', 'employeeId'],
              label: '工号（仅内部）',
              type: 'input',
              placeholder: '例：EMP-001',
            },
            {
              // 隐藏逻辑由上方 dependency 控制（type = external 时显示）
              key: ['contact', 'externalCode'],
              label: '外部编码（仅外部）',
              type: 'input',
              placeholder: '例：EXT-888',
            },
          ]}
          onSubmit={(values) => setResult(JSON.stringify(values, null, 2))}
        />
        <Alert
          type="success"
          showIcon
          message={
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              提交结果：{result}
            </pre>
          }
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
// key / name 和 dependency source/target 都支持 NamePath 数组
<ProForm
  initialValues={{ contact: { name: '陈舟', type: 'internal', internal: { employeeId: 'EMP-001' } } }}
  dependencies={[
    {
      source: ['contact', 'type'],
      target: ['contact', 'internal', 'employeeId'],
      resetOnSourceChange: true,
      hidden: (sourceValue) => sourceValue !== 'internal',
    },
    {
      source: ['contact', 'type'],
      target: ['contact', 'externalCode'],
      resetOnSourceChange: true,
      hidden: (sourceValue) => sourceValue !== 'external',
    },
  ]}
  fields={[
    { key: ['contact', 'name'], label: '联系人姓名', type: 'input' },
    {
      key: ['contact', 'type'],
      label: '联系人类型',
      type: 'select',
      options: [{ label: '内部员工', value: 'internal' }, { label: '外部合作方', value: 'external' }],
    },
    { key: ['contact', 'internal', 'employeeId'], label: '工号（仅内部）', type: 'input' },
    { key: ['contact', 'externalCode'], label: '外部编码（仅外部）', type: 'input' },
  ]}
  onSubmit={(values) => console.log(values)}
/>`,
      },
    },
  },
};

export const AutoComplete: Story = {
  name: 'autoComplete 自动完成',
  args: { fields: [] },
  render: () => {
    const [result, setResult] = React.useState('尚未提交');

    const cityOptions = [
      { label: '北京', value: '北京' },
      { label: '上海', value: '上海' },
      { label: '广州', value: '广州' },
      { label: '深圳', value: '深圳' },
      { label: '杭州', value: '杭州' },
      { label: '成都', value: '成都' },
      { label: '武汉', value: '武汉' },
    ];

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Alert
          type="info"
          showIcon
          message="autoComplete 是带候选提示的文本输入框。只读态下若 options 有对应 label 会显示 label（与 select 行为一致），否则直接显示原始值。"
        />
        <ProForm
          labelWidth={160}
          columns={2}
          initialValues={{
            city: '上海',
            keyword: '',
            readonlyField: '深圳',
            readonlyRaw: 'SH-007',
          }}
          fields={[
            {
              key: 'city',
              label: '城市（带选项）',
              type: 'autoComplete',
              placeholder: '输入或选择城市',
              options: cityOptions,
            },
            {
              key: 'keyword',
              label: '关键词（自由输入）',
              type: 'autoComplete',
              placeholder: '任意输入关键词',
              componentProps: {
                // filterOption 让输入内容实时过滤候选项
                filterOption: (inputValue: string, option: { value?: string }) =>
                  option?.value?.includes(inputValue) ?? false,
              },
              options: cityOptions,
            },
            {
              key: 'readonlyField',
              label: '只读（显示 label）',
              type: 'autoComplete',
              readonly: true,
              options: cityOptions,
            },
            {
              key: 'readonlyRaw',
              label: '只读（无匹配 label）',
              type: 'autoComplete',
              readonly: true,
              // 没有 options，只读态直接显示原始值
            },
          ]}
          onSubmit={(values) => setResult(JSON.stringify(values))}
        />
        <Alert type="success" showIcon message={`提交结果：${result}`} />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProForm
  columns={2}
  fields={[
    {
      key: 'city',
      label: '城市',
      type: 'autoComplete',
      placeholder: '输入或选择城市',
      options: [
        { label: '北京', value: '北京' },
        { label: '上海', value: '上海' },
        // ...
      ],
    },
    {
      key: 'keyword',
      label: '关键词',
      type: 'autoComplete',
      componentProps: {
        filterOption: (inputValue, option) => option?.value?.includes(inputValue),
      },
      options: cityOptions,
    },
  ]}
  onSubmit={(values) => console.log(values)}
/>`,
      },
    },
  },
};
