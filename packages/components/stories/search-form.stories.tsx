import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Alert, Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProTable } from '../src/pro-table';
import { ProConfigProvider } from '../src/pro-config-provider';
import { SearchForm, type SearchFormRef } from '../src/search-form';
import { createObjectTypeDetail } from './story-type-detail';

const searchFormFieldDetail = createObjectTypeDetail({
  name: 'SearchFormField',
  fields: [
    { name: 'name', type: 'string', description: '字段唯一标识' },
    { name: 'label', type: 'string', description: '字段标签' },
    {
      name: 'type',
      type: 'SearchFormFieldType',
      description: '字段类型 ("text" | "select" | "date" | "dateRange")',
    },
    { name: 'hidden', type: 'boolean', optional: true, description: '是否隐藏' },
    { name: 'placeholder', type: 'string', optional: true, description: '占位符' },
    { name: 'options', type: "SelectProps['options']", optional: true, description: '下拉选项' },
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
    '这是 SearchForm 最核心的配置项，通过它可以快速生成标准查询表单。',
    '推荐使用 type 配合 builtin 或者 componentRegistry 注册来自定义渲染，保持结构统一。',
  ],
  example: [
    'const fields: SearchFormField[] = [',
    "  { name: 'keyword', label: '关键字', type: 'text' },",
    "  { name: 'status', label: '状态', type: 'select', options: [{ label: '开启', value: 1 }] },",
    '];',
  ],
});

const searchFormComponentRegistryDetail = createObjectTypeDetail({
  name: 'SearchFormComponentRegistry',
  fields: [{ name: '[type: string]', type: 'ComponentType', description: '注册的自定义组件' }],
  notes: [
    '用于扩展 SearchForm 支持的 type 类型，方便复用业务特有的搜索组件（如人员选择器）。',
    '注册后的组件可以直接在 fields 中通过 type 名调用。',
  ],
  example: [
    'const registry = {',
    "  'user-select': UserSelectComponent,",
    '};',
    '<SearchForm componentRegistry={registry} fields={[{ type: "user-select", name: "user" }]} />',
  ],
});

const meta = {
  title: '数据展示/SearchForm-查询表单',
  component: SearchForm,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    submitOnEnter: {
      control: 'boolean',
      description: '是否允许按 Enter 直接触发查询，默认 true',
    },
    columns: {
      control: 'number',
      description: '固定列模式列数；不传则走弹性模式',
    },
    labelWidth: {
      control: 'text',
      description: '标签宽度，支持 number 或 auto',
    },
    labelAlign: {
      control: 'inline-radio',
      options: ['left', 'center', 'right'],
      description: '标签文字对齐方式',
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
    fields: {
      description: '搜索表单字段配置',
      table: {
        type: {
          summary: 'SearchFormField[]',
          detail: searchFormFieldDetail,
        },
      },
    },
    componentRegistry: {
      control: false,
      description: '局部业务组件注册表，用于扩展 type 类型',
      table: {
        type: {
          summary: 'SearchFormComponentRegistry',
          detail: searchFormComponentRegistryDetail,
        },
      },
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
    labelWidth: 'auto',
    labelAlign: 'right',
    onSearch: (values, meta) => console.log('查询', values, meta),
    onReset: (values, meta) => console.log('重置', values, meta),
  },
  parameters: {
    docs: {
      source: {
        code: `
<SearchForm
  labelWidth="auto"
  fields={[
    { type: 'text', name: 'keyword', label: '关键词', placeholder: '请输入关键词' },
    {
      type: 'select',
      name: 'status',
      label: '状态',
      options: [
        { value: 'running', label: '执行中' },
        { value: 'done', label: '已完成' },
        { value: 'failed', label: '已失败' },
      ],
    },
  ]}
  onSearch={(values, meta) => console.log('查询', values)}
  onReset={(values, meta) => console.log('重置', values)}
/>`,
      },
    },
  },
};

export const 列表页协议: Story = {
  args: { fields: [] },
  parameters: {
    docs: {
      source: {
        code: `
render: () => {
  type Row = {
    id: string;
    name: string;
    owner: string;
    status: string;
  };

  const rows: Row[] = [
    { id: '1', name: '审批流程引擎改造', owner: '陈舟', status: '进行中' },
    { id: '2', name: '指标看板升级', owner: '李青', status: '待验收' },
    { id: '3', name: '资源同步任务', owner: '王宁', status: '已完成' },
  ];

  const [page, setPage] = React.useState(2);
  const [query, setQuery] = React.useState<Record<string, unknown>>({});
  const [lastMeta, setLastMeta] = React.useState('尚未触发');

  const filteredRows = rows.filter((row) => {
    const keyword = String(query.keyword ?? '').trim().toLowerCase();
    const status = String(query.status ?? '').trim();
    const matchKeyword =
      !keyword ||
      row.name.toLowerCase().includes(keyword) ||
      row.owner.toLowerCase().includes(keyword);
    const matchStatus = !status || row.status === status;
    return matchKeyword && matchStatus;
  });

  return (
    <ProCard header="列表页查询协议" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
      <Space size={8} wrap>
        <Tag color="blue">当前页：{page}</Tag>
        <Tag color="green">当前条件：{JSON.stringify(query)}</Tag>
      </Space>
      <Alert type="info" showIcon message={lastMeta} />

      <SearchForm
        resetPageOnSearch
        resetPageOnReset={false}
        stripEmptyValues
        normalizeValues={(values) => ({
          ...values,
          keyword: String(values.keyword ?? '').trim(),
        })}
        fields={[
          { type: 'text', name: 'keyword', label: '关键词', placeholder: '任务名称 / 负责人' },
          {
            type: 'select',
            name: 'status',
            label: '状态',
            placeholder: '请选择状态',
            options: [
              { value: '进行中', label: '进行中' },
              { value: '待验收', label: '待验收' },
              { value: '已完成', label: '已完成' },
            ],
            style: { width: 160 },
          },
        ]}
        onSearch={(values, meta) => {
          setQuery(values);
          setPage((currentPage) => (meta.resetPage ? 1 : currentPage));
          setLastMeta(\`查询: page=\${meta.page}, resetPage=\${String(meta.resetPage)}, trigger=\${meta.trigger}\`);
        }}
        onReset={(values, meta) => {
          setQuery(values);
          setPage((currentPage) => (meta.resetPage ? 1 : currentPage));
          setLastMeta(\`重置: page=\${meta.page}, resetPage=\${String(meta.resetPage)}, trigger=\${meta.trigger}\`);
        }}
      />

      <ProTable<Row>
        columns={[
          { key: 'name', title: '任务名称', dataIndex: 'name' },
          { key: 'owner', title: '负责人', dataIndex: 'owner' },
          { key: 'status', title: '状态', dataIndex: 'status' },
        ]}
        dataSource={filteredRows}
        pagination={{ current: page, pageSize: 10, total: filteredRows.length }}
        onPageChange={(nextPage) => setPage(nextPage)}
        showRefresh={false}
        showColumnSetting={false}
      />
    </ProCard>
  );
}`,
      },
    },
  },
  render: () => {
    type Row = {
      id: string;
      name: string;
      owner: string;
      status: string;
    };

    const rows: Row[] = [
      { id: '1', name: '审批流程引擎改造', owner: '陈舟', status: '进行中' },
      { id: '2', name: '指标看板升级', owner: '李青', status: '待验收' },
      { id: '3', name: '资源同步任务', owner: '王宁', status: '已完成' },
    ];

    const [page, setPage] = React.useState(2);
    const [query, setQuery] = React.useState<Record<string, unknown>>({});
    const [lastMeta, setLastMeta] = React.useState('尚未触发');

    const filteredRows = rows.filter((row) => {
      const keyword = String(query.keyword ?? '')
        .trim()
        .toLowerCase();
      const status = String(query.status ?? '').trim();
      const matchKeyword =
        !keyword ||
        row.name.toLowerCase().includes(keyword) ||
        row.owner.toLowerCase().includes(keyword);
      const matchStatus = !status || row.status === status;
      return matchKeyword && matchStatus;
    });

    return (
      <ProCard header="列表页查询协议" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
        <Space size={8} wrap>
          <Tag color="blue">当前页：{page}</Tag>
          <Tag color="green">当前条件：{JSON.stringify(query)}</Tag>
        </Space>
        <Alert type="info" showIcon message={lastMeta} />

        <SearchForm
          resetPageOnSearch
          resetPageOnReset={false}
          stripEmptyValues
          normalizeValues={(values) => ({
            ...values,
            keyword: String(values.keyword ?? '').trim(),
          })}
          fields={[
            { type: 'text', name: 'keyword', label: '关键词', placeholder: '任务名称 / 负责人' },
            {
              type: 'select',
              name: 'status',
              label: '状态',
              placeholder: '请选择状态',
              options: [
                { value: '进行中', label: '进行中' },
                { value: '待验收', label: '待验收' },
                { value: '已完成', label: '已完成' },
              ],
              style: { width: 160 },
            },
          ]}
          onSearch={(values, meta) => {
            setQuery(values);
            setPage((currentPage) => (meta.resetPage ? 1 : currentPage));
            setLastMeta(
              `查询: page=${meta.page}, resetPage=${String(meta.resetPage)}, trigger=${meta.trigger}`,
            );
          }}
          onReset={(values, meta) => {
            setQuery(values);
            setPage((currentPage) => (meta.resetPage ? 1 : currentPage));
            setLastMeta(
              `重置: page=${meta.page}, resetPage=${String(meta.resetPage)}, trigger=${meta.trigger}`,
            );
          }}
        />

        <ProTable<Row>
          columns={[
            { key: 'name', title: '任务名称', dataIndex: 'name' },
            { key: 'owner', title: '负责人', dataIndex: 'owner' },
            { key: 'status', title: '状态', dataIndex: 'status' },
          ]}
          dataSource={filteredRows}
          pagination={{ current: page, pageSize: 10, total: filteredRows.length }}
          onPageChange={(nextPage) => setPage(nextPage)}
          showRefresh={false}
          showColumnSetting={false}
        />
      </ProCard>
    );
  },
};

export const 弹性布局与展开收起: Story = {
  args: { fields: [] },
  parameters: {
    docs: {
      source: {
        code: `
<SearchForm
  collapsible
  defaultCollapsed
  collapseRenderCount={3}
  submitOnEnter
  stripEmptyValues
  actionsAlign="right"
  labelWidth="auto"
  labelAlign="right"
  fieldMinWidth={220}
  fieldMaxWidth={360}
  fields={[
    { type: 'text', name: 'keyword', label: '关键词', placeholder: '输入后可按 Enter 查询' },
    { type: 'select', name: 'status', label: '状态', placeholder: '请选择状态', options: statusOptions },
    { type: 'text', name: 'owner', label: '负责人', placeholder: '请输入负责人' },
    { type: 'text', name: 'module', label: '业务模块', placeholder: '请输入业务模块' },
  ]}
  normalizeValues={(values) => ({
    ...values,
    keyword: String(values.keyword ?? '').trim(),
  })}
  onSearch={(values, meta) => console.log('查询', values, meta)}
  onReset={(values, meta) => console.log('重置', values, meta)}
/>`,
      },
    },
  },
  render: () => (
    <SearchForm
      collapsible
      defaultCollapsed
      collapseRenderCount={3}
      submitOnEnter
      stripEmptyValues
      actionsAlign="right"
      labelWidth="auto"
      labelAlign="right"
      fieldMinWidth={220}
      fieldMaxWidth={360}
      fields={[
        { type: 'text', name: 'keyword', label: '关键词', placeholder: '输入后可按 Enter 查询' },
        {
          type: 'select',
          name: 'status',
          label: '状态',
          placeholder: '请选择状态',
          options: statusOptions,
        },
        { type: 'text', name: 'owner', label: '负责人', placeholder: '请输入负责人' },
        { type: 'text', name: 'module', label: '业务模块', placeholder: '请输入业务模块' },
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

export const 固定列布局: Story = {
  args: { fields: [] },
  parameters: {
    docs: {
      source: {
        code: `
<SearchForm
  columns={3}
  labelWidth="auto"
  labelAlign="right"
  collapsible
  defaultCollapsed={false}
  fields={[
    { type: 'text', name: 'name', label: '姓名', placeholder: '请输入姓名' },
    { type: 'text', name: 'age', label: '年龄', placeholder: '请输入年龄' },
    { type: 'text', name: 'height', label: '身高', placeholder: '请输入身高' },
    { type: 'text', name: 'weight', label: '体重', placeholder: '请输入体重' },
    { type: 'text', name: 'address', label: '地址', placeholder: '请输入地址' },
    { type: 'text', name: 'phone', label: '电话', placeholder: '请输入电话' },
    { type: 'text', name: 'email', label: '邮箱', placeholder: '请输入邮箱' },
    { type: 'text', name: 'job', label: '职业', placeholder: '请输入职业' },
  ]}
/>`,
      },
    },
  },
  render: () => (
    <SearchForm
      columns={3}
      labelWidth="auto"
      labelAlign="right"
      collapsible
      defaultCollapsed={false}
      fields={[
        { type: 'text', name: 'name', label: '姓名', placeholder: '请输入姓名' },
        { type: 'text', name: 'age', label: '年龄', placeholder: '请输入年龄' },
        { type: 'text', name: 'height', label: '身高', placeholder: '请输入身高' },
        { type: 'text', name: 'weight', label: '体重', placeholder: '请输入体重' },
        { type: 'text', name: 'address', label: '地址', placeholder: '请输入地址' },
        { type: 'text', name: 'phone', label: '电话', placeholder: '请输入电话' },
        { type: 'text', name: 'email', label: '邮箱', placeholder: '请输入邮箱' },
        { type: 'text', name: 'job', label: '职业', placeholder: '请输入职业' },
      ]}
    />
  ),
};

export const 注册组件与自定义渲染: Story = {
  args: { fields: [] },
  parameters: {
    docs: {
      source: {
        code: `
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
);`,
      },
    },
  },
  render: () => {
    const UserInput: React.FC<{
      value?: string;
      onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    }> = ({ value, onChange }) => (
      <input
        value={value ?? ''}
        onChange={onChange}
        style={{
          width: 220,
          height: 32,
          border: '1px solid #d9d9d9',
          borderRadius: 6,
          padding: '0 10px',
        }}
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
  parameters: {
    docs: {
      source: {
        code: `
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
      labelWidth="auto"
      labelAlign="right"
      fields={[
        { type: 'text', name: 'keyword', label: '关键词', placeholder: '请输入关键词' },
        { type: 'select', name: 'status', label: '状态', placeholder: '请选择状态', options: statusOptions },
      ]}
      onSearch={(values, meta) => console.log('查询', values, meta)}
      onReset={(values, meta) => console.log('重置', values, meta)}
    />
  </div>
);`,
      },
    },
  },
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
          labelWidth="auto"
          labelAlign="right"
          fields={[
            { type: 'text', name: 'keyword', label: '关键词', placeholder: '请输入关键词' },
            {
              type: 'select',
              name: 'status',
              label: '状态',
              placeholder: '请选择状态',
              options: statusOptions,
            },
          ]}
          onSearch={(values, meta) => console.log('查询', values, meta)}
          onReset={(values, meta) => console.log('重置', values, meta)}
        />
      </div>
    );
  },
};

export const 字段转换与空值过滤: Story = {
  args: { fields: [] },
  parameters: {
    docs: {
      source: {
        code: `
<SearchForm
  stripEmptyValues
  normalizeValues={(values) => ({
    ...values,
    keyword: String(values.keyword ?? '').trim(), // 去除首尾空格
  })}
  fields={[
    { type: 'text', name: 'keyword', label: '关键词', placeholder: '在此输入带空格的内容' },
    { type: 'text', name: 'emptyField', label: '留空字段', placeholder: '不输入内容' },
  ]}
  onSearch={(values) => {
    // values 中：
    // 1. keyword 会被 trim
    // 2. emptyField 如果为空会被移除 (stripEmptyValues=true)
    console.log('查询结果:', values);
    alert('查询结果 (请通过控制台查看详情): ' + JSON.stringify(values));
  }}
/>`,
      },
    },
  },
  render: () => (
    <SearchForm
      stripEmptyValues
      normalizeValues={(values) => ({
        ...values,
        keyword: String(values.keyword ?? '').trim(),
      })}
      fields={[
        {
          type: 'text',
          name: 'keyword',
          label: '关键词',
          placeholder: '在此输入带有空格的内容，查询时会自动去空格',
        },
        {
          type: 'text',
          name: 'emptyField',
          label: '留空字段',
          placeholder: '不输入内容，查询时该 key 会被过滤掉',
        },
      ]}
      onSearch={(values) => {
        console.log('查询结果:', values);
        alert('查询结果 (请查看控制台输出): ' + JSON.stringify(values));
      }}
    />
  ),
};

export const 加载状态: Story = {
  args: { fields: [] },
  parameters: {
    docs: {
      source: {
        code: `
const [loading, setLoading] = React.useState(false);

const handleSearch = async (values: Record<string, unknown>) => {
  setLoading(true);
  console.log('开始异步查询...', values);
  // 模拟 API 调用
  await new Promise((resolve) => setTimeout(resolve, 2000));
  setLoading(false);
  console.log('查询结束');
};

return (
  <SearchForm
    loading={loading}
    onSearch={handleSearch}
    fields={[
      { type: 'text', name: 'keyword', label: '关键词', placeholder: '点击查询体验 Loading' },
    ]}
  />
);`,
      },
    },
  },
  render: () => {
    const [loading, setLoading] = React.useState(false);

    const handleSearch = async (values: Record<string, unknown>) => {
      setLoading(true);
      console.log('开始异步查询...', values);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setLoading(false);
      console.log('查询结束');
    };

    return (
      <SearchForm
        loading={loading}
        onSearch={handleSearch}
        fields={[
          {
            type: 'text',
            name: 'keyword',
            label: '关键词',
            placeholder: '点击查询按钮体验 Loading 效果',
          },
        ]}
      />
    );
  },
};

/**
 * 演示完整的 `adaptive-rem` 预设链路如何随 `html` 的 `font-size` 缩放。
 * 这里不再只注入局部 `search-form-*` 变量，而是直接走 `sizePreset="adaptive-rem"`，
 * 避免字段宽度在 rem、输入框/按钮高度却还停留在 px fallback 的混合坐标系。
 */

const AdaptiveRemPresetStory: React.FC = () => {
  const [scale, setScale] = React.useState(10);

  React.useEffect(() => {
    const root = document.documentElement;
    const previousFontSize = root.style.fontSize;
    const previousMarker = root.getAttribute('data-cvicse-adaptive-rem-preview');

    root.style.fontSize = `${scale}px`;
    root.setAttribute('data-cvicse-adaptive-rem-preview', 'true');

    return () => {
      root.style.fontSize = previousFontSize;
      if (previousMarker === null) {
        root.removeAttribute('data-cvicse-adaptive-rem-preview');
      } else {
        root.setAttribute('data-cvicse-adaptive-rem-preview', previousMarker);
      }
    };
  }, [scale]);

  return (
    <ProConfigProvider sizePreset="adaptive-rem">
      <div>
        <div style={{ marginBottom: 16 }}>
          <label>模拟根节点 font-size (1rem = {scale}px): </label>
          <input
            type="range"
            min="8"
            max="16"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            style={{ verticalAlign: 'middle', marginLeft: 8 }}
          />
        </div>
        <div style={{ border: '1px solid #d4dce7', borderRadius: 8 }}>
          <SearchForm
            // 不传任何尺寸配置，让完整 adaptive-rem preset 驱动内部布局与控件几何
            collapsible
            fields={[
              { type: 'text', name: 'keyword', label: '任务名称', placeholder: '请输入' },
              {
                type: 'select',
                name: 'status',
                label: '状态',
                placeholder: '请选择',
                options: [{ value: '1', label: '运行中' }],
              },
              { type: 'text', name: 'owner', label: '负责人', placeholder: '请输入' },
              { type: 'date', name: 'date', label: '创建时间' },
            ]}
          />
        </div>
      </div>
    </ProConfigProvider>
  );
};

export const 表单项联动: Story = {
  name: '高级用法: 表单项联动',
  args: { fields: [] },
  parameters: {
    docs: {
      source: {
        code: `
<SearchForm
  dependencies={[
    {
      source: 'resourceType',
      target: 'vmRegion',
      hidden: { db: true }, // 当 resourceType 是 db 时隐藏
      resetOnSourceChange: true, // 当 resourceType 发生变化时重置该字段
    },
    {
      source: 'resourceType',
      target: 'dbType',
      hidden: { vm: true }, // 当 resourceType 是 vm 时隐藏
      optionsMap: {
        db: [
          { value: 'mysql', label: 'MySQL 8.0' },
          { value: 'postgres', label: 'PostgreSQL 14' },
        ],
      },
      resetOnSourceChange: true,
    },
  ]}
  fields={[
    {
      type: 'select',
      name: 'resourceType',
      label: '资源类型',
      options: [
        { value: 'vm', label: '虚拟机 (VM)' },
        { value: 'db', label: '数据库 (DB)' },
      ],
      placeholder: '请选择资源类型',
    },
    {
      type: 'select',
      name: 'vmRegion',
      label: '可用区',
      options: [
        { value: 'cn-beijing-a', label: '北京一区' },
        { value: 'cn-beijing-b', label: '北京二区' },
      ],
      placeholder: '请选择可用区',
    },
    {
      type: 'select',
      name: 'dbType',
      label: '数据库引擎',
      options: [],
      placeholder: '请选择数据库引擎',
    },
  ]}
  onSearch={(values) => console.log('查询:', values)}
/>`,
      },
    },
  },
  render: () => (
    <SearchForm
      dependencies={[
        {
          source: 'resourceType',
          target: 'vmRegion',
          hidden: { db: true },
          resetOnSourceChange: true,
        },
        {
          source: 'resourceType',
          target: 'dbType',
          hidden: { vm: true },
          optionsMap: {
            db: [
              { value: 'mysql', label: 'MySQL 8.0' },
              { value: 'postgres', label: 'PostgreSQL 14' },
            ],
          },
          resetOnSourceChange: true,
        },
      ]}
      fields={[
        {
          type: 'select',
          name: 'resourceType',
          label: '资源类型',
          options: [
            { value: 'vm', label: '虚拟机 (VM)' },
            { value: 'db', label: '数据库 (DB)' },
          ],
          placeholder: '请选择资源类型',
        },
        {
          type: 'select',
          name: 'vmRegion',
          label: '可用区',
          options: [
            { value: 'cn-beijing-a', label: '北京一区' },
            { value: 'cn-beijing-b', label: '北京二区' },
          ],
          placeholder: '请选择可用区',
        },
        {
          type: 'select',
          name: 'dbType',
          label: '数据库引擎',
          options: [],
          placeholder: '请选择数据库引擎',
        },
      ]}
      onSearch={(values) => {
        console.log('查询结果:', values);
        alert('查询结果 (请查看控制台输出): ' + JSON.stringify(values));
      }}
    />
  ),
};

export const AdaptiveRemPresetSimulation: Story = {
  name: 'REM 缩放模拟 (Preset 注入)',
  args: { fields: [] },
  render: () => <AdaptiveRemPresetStory />,
  parameters: {
    docs: {
      source: {
        code: `
<ProConfigProvider sizePreset="adaptive-rem">
  <SearchForm
    fields={[
      { type: 'text', name: 'keyword', label: '任务名称' },
      { type: 'select', name: 'status', label: '状态' },
    ]}
  />
</ProConfigProvider>`,
      },
    },
  },
};
