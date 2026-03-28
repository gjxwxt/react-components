import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Alert, Input, Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProForm, type ProFormField, type ProFormRef } from '../src/pro-form';

type Story = StoryObj<typeof meta>;

const meta = {
  title: '表单/ProForm-表单',
  component: ProForm,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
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
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProForm>;

export default meta;

const baseFields: ProFormField[] = [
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
    initialValues: { name: '审批任务', owner: '陈舟', priority: 'P1' },
    fields: baseFields,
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
};

export const ReadonlyAndDisabled: Story = {
  name: '只读与禁用',
  args: { fields: [] },
  render: () => (
    <Space direction="vertical" style={{ width: '100%' }} size={16}>
      <ProForm
        readonly
        fields={[
          {
            name: 'readonlyName',
            label: '只读字段',
            type: 'input',
            style: { width: 220 },
          },
          {
            name: 'readonlyMode',
            label: '只读选择',
            type: 'select',
            options: [
              { label: '简单模式', value: 'simple' },
              { label: '高级模式', value: 'advanced' },
            ],
            style: { width: 220 },
          },
        ]}
        initialValues={{ readonlyName: '只读内容', readonlyMode: 'simple' }}
      />
      <ProForm
        disabled
        fields={baseFields}
        initialValues={{ name: '全表单禁用', owner: '系统', priority: 'P2' }}
      />
      <ProForm
        fields={[
          { name: 'mixReadonly', label: '字段级只读', type: 'input', readonly: true },
          { name: 'mixEditable', label: '字段级可编辑', type: 'input' },
        ]}
        initialValues={{ mixReadonly: '字段只读值', mixEditable: '字段可编辑值' }}
      />
    </Space>
  ),
};

export const InlineForm: Story = {
  name: '行内表单',
  args: { fields: [] },
  render: () => (
    <ProForm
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
};

export const SizeAndLabelLayout: Story = {
  name: '尺寸与标签布局',
  args: { fields: [] },
  render: () => {
    const [layout, setLayout] = React.useState<'horizontal' | 'vertical'>('vertical');
    const [size, setSize] = React.useState<'small' | 'middle' | 'large'>('middle');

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
        </Space>
        <ProForm
          layout={layout}
          size={size}
          labelCol={layout === 'horizontal' ? { span: 4 } : undefined}
          wrapperCol={layout === 'horizontal' ? { span: 14 } : undefined}
          fields={baseFields}
        />
      </div>
    );
  },
};

export const GridLayout: Story = {
  name: '网格布局',
  args: { fields: [] },
  render: () => (
    <ProForm
      columns={3}
      initialValues={{ name: '审批流程改造', owner: '陈舟', priority: 'P1', startDate: undefined, endDate: undefined }}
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
};

export const CustomOperation: Story = {
  name: '自定义操作区',
  args: { fields: [] },
  render: () => {
    const [message, setMessage] = React.useState('尚未触发');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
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
        />
        <Alert type="success" showIcon message={message} />
      </div>
    );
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
    const [values, setValues] =
      React.useState<Record<string, unknown>>(initialValues);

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
          onValuesChange={(_, nextValues) =>
            setValues(nextValues as Record<string, unknown>)
          }
        />
        <Alert
          type="success"
          showIcon
          message={`当前值：${JSON.stringify(values)}`}
        />
      </div>
    );
  },
};

export const CustomFieldSuffix: Story = {
  name: '自定义字段后缀',
  args: { fields: [] },
  render: () => (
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
          formItemProps: {
            rules: [{ required: true, message: '请输入关键词' }],
          },
        },
      ]}
    />
  ),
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
          message="这组示例把 schema、依赖联动、只读态和注册表扩展放在一起，用来说明 ProForm 的协议边界。"
        />
        <ProConfigProvider componentRegistry={{ 'custom-note': RegistryInput }}>
          <ProForm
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
          <ProButton
            onClick={() =>
              setRefResult(JSON.stringify(ref.current?.getValues() ?? {}))
            }
          >
            读取 Ref 值
          </ProButton>
        </Space>
        <ProForm
          ref={ref}
          initialValues={{
            keyword: '  流程模板  ',
            code: ' tpl-01 ',
            owner: '  系统用户  ',
          }}
          normalizeValues={(values) => ({
            ...values,
            keyword:
              typeof values.keyword === 'string' ? values.keyword.trim() : values.keyword,
            code:
              typeof values.code === 'string'
                ? values.code.trim().toUpperCase()
                : values.code,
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
        <ProForm ref={ref} fields={baseFields} />
      </div>
    );
  },
};
