import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DownOutlined } from '@ant-design/icons';
import { Alert, Dropdown, Empty, Input, InputNumber, Select, Space, Tag, Typography } from 'antd';
import type { MenuProps } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProDialog } from '../src/pro-dialog';
import { ProForm, type ProFormRef } from '../src/pro-form';
import noDataIllustration from '../src/assets/illustrations/pro-table/no-data.svg';
import { ProTable, type ProTableActionRef, type ProTableColumn } from '../src/pro-table';
import { createObjectTypeDetail, createTypeDetail } from './story-type-detail';
import { ProCard, ProConfigProvider } from '../src';

type Row = {
  id: string;
  name: string;
  owner: string;
  status: 'processing' | 'pending' | 'done';
  priority: 'high' | 'medium' | 'low';
  category: string;
  budget: number;
  progress: number;
  updatedAt: string;
  description: string;
};

const allRows: Row[] = [
  {
    id: '1',
    name: '审批流程引擎改造',
    owner: '陈舟',
    status: 'processing',
    priority: 'high',
    category: '流程治理',
    budget: 180000,
    progress: 78,
    updatedAt: '2026-04-02 10:30',
    description: '统一流程节点编排规范，并补充超时提醒与驳回追踪能力。',
  },
  {
    id: '2',
    name: '指标看板升级与主题切换适配',
    owner: '李青',
    status: 'pending',
    priority: 'medium',
    category: '数据分析',
    budget: 96000,
    progress: 34,
    updatedAt: '2026-04-01 16:20',
    description: '补齐深色主题 token 映射，并联动导航与图表页容器样式。',
  },
  {
    id: '3',
    name: '资源同步任务治理',
    owner: '王宁',
    status: 'done',
    priority: 'low',
    category: '资源管理',
    budget: 42000,
    progress: 100,
    updatedAt: '2026-03-31 09:00',
    description: '完成资源元数据对齐和失败重试策略梳理。',
  },
  {
    id: '4',
    name: '主数据口径对齐',
    owner: '刘洋',
    status: 'processing',
    priority: 'high',
    category: '主数据',
    budget: 128000,
    progress: 61,
    updatedAt: '2026-04-02 08:45',
    description: '推进主数据编码统一，解决多系统字段映射偏差。',
  },
  {
    id: '5',
    name: '权限矩阵梳理',
    owner: '高洋',
    status: 'pending',
    priority: 'medium',
    category: '权限治理',
    budget: 68000,
    progress: 42,
    updatedAt: '2026-03-29 13:10',
    description: '输出菜单、按钮、数据范围三层权限映射清单。',
  },
  {
    id: '6',
    name: '页面级导航页深色模式巡检',
    owner: '周可',
    status: 'processing',
    priority: 'medium',
    category: '体验优化',
    budget: 53000,
    progress: 57,
    updatedAt: '2026-04-02 11:05',
    description: '逐页确认导航、侧栏、面包屑和操作区的深色样式一致性。',
  },
  {
    id: '7',
    name: '工单详情弹窗表单重构',
    owner: '许安',
    status: 'pending',
    priority: 'high',
    category: '表单交互',
    budget: 74000,
    progress: 21,
    updatedAt: '2026-03-30 17:45',
    description: '将旧版弹窗交互改造成结构化表单，统一按钮区与校验提示。',
  },
  {
    id: '8',
    name: '批量导入结果页优化',
    owner: '赵琳',
    status: 'done',
    priority: 'low',
    category: '导入导出',
    budget: 36000,
    progress: 100,
    updatedAt: '2026-03-28 14:30',
    description: '优化导入结果统计展示和错误项二次下载体验。',
  },
];

const statusColorMap: Record<Row['status'], string> = {
  processing: 'blue',
  pending: 'gold',
  done: 'green',
};

const statusTextMap: Record<Row['status'], string> = {
  processing: '进行中',
  pending: '待处理',
  done: '已完成',
};

const priorityColorMap: Record<Row['priority'], string> = {
  high: 'red',
  medium: 'orange',
  low: 'default',
};

const priorityTextMap: Record<Row['priority'], string> = {
  high: '高',
  medium: '中',
  low: '低',
};

const formatBudget = (budget: number) => `¥ ${budget.toLocaleString('zh-CN')}`;

const createOperationMenu = (row: Row): MenuProps['items'] => [
  { key: 'copy', label: `复制「${row.name}」` },
  { key: 'archive', label: '归档任务' },
  { key: 'history', label: '查看变更记录' },
];

const businessColumns: ProTableColumn<Row>[] = [
  {
    key: 'name',
    title: '任务名称',
    dataIndex: 'name',
    width: 260,
    fixed: 'left',
    ellipsis: { showTitle: true },
    render: (value, record) => (
      <div style={{ display: 'grid', gap: 4 }}>
        <Typography.Text strong ellipsis={{ tooltip: String(value ?? '') }}>
          {String(value ?? '')}
        </Typography.Text>
        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
          {record.category}
        </Typography.Text>
      </div>
    ),
  },
  {
    key: 'owner',
    title: '负责人',
    dataIndex: 'owner',
    align: 'center',
    width: 110,
  },
  {
    key: 'status',
    title: '状态',
    dataIndex: 'status',
    align: 'center',
    width: 110,
    render: (value) => {
      const status = value as Row['status'];
      return <Tag color={statusColorMap[status]}>{statusTextMap[status]}</Tag>;
    },
  },
  {
    key: 'priority',
    title: '优先级',
    dataIndex: 'priority',
    align: 'center',
    width: 100,
    render: (value) => {
      const priority = value as Row['priority'];
      return <Tag color={priorityColorMap[priority]}>{priorityTextMap[priority]}</Tag>;
    },
  },
  {
    key: 'budget',
    title: '预算',
    dataIndex: 'budget',
    align: 'right',
    width: 140,
    render: (value) => formatBudget(Number(value ?? 0)),
  },
  {
    key: 'progress',
    title: '进度',
    dataIndex: 'progress',
    align: 'center',
    width: 100,
    render: (value) => `${value ?? 0}%`,
  },
  {
    key: 'updatedAt',
    title: '最近更新',
    dataIndex: 'updatedAt',
    align: 'center',
    width: 170,
  },
  {
    key: 'description',
    title: '说明',
    dataIndex: 'description',
    ellipsis: { showTitle: true },
    width: 340,
  },
  {
    title: '过期时间',
    dataIndex: 'expire_range',
    hidden: true,
    search: false,
  },
  {
    key: 'actions',
    title: '操作',
    width: 180,
    fixed: 'right',
    align: 'center',
    render: (_, row) => (
      <Space size={4}>
        <ProButton type="link">查看</ProButton>
        <Dropdown menu={{ items: createOperationMenu(row) }} trigger={['click']}>
          <ProButton type="link" icon={<DownOutlined />}>
            更多
          </ProButton>
        </Dropdown>
      </Space>
    ),
  },
];

const searchEnabledColumns: ProTableColumn<Row>[] = businessColumns.map((column) => {
  if (column.key === 'name') {
    return {
      ...column,
      search: {
        type: 'text',
        placeholder: '任务名称 / 说明',
        order: 1,
        name: 'keyword',
        label: '关键词',
      },
    };
  }

  if (column.key === 'status') {
    return {
      ...column,
      search: {
        type: 'select',
        placeholder: '请选择状态',
        order: 2,
        options: [
          { value: 'processing', label: '进行中' },
          { value: 'pending', label: '待处理' },
          { value: 'done', label: '已完成' },
        ],
      },
    };
  }

  if (column.key === 'owner') {
    return {
      ...column,
      search: {
        type: 'select',
        placeholder: '请选择负责人',
        order: 3,
        options: Array.from(new Set(allRows.map((item) => item.owner))).map((owner) => ({
          value: owner,
          label: owner,
        })),
      },
    };
  }

  if (column.key === 'description') {
    return {
      ...column,
      search: {
        type: 'dateRange',
        order: 4,
        name: 'updatedAtRange',
        label: '更新时间',
      },
    };
  }

  return column;
});

const proTableColumnDetail = createObjectTypeDetail({
  name: 'ProTableColumn',
  generics: '<T>',
  fields: [
    {
      name: 'key',
      type: 'string',
      description: '列唯一标识；列显隐、列设置和固定列排序都依赖它。',
    },
    {
      name: 'title',
      type: 'ReactNode',
      optional: true,
      description: '表头内容，支持文本、图标或自定义节点。',
    },
    {
      name: 'dataIndex',
      type: 'string',
      optional: true,
      description: '默认取值字段名；未传时通常配合 render 自定义内容。',
    },
    {
      name: 'hidden',
      type: 'boolean',
      optional: true,
      description: '是否默认隐藏该列，常用于列设置或高级字段。',
    },
    {
      name: 'fixed',
      type: "'left' | 'right'",
      optional: true,
      description: '固定列位置，常见于主信息列和操作列。',
    },
    {
      name: 'align',
      type: "'left' | 'center' | 'right'",
      optional: true,
      description: '单元格内容对齐方式。',
    },
    {
      name: 'ellipsis',
      type: 'boolean | { showTitle?: boolean }',
      optional: true,
      description: '超出省略配置；可控制是否展示原生 title 提示。',
    },
    {
      name: 'width',
      type: 'number | string',
      optional: true,
      description: '列宽，建议给固定列、金额列、操作列明确设置。',
    },
    {
      name: 'render',
      type: '(value, record, index) => ReactNode',
      optional: true,
      description: '自定义单元格渲染；常用于状态标签、操作区、复合展示。',
    },
    {
      name: 'search',
      type: 'boolean | ProTableColumnSearchConfig',
      optional: true,
      description: '列级搜索声明；开启后可自动生成内置搜索栏字段。',
    },
    {
      name: 'children',
      type: 'ProTableColumn<T>[]',
      optional: true,
      description: '分组表头子列配置。',
    },
  ],
  notes: [
    '类型本身继承了 antd Table.ColumnType 的大部分原生能力，像 sorter、filters、onCell 等仍可继续使用。',
    '推荐把“这列如何查询”直接写在 search 上，把“搜索栏如何排版”交给表级 searchForm。',
  ],
  example: [
    'const columns: ProTableColumn<Row>[] = [',
    "  { key: 'name', title: '任务名称', dataIndex: 'name', fixed: 'left', search: true },",
    "  { key: 'status', title: '状态', dataIndex: 'status', align: 'center' },",
    '];',
  ],
});

const proTablePaginationDetail = createTypeDetail({
  openingLines: ['type TablePaginationConfig = {'],
  fields: [
    {
      name: 'current',
      type: 'number',
      optional: true,
      description: '当前页码；受控分页时由业务维护。',
    },
    { name: 'pageSize', type: 'number', optional: true, description: '每页条数。' },
    {
      name: 'total',
      type: 'number',
      optional: true,
      description: '数据总量；request 模式通常由接口返回。',
    },
    {
      name: 'showSizeChanger',
      type: 'boolean',
      optional: true,
      description: '是否展示每页条数切换器。',
    },
    { name: 'showQuickJumper', type: 'boolean', optional: true, description: '是否支持快速跳页。' },
    {
      name: 'showLessItems',
      type: 'boolean',
      optional: true,
      description: '分页项过多时是否使用紧凑模式。',
    },
    { name: 'pageSizeOptions', type: 'number[]', optional: true, description: '每页条数候选项。' },
  ],
  closingLine: '};',
  notes: [
    '这里兼容 antd Pagination 的原生配置，不止以上这些字段；常见高级能力可以继续直接透传。',
    '本地 dataSource 模式会基于 current/pageSize 自动切片；request 模式则会把它们传给远程请求。',
  ],
});

const proTableSearchFormDetail = createObjectTypeDetail({
  name: 'ProTableSearchFormConfig',
  fields: [
    {
      name: 'fields',
      type: 'SearchFormField[]',
      optional: true,
      description: '显式补充或覆盖搜索字段；会和列级 search 生成的字段合并。',
    },
    { name: 'columns', type: 'number', optional: true, description: '每行展示的搜索项列数。' },
    { name: 'collapsible', type: 'boolean', optional: true, description: '是否支持折叠/展开。' },
    {
      name: 'collapseRenderCount',
      type: 'number',
      optional: true,
      description: '折叠时默认展示的字段数量。',
    },
    {
      name: 'labelWidth',
      type: "number | 'auto'",
      optional: true,
      description: '搜索表单标签宽度；复杂列表页建议显式设置。',
    },
    {
      name: 'initialValues',
      type: 'Record<string, unknown>',
      optional: true,
      description: '初始搜索值。',
    },
    {
      name: 'onSearch',
      type: '(values, meta) => void',
      optional: true,
      description: '点击查询后的回调；常用于埋点或同步外部状态。',
    },
    {
      name: 'onReset',
      type: '(values, meta) => void',
      optional: true,
      description: '点击重置后的回调。',
    },
  ],
  notes: ['表级 searchForm 更适合管布局、折叠和默认值；字段来源建议优先写在列级 search 上。'],
});

const proTableSearchSeparatorDetail = createTypeDetail({
  openingLines: [
    "type ProTableSearchSeparator = 'default' | 'divider' | 'split' | {",
    "  mode?: 'default' | 'divider' | 'split';",
    '  gap?: number | string;',
    '  color?: string;',
    '  splitBackground?: string;',
    '  splitBorderColor?: string;',
    '  splitBorderRadius?: number | string;',
    '  splitPadding?: number | string;',
    '};',
  ],
  notes: [
    '`default`：搜索区和表格区保持一体化布局。',
    '`divider`：在搜索区底部增加分割线，保持单卡布局。',
    '`split`：搜索区与表格区拆成两张卡片，适合复杂列表页。',
  ],
});

const proTableVariantDetail = createTypeDetail({
  openingLines: ["type ProTableVariant = 'default' | 'embedded';"],
  notes: [
    '`default`：保持独立列表容器，自带背景、圆角与内边距。',
    '`embedded`：收起外层容器的背景、圆角与内边距，适合嵌入表单项、卡片内容区等已有容器。',
  ],
});

const proTableRequestDetail = createTypeDetail({
  openingLines: ['type ProTableRequest<T> = ('],
  bodyLines: [
    'params: { current: number; pageSize: number } & Record<string, unknown>,',
    ') => Promise<{',
    '  data: T[];',
    '  total?: number;',
    '  success?: boolean;',
    '}>;',
  ],
  notes: [
    'params 会自动合并分页参数、外部 params，以及搜索栏提交值。',
    'success 不传时默认按请求成功处理；total 用于分页总数展示。',
  ],
  example: [
    'request={async ({ current, pageSize, status }) => ({',
    '  data: await fetchRows({ current, pageSize, status }),',
    '  total: 128,',
    '  success: true,',
    '})}',
  ],
});

const proTableDataLifecycleDetail = createObjectTypeDetail({
  name: 'ProTableDataLifecycle',
  fields: [
    {
      name: 'transform',
      type: '(data, context) => T[] | Promise<T[]>',
      optional: true,
      description:
        '数据转换钩子。会在 request 与本地 dataSource 两种模式下统一执行，支持异步转换。',
    },
    {
      name: 'onDataLoaded',
      type: '(payload) => void',
      optional: true,
      description:
        '数据加载完成回调。payload 同时包含 rawData、data 和 context（source/reason/pagination/params）。',
    },
    {
      name: 'onDataError',
      type: '(error, context) => void',
      optional: true,
      description:
        '数据生命周期错误回调。可识别 phase（request/transform/onDataLoaded）并做差异化上报。',
    },
  ],
  notes: [
    '这是 ProTable 唯一的数据生命周期入口，替代分散的“数据后处理 + 加载完成”回调。',
    'reason 可区分 mount、pagination-change、search-submit、refresh、reload、reset 等触发来源。',
  ],
  example: [
    '<ProTable<Row>',
    '  dataLifecycle={{',
    '    transform: async (rows) => enrichRows(rows),',
    '    onDataLoaded: ({ data, context }) => console.log(data.length, context.reason),',
    '    onDataError: (error, context) => report(error, context.phase),',
    '  }}',
    '/>',
  ],
});

const proTableBatchActionDetail = createObjectTypeDetail({
  name: 'ProTableBatchAction',
  fields: [
    { name: 'key', type: 'string', description: '批量按钮唯一标识。' },
    { name: 'label', type: 'ReactNode', description: '按钮文案或自定义节点。' },
    {
      name: 'type',
      type: "'primary' | 'dashed' | 'link' | 'text' | 'default'",
      optional: true,
      description: '按钮类型。',
    },
    { name: 'danger', type: 'boolean', optional: true, description: '是否使用危险态样式。' },
    { name: 'loading', type: 'boolean', optional: true, description: '按钮 loading 状态。' },
    {
      name: 'disabled',
      type: 'boolean | ((context: ProTableBatchActionContext) => boolean)',
      optional: true,
      description: '是否禁用；支持根据当前勾选上下文动态判断。',
    },
    {
      name: 'onClick',
      type: '(context: ProTableBatchActionContext) => void',
      description: '点击回调，可拿到 selectedRowKeys、selectedPayloads 等上下文。',
    },
  ],
});

const proTableColumnPersistenceDetail = createObjectTypeDetail({
  name: 'ProTableColumnPersistenceConfig',
  fields: [
    {
      name: 'key',
      type: 'string',
      optional: true,
      description: '自定义列偏好持久化 key；不传时回退到 columnPersistenceKey。',
    },
    {
      name: 'storage',
      type: '{ getItem?: (key) => string | null; setItem?: (key, value) => void }',
      optional: true,
      description: '自定义 storage adapter，适合接入业务壳子的统一偏好存储或租户隔离存储。',
    },
  ],
  notes: [
    '默认仍使用内置安全 localStorage 适配，因此原有 `columnPersistenceKey` 用法不需要迁移。',
    '如果业务已有统一存储封装，优先通过 `columnPersistence.storage` 接入，不要在页面里散写 `window.localStorage`。',
  ],
  example: [
    '<ProTable',
    '  columnPersistenceKey="task-list-columns"',
    '  columnPersistence={{ storage: tablePreferenceStorage }}',
    '/>',
  ],
});

const selectionPayloadKeysDetail = createTypeDetail({
  openingLines: ['type SelectionPayloadKeys<T> = Array<keyof T>;'],
  notes: [
    '默认跨页只稳定维护 selectedRowKeys；传入该配置后，组件会额外缓存这些字段到 selectedPayloads。',
    'selectedPayloads 每一项都会自动带上 selectedRowKey，适合做批量确认摘要、已选标签展示等轻量场景。',
    '如果只是提交后端批量接口，通常只用 selectedRowKeys 就够了。',
  ],
  example: [
    "selectionPayloadKeys={['name', 'status']}",
    '',
    '// 回调上下文',
    '{',
    "  selectedRowKeys: ['1', '2'],",
    '  selectedPayloads: [',
    "    { selectedRowKey: '1', name: '审批流程引擎改造', status: 'processing' },",
    '  ],',
    '}',
  ],
});

const tableAlertRenderDetail = createTypeDetail({
  openingLines: [
    'type TableAlertRender<T> = false | ((context: ProTableAlertRenderContext<T>) => ReactNode);',
  ],
  notes: [
    '用于兼容 @ant-design/pro-table 的 tableAlertRender，主要渲染“已选提示区”左侧内容。',
    '不传时使用组件默认提示文案；传 false 时隐藏左侧提示内容。',
    'context 里包含 selectedRowKeys、selectedRows、selectedPayloads、onCleanSelected、refresh。',
  ],
});

const tableAlertOptionRenderDetail = createTypeDetail({
  openingLines: [
    'type TableAlertOptionRender<T> = false | ((context: ProTableAlertRenderContext<T>) => ReactNode);',
  ],
  notes: [
    '用于兼容 @ant-design/pro-table 的 tableAlertOptionRender，主要渲染“已选提示区”右侧操作区。',
    '不传时使用默认“清空选择”操作；传 false 时隐藏右侧操作。',
    '推荐在无痛迁移场景优先使用这两个兼容 props，后续再按需收敛到 batchActions。',
  ],
});

const meta = {
  title: '数据展示/ProTable-表格',
  component: ProTable<Row>,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          '推荐把列表页查询写成“列上声明 search，表上通过 searchForm 控布局”。`request` 会自动收到 `{ current, pageSize, ...params, ...searchValues }`，并返回 `{ data, total, success }`。数据后处理与加载事件统一走 `dataLifecycle`。列偏好持久化默认走安全 localStorage，也可以通过 `columnPersistence.storage` 接入业务统一存储层。需要嵌入表单或卡片内容区时，可传 `variant="embedded"` 去掉外层容器壳。',
      },
    },
  },
  argTypes: {
    columns: {
      control: 'object',
      description: '表格列配置；既负责表格展示，也可通过列级 `search` 就近声明查询字段。',
      table: {
        type: {
          summary: 'ProTableColumn<T>[]',
          detail: proTableColumnDetail,
        },
      },
    },
    pagination: {
      control: 'object',
      description:
        '分页配置，兼容 antd 原生 Pagination 参数，同时支持本地分页与 request 远程分页。',
      table: {
        type: {
          summary: 'false | TablePaginationConfig',
          detail: proTablePaginationDetail,
        },
      },
    },
    variant: {
      control: 'radio',
      options: ['default', 'embedded'],
      description: '表格容器形态：default 保持独立容器，embedded 适合嵌入已有内容区。',
      table: {
        type: {
          summary: 'ProTableVariant',
          detail: proTableVariantDetail,
        },
      },
    },
    options: {
      control: 'object',
      description: '内置工具栏能力，支持刷新、列设置、密度与全屏。',
    },
    searchForm: {
      control: 'object',
      description: '内置 SearchForm 配置，适合列表页查询场景。',
      table: {
        type: {
          summary: 'false | ProTableSearchFormConfig',
          detail: proTableSearchFormDetail,
        },
      },
    },
    searchSeparator: {
      control: 'object',
      description:
        '搜索区与表格区分隔模式：`default`（一体化）、`divider`（分割线）、`split`（双卡布局）。',
      table: {
        type: {
          summary: 'ProTableSearchSeparatorMode | ProTableSearchDividerConfig',
          detail: proTableSearchSeparatorDetail,
        },
      },
    },
    columnPersistenceKey: {
      control: 'text',
      description: '列偏好持久化 key；默认与内置 localStorage adapter 配合使用。',
    },
    columnPersistence: {
      control: 'object',
      description: '列偏好持久化适配配置，可接管 storage 并覆盖 persistence key。',
      table: {
        type: {
          summary: 'ProTableColumnPersistenceConfig',
          detail: proTableColumnPersistenceDetail,
        },
      },
    },
    request: {
      control: false,
      description:
        '远程请求函数。会自动收到 `{ current, pageSize, ...params, ...searchValues }`，返回 `{ data, total, success }`。',
      table: {
        type: {
          summary: 'ProTableRequest<T>',
          detail: proTableRequestDetail,
        },
      },
    },
    dataLifecycle: {
      control: false,
      description:
        '统一数据生命周期入口：支持 `transform`、`onDataLoaded`、`onDataError`，覆盖 request 与本地 dataSource 两种模式。',
      table: {
        type: {
          summary: 'ProTableDataLifecycle<T>',
          detail: proTableDataLifecycleDetail,
        },
      },
    },
    batchActions: {
      control: 'object',
      description: '勾选行后出现在工具栏的批量操作按钮配置。',
      table: {
        type: {
          summary: 'ProTableBatchAction[]',
          detail: proTableBatchActionDetail,
        },
      },
    },
    selectionPayloadKeys: {
      control: 'object',
      description: '跨页勾选时除 selectedRowKeys 外需要带入批量上下文的字段列表。',
      table: {
        type: {
          summary: '(keyof T)[]',
          detail: selectionPayloadKeysDetail,
        },
      },
    },
    showSelectionAlert: {
      control: 'boolean',
      description: '是否显示已选提示栏。',
    },
    tableAlertRender: {
      control: false,
      description: '兼容 @ant-design/pro-table 的已选提示区左侧渲染函数；传 false 可隐藏左侧内容。',
      table: {
        type: {
          summary: 'false | (context) => ReactNode',
          detail: tableAlertRenderDetail,
        },
      },
    },
    tableAlertOptionRender: {
      control: false,
      description:
        '兼容 @ant-design/pro-table 的已选提示区右侧操作渲染函数；传 false 可隐藏右侧内容。',
      table: {
        type: {
          summary: 'false | (context) => ReactNode',
          detail: tableAlertOptionRenderDetail,
        },
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProTable<Row>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础业务列表: Story = {
  args: {
    columns: businessColumns,
    dataSource: allRows,
    rowKey: 'id',
    headerExtra: <strong>任务列表</strong>,
    toolbar: (
      <Space>
        <ProButton dashed>批量导出</ProButton>
        <ProButton type="primary">新建任务</ProButton>
      </Space>
    ),
    options: { reload: true, setting: true, density: true, fullScreen: true },
    pagination: { current: 1, pageSize: 4, total: allRows.length, showSizeChanger: true },
    scroll: { x: 1480 },
  },
};

const columnPersistenceAdapterCode = `
const tablePreferenceStorage = {
  getItem: (key: string) => preferenceCenter.get(key) ?? null,
  setItem: (key: string, value: string) => preferenceCenter.set(key, value),
};

<ProTable<Row>
  rowKey="id"
  columns={columns}
  dataSource={rows}
  showColumnSetting
  columnPersistenceKey="task-list-columns"
  columnPersistence={{ storage: tablePreferenceStorage }}
/>;
`.trim();

const persistenceDemoColumns: ProTableColumn<Row>[] = businessColumns
  .filter(
    (column) =>
      column.key !== undefined && ['name', 'owner', 'status', 'budget'].includes(column.key),
  )
  .map((column) => ({
    ...column,
    fixed: undefined,
  }));

const ColumnPersistenceAdapterDemo = () => {
  const storageRef = React.useRef(new Map<string, string>());
  const [persistedValue, setPersistedValue] = React.useState('尚未写入');
  const tablePreferenceStorage = React.useMemo(
    () => ({
      getItem: (key: string) => storageRef.current.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storageRef.current.set(key, value);
        setPersistedValue(value);
      },
    }),
    [],
  );
  const columnPersistence = React.useMemo(
    () => ({ storage: tablePreferenceStorage }),
    [tablePreferenceStorage],
  );

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Alert
        type="info"
        showIcon
        message="列偏好持久化适配"
        description="业务如果已经有统一用户偏好中心、命名空间隔离 storage 或更严格的安全封装，直接通过 columnPersistence.storage 接管即可，页面层不必再手写 window.localStorage。"
      />

      <ProTable<Row>
        rowKey="id"
        columns={persistenceDemoColumns}
        dataSource={allRows.slice(0, 4)}
        headerExtra={<strong>任务列偏好</strong>}
        options={{ reload: true, setting: true, density: true }}
        pagination={false}
        columnPersistenceKey="storybook-task-columns"
        columnPersistence={columnPersistence}
      />

      <div
        style={{
          padding: 12,
          borderRadius: 8,
          border: '1px solid #e7ebf0',
          background: '#f7f9fb',
          display: 'grid',
          gap: 8,
        }}
      >
        <strong>当前 storage adapter 中的值</strong>
        <code>{persistedValue}</code>
      </div>
    </div>
  );
};

export const 列持久化适配: Story = {
  args: {
    columns: businessColumns,
  },
  render: () => <ColumnPersistenceAdapterDemo />,
  parameters: {
    docs: {
      description: {
        story:
          '这条故事演示的是“只接管 storage，继续沿用 columnPersistenceKey”的主推方式。业务如果需要额外命名空间，也可以同时传入 `columnPersistence.key`。',
      },
      source: {
        code: columnPersistenceAdapterCode,
      },
    },
  },
};

const multiSorterCode = `
<ProTable<Row>
  rowKey="id"
  columns={[
    { key: 'name', title: '任务名称', dataIndex: 'name', sorter: { compare: (a, b) => a.name.localeCompare(b.name), multiple: 3 } },
    { key: 'status', title: '状态', dataIndex: 'status', sorter: { compare: (a, b) => statusOrder[a.status] - statusOrder[b.status], multiple: 2 } },
    { key: 'budget', title: '预算', dataIndex: 'budget', align: 'right', sorter: { compare: (a, b) => a.budget - b.budget, multiple: 1 } },
  ]}
  dataSource={allRows}
  pagination={{ current: 1, pageSize: 5, total: allRows.length }}
/>;
`.trim();

const nestedTableCode = `
<ProTable<ProjectRow>
  rowKey="id"
  columns={projectColumns}
  dataSource={projectRows}
  expandable={{
    expandedRowRender: (record) => (
      <ProTable<ProjectTaskRow>
        rowKey="id"
        columns={taskColumns}
        dataSource={record.tasks}
        pagination={false}
        options={false}
      />
    ),
  }}
/>;
`.trim();

const emptyStateCode = `
import noDataIllustration from '../src/assets/illustrations/pro-table/no-data.svg';

<ProTable<Row>
  rowKey="id"
  columns={businessColumns}
  dataSource={[]}
  pagination={false}
  locale={{
    emptyText: (
      <Empty
        description="当前暂无任务数据"
        image={<img src={noDataIllustration} alt="" style={{ width: 140 }} />}
      >
        <ProButton type="primary">新建任务</ProButton>
      </Empty>
    ),
  }}
/>;
`.trim();

const MultiSorterDemo = () => (
  <div style={{ display: 'grid', gap: 12 }}>
    <Alert
      type="info"
      showIcon
      message="多列排序"
      description="通过 sorter.multiple 声明排序优先级。这个示例中：任务名称优先级最高，其次是状态，最后是预算。"
    />

    <ProTable<Row>
      rowKey="id"
      columns={[
        {
          key: 'name',
          title: '任务名称',
          dataIndex: 'name',
          width: 260,
          sorter: {
            compare: (left, right) => left.name.localeCompare(right.name, 'zh-CN'),
            multiple: 3,
          },
          render: (value, record) => (
            <div style={{ display: 'grid', gap: 4 }}>
              <Typography.Text strong>{String(value ?? '')}</Typography.Text>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                {record.category}
              </Typography.Text>
            </div>
          ),
        },
        {
          key: 'status',
          title: '状态',
          dataIndex: 'status',
          align: 'center',
          width: 120,
          sorter: {
            compare: (left, right) => statusSortOrder[left.status] - statusSortOrder[right.status],
            multiple: 2,
          },
          render: (value) => {
            const status = value as Row['status'];
            return <Tag color={statusColorMap[status]}>{statusTextMap[status]}</Tag>;
          },
        },
        {
          key: 'budget',
          title: '预算',
          dataIndex: 'budget',
          align: 'right',
          width: 140,
          sorter: {
            compare: (left, right) => left.budget - right.budget,
            multiple: 1,
          },
          render: (value) => formatBudget(Number(value ?? 0)),
        },
        {
          key: 'updatedAt',
          title: '最近更新',
          dataIndex: 'updatedAt',
          width: 170,
          align: 'center',
          defaultSortOrder: 'descend',
          sorter: {
            compare: (left, right) =>
              new Date(left.updatedAt).getTime() - new Date(right.updatedAt).getTime(),
          },
        },
      ]}
      dataSource={allRows}
      headerExtra={<strong>多列排序</strong>}
      options={{ reload: true, setting: true, density: true }}
      pagination={{ current: 1, pageSize: 5, total: allRows.length, showSizeChanger: true }}
    />
  </div>
);

export const 多列排序: Story = {
  args: {
    columns: businessColumns,
  },
  render: () => <MultiSorterDemo />,
  parameters: {
    docs: {
      source: {
        code: multiSorterCode,
      },
    },
  },
};

const NestedTableDemo = () => (
  <div style={{ display: 'grid', gap: 12 }}>
    <Alert
      type="info"
      showIcon
      message="嵌套表格"
      description="主表展示项目概览，展开行后渲染子任务表。适合订单-明细、项目-子任务等父子数据结构。"
    />

    <ProTable<ProjectRow>
      rowKey="id"
      columns={projectColumns}
      dataSource={projectRows}
      headerExtra={<strong>项目与子任务</strong>}
      options={{ reload: true, setting: true, density: true }}
      pagination={false}
      expandable={{
        expandedRowRender: (record) => (
          <div style={{ padding: '8px 16px 8px 32px' }}>
            <ProTable<ProjectTaskRow>
              rowKey="id"
              columns={taskColumns}
              dataSource={record.tasks}
              options={false}
              pagination={false}
              showHeader
            />
          </div>
        ),
      }}
    />
  </div>
);

export const 嵌套表格: Story = {
  args: {
    columns: businessColumns,
  },
  render: () => <NestedTableDemo />,
  parameters: {
    docs: {
      source: {
        code: nestedTableCode,
      },
    },
  },
};

const EmptyStateDemo = () => {
  const [showBusinessEmpty, setShowBusinessEmpty] = React.useState(false);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Alert
        type="info"
        showIcon
        message="暂无数据"
        description="列表页建议区分默认空态和业务引导空态。业务空态更适合补文案、按钮和下一步动作。"
      />

      <Space>
        <ProButton
          type={showBusinessEmpty ? 'default' : 'primary'}
          onClick={() => setShowBusinessEmpty(false)}
        >
          默认空态
        </ProButton>
        <ProButton
          type={showBusinessEmpty ? 'primary' : 'default'}
          onClick={() => setShowBusinessEmpty(true)}
        >
          业务空态
        </ProButton>
      </Space>

      <ProTable<Row>
        rowKey="id"
        columns={businessColumns}
        dataSource={[]}
        headerExtra={<strong>{showBusinessEmpty ? '业务空态' : '默认空态'}</strong>}
        options={{ reload: true, setting: true, density: true }}
        pagination={false}
        locale={
          showBusinessEmpty
            ? {
                emptyText: (
                  <Empty
                    image={<img src={noDataIllustration} alt="" style={{ width: 140 }} />}
                    description="当前暂无任务数据，可以先创建一条任务模板。"
                  >
                    <ProButton type="primary">新建任务</ProButton>
                  </Empty>
                ),
              }
            : undefined
        }
      />
    </div>
  );
};

export const 暂无数据: Story = {
  args: {
    columns: businessColumns,
  },
  render: () => <EmptyStateDemo />,
  parameters: {
    docs: {
      source: {
        code: emptyStateCode,
      },
    },
  },
};

const searchLinkedCode = `
const [submittedValues, setSubmittedValues] = React.useState({ status: 'processing' });
const [page, setPage] = React.useState(1);
const [pageSize, setPageSize] = React.useState(4);

const filteredRows = allRows.filter((row) => {
  const keyword = String(submittedValues.keyword ?? '').trim().toLowerCase();
  const matchKeyword =
    !keyword ||
    row.name.toLowerCase().includes(keyword) ||
    row.description.toLowerCase().includes(keyword);
  const matchStatus = !submittedValues.status || row.status === submittedValues.status;
  const matchOwner = !submittedValues.owner || row.owner === submittedValues.owner;
  return matchKeyword && matchStatus && matchOwner;
});

<ProTable<Row>
  rowKey="id"
  columns={searchEnabledColumns}
  dataSource={filteredRows}
  searchForm={{
    columns: 4,
    labelWidth: 'auto',
    collapsible: true,
    collapseRenderCount: 3,
    initialValues: { status: 'processing' },
    onSearch: (values) => {
      setSubmittedValues(values);
      setPage(1);
    },
    onReset: (values) => {
      setSubmittedValues(values);
      setPage(1);
    },
  }}
  pagination={{ current: page, pageSize, total: filteredRows.length, showSizeChanger: true }}
  onPageChange={(nextPage, nextPageSize) => {
    setPage(nextPage);
    setPageSize(nextPageSize);
  }}
/>;
`.trim();

const searchSeparatorCode = `
const separatorModes = [
  { key: 'default', title: 'default（一体化）', searchSeparator: 'default' },
  { key: 'divider', title: 'divider（分割线）', searchSeparator: { mode: 'divider', gap: 12 } },
  {
    key: 'split',
    title: 'split（双卡布局）',
    searchSeparator: { mode: 'split', gap: 16, splitPadding: 20 },
  },
];

return (
  <div style={{ display: 'grid', gap: 24 }}>
    {separatorModes.map((item) => (
      <ProCard>
        <ProTable<Row>
          key={item.key}
          rowKey="id"
          columns={separatorDemoColumns}
          dataSource={allRows}
          headerExtra={<strong>{item.title}</strong>}
          searchSeparator={item.searchSeparator}
          searchForm={{
            columns: 4,
            labelWidth: 'auto',
            collapsible: true,
            collapseRenderCount: 3,
          }}
          toolbar={
            <Space>
              <ProButton type="primary" size="small">
                新建任务
              </ProButton>
              <ProButton size="small">批量导出</ProButton>
            </Space>
          }
          options={{ reload: true, setting: true }}
          pagination={{ current: 1, pageSize: 2, total: allRows.length, showSizeChanger: true }}
        />
      </ProCard>
    ))}
  </div>
);
`.trim();

const requestContractCode = `
const actionRef = React.useRef<ProTableActionRef>();
const [externalScope, setExternalScope] = React.useState<'all' | 'mine'>('all');

<ProTable<Row>
  actionRef={actionRef}
  rowKey="id"
  columns={businessColumns}
  params={{ scope: externalScope }}
  request={async ({ current, pageSize, scope }) => {
    const scopedRows =
      scope === 'mine'
        ? allRows.filter((row) => ['陈舟', '刘洋'].includes(row.owner))
        : allRows;
    const start = (current - 1) * pageSize;

    return {
      data: scopedRows.slice(start, start + pageSize),
      total: scopedRows.length,
      success: true,
    };
  }}
  options={{ reload: true, setting: true, density: true, fullScreen: true }}
  pagination={{
    current: 1,
    pageSize: 4,
    total: allRows.length,
    showSizeChanger: true,
    showQuickJumper: true,
  }}
/>;
`.trim();

const dataLifecycleCode = `
const [loadedInfo, setLoadedInfo] = React.useState('尚未加载');
const [errorInfo, setErrorInfo] = React.useState('');

<ProTable<Row>
  rowKey="id"
  columns={businessColumns}
  request={async ({ current, pageSize }) => {
    const start = (current - 1) * pageSize;
    return {
      data: allRows.slice(start, start + pageSize),
      total: allRows.length,
      success: true,
    };
  }}
  dataLifecycle={{
    transform: async (rows) =>
      rows.map((row) => ({ ...row, name: String(row.name) + '（生命周期转换）' })),
    onDataLoaded: ({ data, context }) =>
      setLoadedInfo(
        'source=' + context.source + '; reason=' + context.reason + '; count=' + data.length,
      ),
    onDataError: (error, context) =>
      setErrorInfo(context.phase + ': ' + String((error as Error).message ?? error)),
  }}
  pagination={{ current: 1, pageSize: 4, total: allRows.length, showSizeChanger: true }}
/>;
`.trim();

const searchRequestCode = `
const actionRef = React.useRef<ProTableActionRef>();
const [submittedValues, setSubmittedValues] = React.useState({ status: 'processing' });

<ProTable<Row>
  actionRef={actionRef}
  rowKey="id"
  columns={searchEnabledColumns}
  searchForm={{
    columns: 4,
    labelWidth: 'auto',
    collapsible: true,
    collapseRenderCount: 4,
    initialValues: { status: 'processing' },
    onSearch: setSubmittedValues,
    onReset: setSubmittedValues,
  }}
  request={async ({ current, pageSize, keyword, status, owner }) => {
    const keywordValue = String(keyword ?? '').trim().toLowerCase();
    const filteredRows = allRows.filter((row) => {
      const matchKeyword =
        !keywordValue ||
        row.name.toLowerCase().includes(keywordValue) ||
        row.description.toLowerCase().includes(keywordValue);
      const matchStatus = !status || row.status === status;
      const matchOwner = !owner || row.owner === owner;
      return matchKeyword && matchStatus && matchOwner;
    });

    const start = (current - 1) * pageSize;
    return {
      data: filteredRows.slice(start, start + pageSize),
      total: filteredRows.length,
      success: true,
    };
  }}
  pagination={{ current: 1, pageSize: 4, total: allRows.length, showSizeChanger: true }}
/>;
`.trim();

const selectionMemoryCode = `
const [selectedRowKeys, setSelectedRowKeys] = React.useState<React.Key[]>(['1']);

<ProTable<Row>
  rowKey="id"
  columns={businessColumns}
  dataSource={allRows}
  rowSelection={{
    selectedRowKeys,
    preserveSelectedRowKeys: true,
    onChange: setSelectedRowKeys,
  }}
  selectionPayloadKeys={['name', 'status']}
  batchActions={[
    {
      key: 'sync',
      label: '批量同步',
      onClick: ({ selectedRowKeys, selectedPayloads }) => {
        console.log(selectedRowKeys, selectedPayloads);
      },
    },
  ]}
/>;
`.trim();

const tableAlertCompatibilityCode = `
const [selectedRowKeys, setSelectedRowKeys] = React.useState<React.Key[]>(['1', '2']);

<ProTable<Row>
  rowKey="id"
  columns={businessColumns}
  dataSource={allRows}
  rowSelection={{
    selectedRowKeys,
    preserveSelectedRowKeys: true,
    onChange: setSelectedRowKeys,
  }}
  tableAlertRender={({ selectedRowKeys, selectedRows }) => (
    <span>已选任务 {selectedRowKeys.length} 项（匹配记录 {selectedRows.length}）</span>
  )}
  tableAlertOptionRender={({ onCleanSelected }) => (
    <Space size={8}>
      <ProButton type="link" onClick={onCleanSelected}>
        清空选择
      </ProButton>
    </Space>
  )}
/>;
`.trim();

const editableRowsCode = `
const [rows, setRows] = React.useState(allRows.slice(0, 4));
const [editingRowId, setEditingRowId] = React.useState<string | null>('2');

<ProTable<Row>
  rowKey="id"
  columns={[
    {
      key: 'name',
      title: '任务名称',
      dataIndex: 'name',
      render: (value, row) =>
        editingRowId === row.id ? (
          <Input
            value={String(value ?? '')}
            onChange={(event) => {
              setRows((currentRows) =>
                currentRows.map((item) =>
                  item.id === row.id ? { ...item, name: event.target.value } : item,
                ),
              );
            }}
          />
        ) : (
          <Typography.Text strong>{String(value ?? '')}</Typography.Text>
        ),
    },
  ]}
  dataSource={rows}
/>;
`.trim();

const dialogEditingCode = `
const [dialogOpen, setDialogOpen] = React.useState(false);
const [activeRow, setActiveRow] = React.useState<Row | null>(null);
const formRef = React.useRef<ProFormRef>(null);

<>
  <ProTable<Row>
    rowKey="id"
    columns={[
      ...businessColumns,
      {
        key: 'actions',
        title: '操作',
        render: (_, row) => (
          <ProButton type="link" onClick={() => {
            setActiveRow(row);
            setDialogOpen(true);
          }}>
            编辑
          </ProButton>
        ),
      },
    ]}
    dataSource={rows}
  />

  <ProDialog
    open={dialogOpen}
    title={activeRow ? \`编辑任务：\${activeRow.name}\` : '编辑任务'}
    onClose={() => setDialogOpen(false)}
    onSubmit={async () => {
      const values = await formRef.current?.validate();
      // 提交后写回表格数据
      setDialogOpen(false);
    }}
  >
    <ProForm ref={formRef} showFootButton={false} fields={[...]} />
  </ProDialog>
</>;
`.trim();

type ProjectTaskRow = {
  id: string;
  name: string;
  owner: string;
  status: Row['status'];
  budget: number;
};

type ProjectRow = {
  id: string;
  name: string;
  manager: string;
  stage: 'planning' | 'delivery' | 'closed';
  tasks: ProjectTaskRow[];
};

const projectRows: ProjectRow[] = [
  {
    id: 'project-1',
    name: '流程资产治理平台',
    manager: '陈舟',
    stage: 'delivery',
    tasks: [
      {
        id: 'task-1',
        name: '节点编排规范梳理',
        owner: '陈舟',
        status: 'processing',
        budget: 24000,
      },
      { id: 'task-2', name: '超时提醒联调', owner: '李青', status: 'pending', budget: 18000 },
    ],
  },
  {
    id: 'project-2',
    name: '导航与主题系统升级',
    manager: '周可',
    stage: 'planning',
    tasks: [
      { id: 'task-3', name: '深色 token 映射', owner: '周可', status: 'processing', budget: 16000 },
      { id: 'task-4', name: '语言面板布局修复', owner: '王宁', status: 'done', budget: 9000 },
      { id: 'task-5', name: 'Storybook 示例补齐', owner: '许安', status: 'pending', budget: 12000 },
    ],
  },
];

const projectStageTextMap: Record<ProjectRow['stage'], string> = {
  planning: '规划中',
  delivery: '交付中',
  closed: '已收口',
};

const projectStageColorMap: Record<ProjectRow['stage'], string> = {
  planning: 'gold',
  delivery: 'blue',
  closed: 'default',
};

const projectColumns: ProTableColumn<ProjectRow>[] = [
  {
    key: 'name',
    title: '项目名称',
    dataIndex: 'name',
    width: 260,
    render: (value, record) => (
      <div style={{ display: 'grid', gap: 4 }}>
        <Typography.Text strong>{String(value ?? '')}</Typography.Text>
        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
          负责人：{record.manager}
        </Typography.Text>
      </div>
    ),
  },
  {
    key: 'stage',
    title: '阶段',
    dataIndex: 'stage',
    width: 120,
    align: 'center',
    render: (value) => {
      const stage = value as ProjectRow['stage'];
      return <Tag color={projectStageColorMap[stage]}>{projectStageTextMap[stage]}</Tag>;
    },
  },
  {
    key: 'taskCount',
    title: '子任务数',
    width: 120,
    align: 'center',
    render: (_, record) => record.tasks.length,
  },
];

const taskColumns: ProTableColumn<ProjectTaskRow>[] = [
  { key: 'name', title: '子任务', dataIndex: 'name' },
  { key: 'owner', title: '负责人', dataIndex: 'owner', align: 'center', width: 120 },
  {
    key: 'status',
    title: '状态',
    dataIndex: 'status',
    align: 'center',
    width: 120,
    render: (value) => {
      const status = value as Row['status'];
      return <Tag color={statusColorMap[status]}>{statusTextMap[status]}</Tag>;
    },
  },
  {
    key: 'budget',
    title: '预算',
    dataIndex: 'budget',
    align: 'right',
    width: 140,
    render: (value) => formatBudget(Number(value ?? 0)),
  },
];

const statusSortOrder: Record<Row['status'], number> = {
  processing: 3,
  pending: 2,
  done: 1,
};

const separatorDemoColumns: ProTableColumn<Row>[] = searchEnabledColumns
  .filter(
    (column) =>
      column.key !== undefined &&
      ['name', 'owner', 'status', 'updatedAt', 'actions'].includes(column.key),
  )
  .map((column) => ({
    ...column,
    fixed: undefined,
  }));

const SearchSeparatorDemo = () => {
  const separatorModes: Array<{
    key: 'default' | 'divider' | 'split';
    title: string;
    description: string;
    searchSeparator: 'default' | { mode: 'divider' | 'split'; gap: number; splitPadding?: number };
  }> = [
    {
      key: 'default',
      title: 'default（一体化）',
      description: '搜索区、工具栏、表格与分页保持同一容器，适合大部分常规列表页。',
      searchSeparator: 'default',
    },
    {
      key: 'divider',
      title: 'divider（分割线）',
      description: '搜索区与表格区通过分割线做视觉区分，仍保留单卡结构。',
      searchSeparator: { mode: 'divider', gap: 12 },
    },
    {
      key: 'split',
      title: 'split（双卡布局）',
      description: '搜索区独立为第一张卡片，工具栏+表格+分页独立为第二张卡片。',
      searchSeparator: { mode: 'split', gap: 16, splitPadding: 20 },
    },
  ];

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <Alert
        type="info"
        showIcon
        message="搜索区分隔模式"
        description="统一用 searchSeparator 控制：default（一体化）、divider（分割线）、split（双卡布局）。"
      />

      {separatorModes.map((mode) => (
        <div key={mode.key} style={{ display: 'grid', gap: 8 }}>
          <Typography.Text strong>{mode.title}</Typography.Text>
          <Typography.Text type="secondary">{mode.description}</Typography.Text>
          <ProCard>
            <ProTable<Row>
              rowKey="id"
              columns={separatorDemoColumns}
              dataSource={allRows}
              headerExtra={<strong>{mode.title}</strong>}
              searchSeparator={mode.searchSeparator}
              searchForm={{
                columns: 4,
                labelWidth: 'auto',
                collapsible: true,
                collapseRenderCount: 3,
              }}
              toolbar={
                <Space>
                  <ProButton type="primary" size="small">
                    新建任务
                  </ProButton>
                  <ProButton size="small">批量导出</ProButton>
                </Space>
              }
              options={{ reload: true, setting: true }}
              pagination={{ current: 1, pageSize: 2, total: allRows.length, showSizeChanger: true }}
            />
          </ProCard>
        </div>
      ))}
    </div>
  );
};

const SearchLinkedDemo = () => {
  const [submittedValues, setSubmittedValues] = React.useState<Record<string, unknown>>({
    status: 'processing',
  });
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(4);

  const filteredRows = React.useMemo(() => {
    const keywordValue = String(submittedValues.keyword ?? '')
      .trim()
      .toLowerCase();
    return allRows.filter((row) => {
      const matchKeyword =
        !keywordValue ||
        row.name.toLowerCase().includes(keywordValue) ||
        row.description.toLowerCase().includes(keywordValue);
      const matchStatus = !submittedValues.status || row.status === submittedValues.status;
      const matchOwner = !submittedValues.owner || row.owner === submittedValues.owner;
      return matchKeyword && matchStatus && matchOwner;
    });
  }, [submittedValues]);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Alert
        type="info"
        showIcon
        message="搜索联动说明"
        description="这个示例只展示列表页本地搜索链路：列上声明 search，searchForm 负责布局和折叠；查询和重置都会让分页回到第一页。"
      />
      <Space wrap>
        <Tag color="blue">关键词：{String(submittedValues.keyword ?? '全部')}</Tag>
        <Tag color="geekblue">状态：{String(submittedValues.status ?? '全部')}</Tag>
        <Tag color="purple">负责人：{String(submittedValues.owner ?? '全部')}</Tag>
      </Space>

      <ProTable<Row>
        rowKey="id"
        columns={searchEnabledColumns}
        dataSource={filteredRows}
        headerExtra={<strong>搜索栏联动</strong>}
        search={
          <Typography.Text type="secondary">
            展示列级 `search` 自动生成查询项，以及 `searchForm.collapsible` 的折叠能力。
          </Typography.Text>
        }
        searchForm={{
          labelWidth: 'auto',
          columns: 4,
          collapsible: true,
          collapseRenderCount: 3,
          initialValues: { status: 'processing' },
          onSearch: (values) => {
            setSubmittedValues(values);
            setPage(1);
          },
          onReset: (values) => {
            setSubmittedValues(values);
            setPage(1);
          },
        }}
        options={{ reload: true, setting: true, density: true }}
        pagination={{ current: page, pageSize, total: filteredRows.length, showSizeChanger: true }}
        onPageChange={(nextPage, nextPageSize) => {
          setPage(nextPage);
          setPageSize(nextPageSize);
        }}
        onPageSizeChange={(nextPage, nextPageSize) => {
          setPage(nextPage);
          setPageSize(nextPageSize);
        }}
        scroll={{ x: 1480 }}
      />
    </div>
  );
};

const RequestContractDemo = () => {
  const actionRef = React.useRef<ProTableActionRef>();
  const [pageInfo, setPageInfo] = React.useState('尚未触发请求');
  const [externalScope, setExternalScope] = React.useState<'all' | 'mine'>('all');

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Alert
        type="info"
        showIcon
        message="request 协议"
        description="request 会收到 current、pageSize，以及表级 params。返回值建议为 { data, total, success }；配合 actionRef.reload/reset、分页、刷新按钮一起工作。"
      />
      <Space wrap>
        <Tag color="blue">{pageInfo}</Tag>
        <Tag color="purple">scope: {externalScope}</Tag>
      </Space>

      <ProTable<Row>
        actionRef={actionRef}
        rowKey="id"
        columns={businessColumns}
        headerExtra={<strong>远程请求协议</strong>}
        toolbar={
          <Space>
            <ProButton
              onClick={() => setExternalScope((prev) => (prev === 'all' ? 'mine' : 'all'))}
            >
              切换外部 params
            </ProButton>
            <ProButton onClick={() => actionRef.current?.reload()}>手动 reload</ProButton>
            <ProButton onClick={() => actionRef.current?.reset()}>reset 到第一页</ProButton>
          </Space>
        }
        search={
          <Typography.Text type="secondary">
            这个示例不掺搜索，只看 request / params / 分页 / actionRef 的数据协议。
          </Typography.Text>
        }
        params={{ scope: externalScope }}
        request={async ({ current, pageSize, scope }) => {
          const scopedRows =
            scope === 'mine'
              ? allRows.filter((row) => ['陈舟', '刘洋'].includes(row.owner))
              : allRows;
          const start = (current - 1) * pageSize;
          setPageInfo(`入参：current=${current}, pageSize=${pageSize}, scope=${String(scope)}`);
          return {
            data: scopedRows.slice(start, start + pageSize),
            total: scopedRows.length,
            success: true,
          };
        }}
        options={{ reload: true, setting: true, density: true, fullScreen: true }}
        pagination={{
          current: 1,
          pageSize: 4,
          total: allRows.length,
          showSizeChanger: true,
          showQuickJumper: true,
        }}
        scroll={{ x: 1480 }}
      />
    </div>
  );
};

const DataLifecycleDemo = () => {
  const [loadedInfo, setLoadedInfo] = React.useState('尚未加载');
  const [errorInfo, setErrorInfo] = React.useState('');

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Alert
        type="info"
        showIcon
        message="数据生命周期"
        description="通过 dataLifecycle 统一处理“数据转换、加载完成回调、错误上报”。request 与本地 dataSource 都会走同一套协议。"
      />
      <Space wrap>
        <Tag color="blue">{loadedInfo}</Tag>
        {errorInfo ? <Tag color="red">{errorInfo}</Tag> : null}
      </Space>

      <ProTable<Row>
        rowKey="id"
        columns={businessColumns}
        headerExtra={<strong>统一数据生命周期</strong>}
        search={
          <Typography.Text type="secondary">
            transform 支持异步；onDataLoaded 可拿到 source/reason/pagination/params 等上下文。
          </Typography.Text>
        }
        request={async ({ current, pageSize }) => {
          const start = (current - 1) * pageSize;
          return {
            data: allRows.slice(start, start + pageSize),
            total: allRows.length,
            success: true,
          };
        }}
        dataLifecycle={{
          transform: async (rows) =>
            rows.map((row) => ({
              ...row,
              name: `${row.name}（生命周期转换）`,
            })),
          onDataLoaded: ({ data, context }) => {
            setLoadedInfo(
              `source=${context.source}; reason=${context.reason}; count=${data.length}`,
            );
            setErrorInfo('');
          },
          onDataError: (error, context) => {
            setErrorInfo(`${context.phase}: ${String((error as Error).message ?? error)}`);
          },
        }}
        options={{ reload: true, setting: true, density: true, fullScreen: true }}
        pagination={{ current: 1, pageSize: 4, total: allRows.length, showSizeChanger: true }}
        scroll={{ x: 1480 }}
      />
    </div>
  );
};

const SearchRequestDemo = () => {
  const actionRef = React.useRef<ProTableActionRef>();
  const [submittedValues, setSubmittedValues] = React.useState<Record<string, unknown>>({
    status: 'processing',
  });

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Alert
        type="info"
        showIcon
        message="request 约定"
        description="入参会自动合并 current、pageSize、表级 params 和查询值；返回值建议为 { data, total, success }。列上声明 search，searchForm 只负责布局、折叠和默认值。"
      />
      <Space wrap>
        <Tag color="blue">关键词：{String(submittedValues.keyword ?? '全部')}</Tag>
        <Tag color="geekblue">状态：{String(submittedValues.status ?? '全部')}</Tag>
        <Tag color="purple">负责人：{String(submittedValues.owner ?? '全部')}</Tag>
        <Tag color="green">时间范围：{String(submittedValues.updatedAtRange ?? '全部')}</Tag>
      </Space>

      <ProTable<Row>
        actionRef={actionRef}
        rowKey="id"
        columns={searchEnabledColumns}
        headerExtra={<strong>列配置 search + 内置 SearchForm + 远程请求</strong>}
        toolbar={
          <Space>
            <ProButton onClick={() => actionRef.current?.reload()}>刷新当前结果</ProButton>
            <ProButton type="primary">新建流程</ProButton>
          </Space>
        }
        search={
          <Typography.Text type="secondary">
            推荐写法：列上声明 `search` 字段协议，表级 `searchForm` 只负责列数、折叠和默认值。
          </Typography.Text>
        }
        searchForm={{
          labelWidth: 'auto',
          columns: 4,
          collapsible: true,
          collapseRenderCount: 4,
          initialValues: { status: 'processing' },
          onSearch: (values) => setSubmittedValues(values),
          onReset: (values) => setSubmittedValues(values),
        }}
        request={async ({ current, pageSize, keyword, status, owner }) => {
          const keywordValue = String(keyword ?? '')
            .trim()
            .toLowerCase();
          const filteredRows = allRows.filter((row) => {
            const matchKeyword =
              !keywordValue ||
              row.name.toLowerCase().includes(keywordValue) ||
              row.description.toLowerCase().includes(keywordValue);
            const matchStatus = !status || row.status === status;
            const matchOwner = !owner || row.owner === owner;
            return matchKeyword && matchStatus && matchOwner;
          });

          const start = (current - 1) * pageSize;
          return {
            data: filteredRows.slice(start, start + pageSize),
            total: filteredRows.length,
            success: true,
          };
        }}
        options={{ reload: true, setting: true, density: true, fullScreen: true }}
        pagination={{ current: 1, pageSize: 4, total: allRows.length, showSizeChanger: true }}
        scroll={{ x: 1480 }}
      />
    </div>
  );
};

export const 搜索栏联动: Story = {
  args: {
    columns: searchEnabledColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: searchLinkedCode,
      },
    },
  },
  render: () => <SearchLinkedDemo />,
};

export const 搜索区分隔模式: Story = {
  args: {
    columns: separatorDemoColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: searchSeparatorCode,
      },
    },
  },
  render: () => <SearchSeparatorDemo />,
};

export const 远程请求协议: Story = {
  args: {
    columns: businessColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: requestContractCode,
      },
    },
  },
  render: () => <RequestContractDemo />,
};

export const 数据生命周期: Story = {
  args: {
    columns: businessColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: dataLifecycleCode,
      },
    },
  },
  render: () => <DataLifecycleDemo />,
};

export const 搜索栏联动与远程请求: Story = {
  args: {
    columns: searchEnabledColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: searchRequestCode,
      },
    },
  },
  render: () => <SearchRequestDemo />,
};

const SelectionMemoryDemo = () => {
  const [selectedRowKeys, setSelectedRowKeys] = React.useState<React.Key[]>(['1']);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(3);
  const [statusText, setStatusText] = React.useState('已默认选中 1 条，可切页后继续勾选。');

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Tag color="green">{statusText}</Tag>

      <ProTable<Row>
        rowKey="id"
        columns={businessColumns}
        dataSource={allRows}
        headerExtra={<strong>跨页勾选与批量操作</strong>}
        search={
          <Typography.Text type="secondary">
            可直接用表头复选框测试“本页全选”，切页后勾选会保留。
          </Typography.Text>
        }
        rowSelection={{
          selectedRowKeys,
          preserveSelectedRowKeys: true,
          onChange: (keys) => {
            setSelectedRowKeys(keys);
            setStatusText(`当前累计勾选 ${keys.length} 条`);
          },
        }}
        selectionPayloadKeys={['name', 'status']}
        batchActions={[
          {
            key: 'sync',
            label: '批量同步',
            type: 'dashed',
            disabled: (context) => context.selectedCount === 0,
            onClick: (context) => {
              const names =
                context.selectedPayloads
                  .map((item) => String(item.name ?? item.selectedRowKey))
                  .join('、') || '无';
              setStatusText(`批量同步 ${context.selectedCount} 条：${names}`);
            },
          },
          {
            key: 'clear',
            label: '清空选择',
            onClick: (context) => {
              context.clearSelection();
              setSelectedRowKeys([]);
              setStatusText('已清空所有跨页勾选。');
            },
          },
        ]}
        showSelectionAlert
        options={{ reload: true, setting: true }}
        pagination={{ current: page, pageSize, total: allRows.length, showSizeChanger: true }}
        onPageChange={(nextPage, nextPageSize) => {
          setPage(nextPage);
          setPageSize(nextPageSize);
        }}
        onPageSizeChange={(nextPage, nextPageSize) => {
          setPage(nextPage);
          setPageSize(nextPageSize);
        }}
        scroll={{ x: 1480 }}
      />
    </div>
  );
};

export const 跨页勾选与批量操作: Story = {
  args: {
    columns: businessColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: selectionMemoryCode,
      },
    },
  },
  render: () => <SelectionMemoryDemo />,
};

const TableAlertCompatibilityDemo = () => {
  const [selectedRowKeys, setSelectedRowKeys] = React.useState<React.Key[]>(['1', '2']);
  const [statusText, setStatusText] = React.useState(
    '当前示例使用 tableAlertRender / tableAlertOptionRender 兼容写法。',
  );

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Tag color="blue">{statusText}</Tag>

      <ProTable<Row>
        rowKey="id"
        columns={businessColumns}
        dataSource={allRows}
        headerExtra={<strong>选中提示区兼容渲染</strong>}
        rowSelection={{
          selectedRowKeys,
          preserveSelectedRowKeys: true,
          onChange: (keys) => {
            setSelectedRowKeys(keys);
            setStatusText(`已切换选中项：${keys.length} 条`);
          },
        }}
        tableAlertRender={({ selectedRowKeys: keys, selectedRows }) => (
          <Space size={8}>
            <Typography.Text>{`已选任务 ${keys.length} 项`}</Typography.Text>
            <Typography.Text type="secondary">{`当前可取到记录 ${selectedRows.length} 条`}</Typography.Text>
          </Space>
        )}
        tableAlertOptionRender={({ onCleanSelected }) => (
          <Space size={8}>
            <ProButton
              type="link"
              onClick={() => {
                setStatusText('触发兼容清空逻辑');
                onCleanSelected();
              }}
            >
              兼容清空
            </ProButton>
          </Space>
        )}
        options={{ reload: true, setting: true }}
        pagination={{ current: 1, pageSize: 4, total: allRows.length, showSizeChanger: true }}
        scroll={{ x: 1480 }}
      />
    </div>
  );
};

export const 选中提示区兼容写法: Story = {
  args: {
    columns: businessColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: tableAlertCompatibilityCode,
      },
    },
  },
  render: () => <TableAlertCompatibilityDemo />,
};

const EditableRowsDemo = () => {
  const [rows, setRows] = React.useState<Row[]>(allRows.slice(0, 4));
  const [editingRowId, setEditingRowId] = React.useState<string | null>('2');

  const updateRow = (id: string, patch: Partial<Row>) => {
    setRows((currentRows) =>
      currentRows.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  };

  const editableColumns: ProTableColumn<Row>[] = [
    {
      key: 'name',
      title: '任务名称',
      dataIndex: 'name',
      width: 260,
      render: (value, row) =>
        editingRowId === row.id ? (
          <Input
            value={String(value ?? '')}
            onChange={(event) => updateRow(row.id, { name: event.target.value })}
          />
        ) : (
          <Typography.Text strong>{String(value ?? '')}</Typography.Text>
        ),
    },
    {
      key: 'owner',
      title: '负责人',
      dataIndex: 'owner',
      align: 'center',
      width: 140,
      render: (value, row) =>
        editingRowId === row.id ? (
          <Input
            value={String(value ?? '')}
            onChange={(event) => updateRow(row.id, { owner: event.target.value })}
          />
        ) : (
          value
        ),
    },
    {
      key: 'status',
      title: '状态',
      dataIndex: 'status',
      align: 'center',
      width: 150,
      render: (value, row) =>
        editingRowId === row.id ? (
          <Select
            value={value as Row['status']}
            style={{ width: 120 }}
            options={[
              { value: 'processing', label: '进行中' },
              { value: 'pending', label: '待处理' },
              { value: 'done', label: '已完成' },
            ]}
            onChange={(nextValue) => updateRow(row.id, { status: nextValue })}
          />
        ) : (
          <Tag color={statusColorMap[value as Row['status']]}>
            {statusTextMap[value as Row['status']]}
          </Tag>
        ),
    },
    {
      key: 'budget',
      title: '预算',
      dataIndex: 'budget',
      align: 'right',
      width: 180,
      render: (value, row) =>
        editingRowId === row.id ? (
          <InputNumber
            value={Number(value ?? 0)}
            min={0}
            style={{ width: 140 }}
            onChange={(nextValue) => updateRow(row.id, { budget: Number(nextValue ?? 0) })}
          />
        ) : (
          formatBudget(Number(value ?? 0))
        ),
    },
    {
      key: 'actions',
      title: '操作',
      width: 180,
      align: 'center',
      render: (_, row) =>
        editingRowId === row.id ? (
          <Space size={4}>
            <ProButton type="link" onClick={() => setEditingRowId(null)}>
              保存
            </ProButton>
            <ProButton type="link" onClick={() => setEditingRowId(null)}>
              取消
            </ProButton>
          </Space>
        ) : (
          <ProButton type="link" onClick={() => setEditingRowId(row.id)}>
            编辑
          </ProButton>
        ),
    },
  ];

  return (
    <ProTable<Row>
      rowKey="id"
      columns={editableColumns}
      dataSource={rows}
      headerExtra={<strong>行级编辑</strong>}
      search={
        <Typography.Text type="secondary">
          适合轻量改字段的场景，避免每次都打开弹窗。
        </Typography.Text>
      }
      options={false}
      pagination={false}
    />
  );
};

export const 行级编辑: Story = {
  args: {
    columns: businessColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: editableRowsCode,
      },
    },
  },
  render: () => <EditableRowsDemo />,
};

const DialogEditingDemo = () => {
  const [rows, setRows] = React.useState<Row[]>(allRows.slice(0, 4));
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [activeRow, setActiveRow] = React.useState<Row | null>(null);
  const formRef = React.useRef<ProFormRef>(null);

  const openDialog = (row: Row) => {
    setActiveRow(row);
    setDialogOpen(true);
  };

  return (
    <>
      <ProTable<Row>
        rowKey="id"
        columns={[
          ...businessColumns.filter(
            (column) =>
              column.key !== undefined &&
              ['name', 'owner', 'status', 'budget', 'updatedAt'].includes(column.key),
          ),
          {
            key: 'actions',
            title: '操作',
            width: 140,
            align: 'center',
            render: (_, row) => (
              <ProButton type="link" onClick={() => openDialog(row)}>
                编辑
              </ProButton>
            ),
          },
        ]}
        dataSource={rows}
        headerExtra={<strong>编辑弹窗联动</strong>}
        options={{ reload: true, setting: true }}
        pagination={{ current: 1, pageSize: 4, total: rows.length }}
      />

      <ProDialog
        open={dialogOpen}
        title={activeRow ? `编辑任务：${activeRow.name}` : '编辑任务'}
        width={560}
        appendToBody={false}
        onClose={() => setDialogOpen(false)}
        onCancel={() => setDialogOpen(false)}
        onSubmit={async () => {
          const values = await formRef.current?.validate();
          if (!activeRow || !values) return;

          setRows((currentRows) =>
            currentRows.map((item) =>
              item.id === activeRow.id
                ? {
                    ...item,
                    name: String(values.name ?? item.name),
                    owner: String(values.owner ?? item.owner),
                    status: values.status as Row['status'],
                    budget: Number(values.budget ?? item.budget),
                  }
                : item,
            ),
          );
          setDialogOpen(false);
        }}
      >
        <ProForm
          ref={formRef}
          showFootButton={false}
          labelWidth={88}
          initialValues={
            activeRow
              ? {
                  name: activeRow.name,
                  owner: activeRow.owner,
                  status: activeRow.status,
                  budget: activeRow.budget,
                }
              : undefined
          }
          fields={[
            {
              key: 'name',
              label: '任务名称',
              type: 'input',
              placeholder: '请输入任务名称',
            },
            {
              key: 'owner',
              label: '负责人',
              type: 'input',
              placeholder: '请输入负责人',
            },
            {
              key: 'status',
              label: '状态',
              type: 'select',
              options: [
                { value: 'processing', label: '进行中' },
                { value: 'pending', label: '待处理' },
                { value: 'done', label: '已完成' },
              ],
            },
            {
              key: 'budget',
              label: '预算',
              type: 'number',
              componentProps: { min: 0, style: { width: '100%' } },
            },
          ]}
        />
      </ProDialog>
    </>
  );
};

export const 编辑弹窗联动: Story = {
  args: {
    columns: businessColumns,
    dataSource: allRows,
  },
  parameters: {
    docs: {
      source: {
        code: dialogEditingCode,
      },
    },
  },
  render: () => <DialogEditingDemo />,
};

const adaptiveRemRegressionColumns: ProTableColumn<Row>[] = [
  {
    key: 'name',
    title: '任务名称',
    dataIndex: 'name',
    width: '18rem',
    fixed: 'left',
    ellipsis: { showTitle: true },
    search: {
      type: 'text',
      placeholder: '任务名称 / 说明',
      order: 1,
      name: 'keyword',
      label: '关键词',
    },
    render: (value, record) => (
      <div style={{ display: 'grid', gap: 4 }}>
        <Typography.Text strong ellipsis={{ tooltip: String(value ?? '') }}>
          {String(value ?? '')}
        </Typography.Text>
        <Typography.Text type="secondary" style={{ fontSize: '1.2rem' }}>
          {record.category}
        </Typography.Text>
      </div>
    ),
  },
  {
    key: 'status',
    title: '状态',
    dataIndex: 'status',
    width: '10rem',
    align: 'center',
    search: {
      type: 'select',
      placeholder: '请选择状态',
      order: 2,
      options: [
        { value: 'processing', label: '进行中' },
        { value: 'pending', label: '待处理' },
        { value: 'done', label: '已完成' },
      ],
    },
    render: (value) => {
      const status = value as Row['status'];
      return <Tag color={statusColorMap[status]}>{statusTextMap[status]}</Tag>;
    },
  },
  {
    key: 'owner',
    title: '负责人',
    dataIndex: 'owner',
    width: '10rem',
    align: 'center',
    search: {
      type: 'select',
      placeholder: '请选择负责人',
      order: 3,
      options: Array.from(new Set(allRows.map((item) => item.owner))).map((owner) => ({
        value: owner,
        label: owner,
      })),
    },
  },
  {
    key: 'priority',
    title: '优先级',
    dataIndex: 'priority',
    width: '8rem',
    align: 'center',
    render: (value) => {
      const priority = value as Row['priority'];
      return <Tag color={priorityColorMap[priority]}>{priorityTextMap[priority]}</Tag>;
    },
  },
  {
    key: 'budget',
    title: '预算',
    dataIndex: 'budget',
    width: '12rem',
    align: 'right',
    render: (value) => formatBudget(Number(value ?? 0)),
  },
  {
    key: 'updatedAt',
    title: '最近更新',
    dataIndex: 'updatedAt',
    width: '14rem',
    align: 'center',
    search: {
      type: 'dateRange',
      order: 4,
      name: 'updatedAtRange',
      label: '更新时间',
    },
  },
  {
    key: 'description',
    title: '说明',
    dataIndex: 'description',
    width: '28rem',
    ellipsis: { showTitle: true },
  },
  {
    key: 'actions',
    title: '操作',
    width: '14rem',
    fixed: 'right',
    align: 'center',
    render: (_, row) => (
      <Space size={4}>
        <ProButton type="link">查看</ProButton>
        <Dropdown menu={{ items: createOperationMenu(row) }} trigger={['click']}>
          <ProButton type="link" icon={<DownOutlined />}>
            更多
          </ProButton>
        </Dropdown>
      </Space>
    ),
  },
];

const adaptiveRemWideColumns: ProTableColumn<Row>[] = [
  adaptiveRemRegressionColumns[0],
  adaptiveRemRegressionColumns[2],
  adaptiveRemRegressionColumns[1],
  adaptiveRemRegressionColumns[3],
  { key: 'category', title: '分类', dataIndex: 'category', width: '10rem' },
  { key: 'progress', title: '进度', dataIndex: 'progress', width: '8rem', align: 'center' },
  adaptiveRemRegressionColumns[4],
  adaptiveRemRegressionColumns[5],
  adaptiveRemRegressionColumns[6],
  adaptiveRemRegressionColumns[7],
];

const adaptiveRemCompactColumns: ProTableColumn<Row>[] = adaptiveRemRegressionColumns
  .filter(
    (column) =>
      column.key !== undefined &&
      ['name', 'status', 'owner', 'updatedAt', 'actions'].includes(String(column.key)),
  )
  .map((column) =>
    column.key === 'actions'
      ? {
          ...column,
          fixed: undefined,
        }
      : column,
  );

const adaptiveRemRegressionCode = `
<ProConfigProvider sizePreset="adaptive-rem">
  <ProTable
    columns={adaptiveRemRegressionColumns}
    searchForm={{ columns: 3, labelWidth: '10rem' }}
    searchSeparator="split"
    rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
    showSelectionAlert={false}
    options={{ reload: true, density: true, fullScreen: true, setting: true }}
    scroll={{ x: 'max-content' }}
  />
</ProConfigProvider>
`.trim();

const adaptiveRemStoryRootStyle: React.CSSProperties = {
  display: 'grid',
  gap: 24,
  width: '100%',
  maxWidth: '100%',
  minWidth: 0,
};

const adaptiveRemSectionContentStyle: React.CSSProperties = {
  display: 'grid',
  gap: 12,
  minWidth: 0,
};

const adaptiveRemTableViewportStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: '100%',
  minWidth: 0,
  overflowX: 'auto',
  overflowY: 'hidden',
};

type AdaptiveRemSectionProps = {
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
};

const AdaptiveRemSection = ({ title, description, children }: AdaptiveRemSectionProps) => (
  <ProCard>
    <div style={adaptiveRemSectionContentStyle}>
      <strong>{title}</strong>
      <Typography.Text type="secondary">{description}</Typography.Text>
      <div style={adaptiveRemTableViewportStyle}>{children}</div>
    </div>
  </ProCard>
);

const AdaptiveRemPresetDemo = () => {
  const [selectionKeysVisible, setSelectionKeysVisible] = React.useState<React.Key[]>(['1']);
  const [selectionKeysHidden, setSelectionKeysHidden] = React.useState<React.Key[]>(['2']);
  const [rootFontSizeText, setRootFontSizeText] = React.useState('');
  const [selectionAlertFontSizeText, setSelectionAlertFontSizeText] = React.useState('');
  const [selectionAlertTokenText, setSelectionAlertTokenText] = React.useState('');
  const [regressionNote, setRegressionNote] = React.useState(
    '优先验收 selection alert 字号、多行 search row gap、toolbar 与 column setting 面板。',
  );
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const initialRootFontSizeRef = React.useRef<string | null>(null);

  const syncDiagnostics = React.useCallback(() => {
    setRootFontSizeText(window.getComputedStyle(document.documentElement).fontSize);

    const selectionAlertText = hostRef.current?.querySelector(
      '[data-testid="pro-table--selection-alert"] span',
    ) as HTMLSpanElement | null;

    if (!selectionAlertText) {
      setSelectionAlertFontSizeText('--');
      setSelectionAlertTokenText('--');
      return;
    }

    const styles = window.getComputedStyle(selectionAlertText);
    setSelectionAlertFontSizeText(styles.fontSize);
    setSelectionAlertTokenText(
      styles.getPropertyValue('--cvicse-pro-table-selection-alert-font-size').trim() || '--',
    );
  }, []);

  React.useEffect(() => {
    initialRootFontSizeRef.current = document.documentElement.style.fontSize || null;
    syncDiagnostics();
    window.addEventListener('resize', syncDiagnostics);

    return () => {
      window.removeEventListener('resize', syncDiagnostics);
      if (initialRootFontSizeRef.current) {
        document.documentElement.style.fontSize = initialRootFontSizeRef.current;
      } else {
        document.documentElement.style.removeProperty('font-size');
      }
    };
  }, [syncDiagnostics]);

  React.useEffect(() => {
    const rafId = window.requestAnimationFrame(syncDiagnostics);
    return () => window.cancelAnimationFrame(rafId);
  }, [selectionKeysVisible, selectionKeysHidden, syncDiagnostics]);

  const applyRootFontSize = (value?: string) => {
    if (value) {
      document.documentElement.style.fontSize = value;
    } else {
      document.documentElement.style.removeProperty('font-size');
    }
    syncDiagnostics();
  };

  const batchActions = React.useMemo(
    () => [
      {
        key: 'mark-sync',
        label: '批量同步',
        type: 'primary' as const,
        onClick: ({ selectedRowKeys }: { selectedRowKeys: React.Key[] }) => {
          setRegressionNote(`批量操作触发：已选择 ${selectedRowKeys.length} 项。`);
        },
      },
      {
        key: 'clear-selection',
        label: '清空选择',
        onClick: ({ clearSelection }: { clearSelection: () => void }) => {
          clearSelection();
          setRegressionNote('已清空勾选，继续检查 selection alert 与 toolbar 间距。');
        },
      },
    ],
    [],
  );

  return (
    <ProConfigProvider sizePreset="adaptive-rem">
      <div ref={hostRef} style={adaptiveRemStoryRootStyle}>
        <Alert
          type="info"
          showIcon
          message="adaptive-rem 回归验收"
          description="这一页集中看 ProTable 自有几何：selection alert、search split、toolbar、scroll、column setting 与 empty。native antd table cell / pagination 内部尺寸不在本轮 token 化范围。"
        />

        <div
          style={{
            display: 'grid',
            gap: 12,
            padding: 16,
            borderRadius: 12,
            border: '1px solid #dbe3ec',
            background: '#f8fafc',
          }}
        >
          <Space wrap size={16}>
            <Typography.Text type="secondary">
              当前 html font-size：{rootFontSizeText || '--'}
            </Typography.Text>
            <Typography.Text type="secondary">
              selection alert token / computed：{selectionAlertTokenText || '--'} /{' '}
              {selectionAlertFontSizeText || '--'}
            </Typography.Text>
          </Space>
          <Space wrap>
            <ProButton onClick={() => applyRootFontSize('10px')}>10px</ProButton>
            <ProButton onClick={() => applyRootFontSize('12px')}>12px</ProButton>
            <ProButton onClick={() => applyRootFontSize('13.333px')}>13.333px</ProButton>
            <ProButton onClick={() => applyRootFontSize()}>恢复宿主默认</ProButton>
          </Space>
          <Typography.Text>{regressionNote}</Typography.Text>
        </div>

        <AdaptiveRemSection
          title="showSelectionAlert = true"
          description="这里专门保留默认 selection alert，用来验收“已选择 1 项”的字体与间距是否跟随 token。这个场景改成紧凑列集，避免 story 自己把页面横向撑开。"
        >
          <ProTable<Row>
            rowKey="id"
            columns={adaptiveRemCompactColumns}
            dataSource={allRows.slice(0, 4)}
            headerExtra={<strong>默认已选提示区</strong>}
            rowSelection={{
              selectedRowKeys: selectionKeysVisible,
              onChange: (keys) => setSelectionKeysVisible(keys),
              columnWidth: '5rem',
            }}
            selectionPayloadKeys={['name', 'status']}
            batchActions={batchActions}
            options={false}
            pagination={false}
          />
        </AdaptiveRemSection>

        <AdaptiveRemSection
          title="showSelectionAlert = false"
          description="常规业务页建议关闭重复的 selection alert，主要看 toolbar 与表格首行之间的纵向节奏。这里同样保持单列、紧凑列集。"
        >
          <ProTable<Row>
            rowKey="id"
            columns={adaptiveRemCompactColumns}
            dataSource={allRows.slice(2, 6)}
            headerExtra={<strong>隐藏已选提示区</strong>}
            rowSelection={{
              selectedRowKeys: selectionKeysHidden,
              onChange: (keys) => setSelectionKeysHidden(keys),
              columnWidth: '5rem',
            }}
            showSelectionAlert={false}
            selectionPayloadKeys={['name', 'status']}
            batchActions={batchActions}
            options={false}
            variant="embedded"
            pagination={false}
          />
        </AdaptiveRemSection>

        <AdaptiveRemSection
          title="多行 Search + Toolbar + Column Setting"
          description={
            '这里固定成 3 列 searchForm，确保进入多行布局，重点验 `searchSeparator="split"`、行间距、工具栏按钮和列设置面板。表格本体使用能落入常规 Storybook 视口的紧凑列集。'
          }
        >
          <ProTable<Row>
            rowKey="id"
            columns={adaptiveRemCompactColumns}
            dataSource={allRows.slice(0, 6)}
            headerExtra={<strong>adaptive-rem 列表</strong>}
            toolbarLeft={
              <Space>
                <ProButton type="primary">新建任务</ProButton>
                <ProButton>导出选中</ProButton>
              </Space>
            }
            searchForm={{
              columns: 3,
              labelWidth: '10rem',
            }}
            searchSeparator="split"
            rowSelection={{
              selectedRowKeys: selectionKeysHidden,
              onChange: (keys) => setSelectionKeysHidden(keys),
            }}
            showSelectionAlert={false}
            pagination={{
              current: 1,
              pageSize: 4,
              total: allRows.length,
              showTotal: (total) => `共 ${total} 条`,
              showSizeChanger: true,
            }}
            options={{ reload: true, density: true, fullScreen: true, setting: true }}
          />
        </AdaptiveRemSection>

        <AdaptiveRemSection
          title="语义角色联动"
          description="这里直接改 `--cvicse-action-font-size-md` 与 `--cvicse-list-search-row-gap`，应该同时影响按钮、selection alert 与多行 search 的节奏。展示结构改成单列，避免并排对比本身干扰布局。"
        >
          <ProConfigProvider
            cssVariables={{
              '--cvicse-action-font-size-md': '1.6rem',
              '--cvicse-list-search-row-gap': '1.6rem',
            }}
          >
            <ProTable<Row>
              rowKey="id"
              columns={adaptiveRemCompactColumns}
              dataSource={allRows.slice(0, 4)}
              headerExtra={<strong>semantic role override</strong>}
              toolbarLeft={
                <Space>
                  <ProButton type="primary">新建任务</ProButton>
                  <ProButton>导出选中</ProButton>
                </Space>
              }
              searchForm={{ columns: 2, labelWidth: '10rem' }}
              rowSelection={{
                selectedRowKeys: ['1'],
                onChange: () => undefined,
              }}
              batchActions={batchActions}
              pagination={false}
              options={false}
            />
          </ProConfigProvider>
        </AdaptiveRemSection>

        <AdaptiveRemSection
          title="组件 Alias 单点覆盖"
          description="这里只改 `--cvicse-pro-table-selection-alert-font-size`，应只影响当前表格的已选提示区，不带动按钮字号。"
        >
          <ProConfigProvider
            cssVariables={{
              '--cvicse-pro-table-selection-alert-font-size': '1.8rem',
            }}
          >
            <ProTable<Row>
              rowKey="id"
              columns={adaptiveRemCompactColumns}
              dataSource={allRows.slice(1, 5)}
              headerExtra={<strong>component alias override</strong>}
              toolbarLeft={
                <Space>
                  <ProButton type="primary">新建任务</ProButton>
                  <ProButton>导出选中</ProButton>
                </Space>
              }
              searchForm={{ columns: 2, labelWidth: '10rem' }}
              rowSelection={{
                selectedRowKeys: ['2'],
                onChange: () => undefined,
              }}
              batchActions={batchActions}
              pagination={false}
              options={false}
            />
          </ProConfigProvider>
        </AdaptiveRemSection>

        <AdaptiveRemSection
          title="宽表滚动"
          description={
            '只有这一段保留宽表，用来验 fixed 列、`scroll.x="max-content"`、`scroll.y` 与缩放后 header/body 对齐。横向滚动应该只发生在这个局部视口，不该再把整页宽度撑出去。'
          }
        >
          <ProTable<Row>
            rowKey="id"
            columns={adaptiveRemWideColumns}
            dataSource={allRows}
            headerExtra={<strong>宽表滚动</strong>}
            options={false}
            pagination={false}
            variant="embedded"
            scroll={{ x: 'max-content', y: '24rem' }}
          />
        </AdaptiveRemSection>

        <AdaptiveRemSection
          title="Empty"
          description="空状态主要看容器内边距、最小高度和描述字号，不看 native pagination 内部尺寸。"
        >
          <ProTable<Row>
            rowKey="id"
            columns={adaptiveRemCompactColumns.filter(
              (column) =>
                column.key !== undefined &&
                ['name', 'owner', 'status', 'updatedAt'].includes(String(column.key)),
            )}
            dataSource={[]}
            headerExtra={<strong>adaptive-rem 空状态</strong>}
            options={false}
            pagination={false}
          />
        </AdaptiveRemSection>
      </div>
    </ProConfigProvider>
  );
};

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  args: {
    columns: searchEnabledColumns,
    dataSource: allRows,
  },
  render: () => <AdaptiveRemPresetDemo />,
  parameters: {
    docs: {
      description: {
        story:
          '这是 Phase 6 / Phase 7 的 ProTable rem 回归示例。集中验收 selection alert、showSelectionAlert=false、多行 search row gap、toolbar、column setting、scroll、empty，以及“语义角色联动 / 组件 alias 单点覆盖”的四层模型效果；native antd table cell / pagination 内部尺寸仍按宿主策略处理。',
      },
      source: {
        code: adaptiveRemRegressionCode,
      },
    },
  },
};
const advancedSearchLinkedCode = `
import React from 'react';
import { Tag, Space } from 'antd';
import { ProTable, type ProTableColumn } from '@cvicse/react-components';

interface CloudResource {
  id: string;
  name: string;
  cloudProvider: 'aliyun' | 'tencent';
  resourceType: 'vm' | 'db';
  vmRegion?: string;
  dbType?: string;
  status: 'running' | 'stopped';
}

const mockData: CloudResource[] = [
  { id: '1', name: 'Web Server', cloudProvider: 'aliyun', resourceType: 'vm', vmRegion: 'cn-hangzhou', status: 'running' },
  { id: '2', name: 'App Server', cloudProvider: 'tencent', resourceType: 'vm', vmRegion: 'ap-guangzhou', status: 'stopped' },
  { id: '3', name: 'Main DB', cloudProvider: 'aliyun', resourceType: 'db', dbType: 'polar', status: 'running' },
  { id: '4', name: 'Analytics DB', cloudProvider: 'tencent', resourceType: 'db', dbType: 'tdsql', status: 'running' },
];

const cloudResourceColumns: ProTableColumn<CloudResource>[] = [
  {
    title: '资源名称',
    dataIndex: 'name',
    search: { type: 'text' },
  },
  {
    title: '云厂商',
    dataIndex: 'cloudProvider',
    search: {
      type: 'select',
      options: [
        { value: 'aliyun', label: '阿里云' },
        { value: 'tencent', label: '腾讯云' },
      ],
    },
    render: (val) => (val === 'aliyun' ? <Tag color="orange">阿里云</Tag> : <Tag color="blue">腾讯云</Tag>),
  },
  {
    title: '资源类型',
    dataIndex: 'resourceType',
    search: {
      type: 'select',
      options: [
        { value: 'vm', label: '虚拟机 (VM)' },
        { value: 'db', label: '数据库 (DB)' },
      ],
    },
    render: (val) => (val === 'vm' ? <Tag>虚拟机</Tag> : <Tag>数据库</Tag>),
  },
  {
    title: '可用区',
    dataIndex: 'vmRegion',
    search: {
      type: 'select',
      options: [], // 由 optionsMap 动态注入
    },
  },
  {
    title: '数据库引擎',
    dataIndex: 'dbType',
    search: {
      type: 'select',
      options: [], // 由 optionsMap 动态注入
    },
  },
  {
    title: '状态',
    dataIndex: 'status',
    search: false,
    render: (val) => (val === 'running' ? <Tag color="green">运行中</Tag> : <Tag color="red">已停止</Tag>),
  },
];

export default () => {
  const [submittedValues, setSubmittedValues] = React.useState<Record<string, unknown>>({});

  const filteredRows = React.useMemo(() => {
    return mockData.filter((row) => {
      const matchName = !submittedValues.name || row.name.includes(String(submittedValues.name));
      const matchProvider = !submittedValues.cloudProvider || row.cloudProvider === submittedValues.cloudProvider;
      const matchType = !submittedValues.resourceType || row.resourceType === submittedValues.resourceType;
      const matchRegion = !submittedValues.vmRegion || row.vmRegion === submittedValues.vmRegion;
      const matchDb = !submittedValues.dbType || row.dbType === submittedValues.dbType;
      return matchName && matchProvider && matchType && matchRegion && matchDb;
    });
  }, [submittedValues]);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Space wrap>
        <Tag color="cyan">当前查询参数：{JSON.stringify(submittedValues)}</Tag>
      </Space>
      <ProTable<CloudResource>
        rowKey="id"
        columns={cloudResourceColumns}
        dataSource={filteredRows}
        headerExtra={<strong>高级表单联动 (多源组合)</strong>}
        searchForm={{
          onSearch: (values) => setSubmittedValues(values),
          onReset: (values) => setSubmittedValues(values),
          dependencies: [
            // 1. 云厂商 -> 可用区 (动态注入选项)
            {
              source: 'cloudProvider',
              target: 'vmRegion',
              optionsMap: {
                aliyun: [
                  { value: 'cn-hangzhou', label: '阿里云-杭州' },
                  { value: 'cn-beijing', label: '阿里云-北京' },
                ],
                tencent: [
                  { value: 'ap-guangzhou', label: '腾讯云-广州' },
                  { value: 'ap-shanghai', label: '腾讯云-上海' },
                ],
              },
              resetOnSourceChange: true,
            },
            // 2. 云厂商 -> 数据库引擎 (动态注入选项)
            {
              source: 'cloudProvider',
              target: 'dbType',
              optionsMap: {
                aliyun: [
                  { value: 'polar', label: 'PolarDB' },
                  { value: 'rds', label: 'RDS MySQL' },
                ],
                tencent: [
                  { value: 'tdsql', label: 'TDSQL' },
                  { value: 'cynos', label: 'CynosDB' },
                ],
              },
              resetOnSourceChange: true,
            },
            // 3. 资源类型 -> 可用区 (控制显隐)
            {
              source: 'resourceType',
              target: 'vmRegion',
              hidden: { db: true },
              resetOnSourceChange: true,
            },
            // 4. 资源类型 -> 数据库引擎 (控制显隐)
            {
              source: 'resourceType',
              target: 'dbType',
              hidden: { vm: true },
              resetOnSourceChange: true,
            },
          ],
        }}
      />
    </div>
  );
};
`;

const AdvancedSearchLinkedDemo = () => {
  const [submittedValues, setSubmittedValues] = React.useState<Record<string, unknown>>({});

  const filteredRows = React.useMemo(() => {
    return [
      {
        id: '1',
        name: 'Web Server',
        cloudProvider: 'aliyun',
        resourceType: 'vm',
        vmRegion: 'cn-hangzhou',
        status: 'running',
      },
      {
        id: '2',
        name: 'App Server',
        cloudProvider: 'tencent',
        resourceType: 'vm',
        vmRegion: 'ap-guangzhou',
        status: 'stopped',
      },
      {
        id: '3',
        name: 'Main DB',
        cloudProvider: 'aliyun',
        resourceType: 'db',
        dbType: 'polar',
        status: 'running',
      },
      {
        id: '4',
        name: 'Analytics DB',
        cloudProvider: 'tencent',
        resourceType: 'db',
        dbType: 'tdsql',
        status: 'running',
      },
    ].filter((row) => {
      const matchName = !submittedValues.name || row.name.includes(String(submittedValues.name));
      const matchProvider =
        !submittedValues.cloudProvider || row.cloudProvider === submittedValues.cloudProvider;
      const matchType =
        !submittedValues.resourceType || row.resourceType === submittedValues.resourceType;
      const matchRegion = !submittedValues.vmRegion || row.vmRegion === submittedValues.vmRegion;
      const matchDb = !submittedValues.dbType || row.dbType === submittedValues.dbType;
      return matchName && matchProvider && matchType && matchRegion && matchDb;
    });
  }, [submittedValues]);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Space wrap>
        <Tag color="cyan">当前查询参数：{JSON.stringify(submittedValues)}</Tag>
      </Space>
      <ProTable<Record<string, unknown>>
        rowKey="id"
        columns={[
          {
            title: '资源名称',
            dataIndex: 'name',
            search: { type: 'text' },
          },
          {
            title: '云厂商',
            dataIndex: 'cloudProvider',
            search: {
              type: 'select',
              options: [
                { value: 'aliyun', label: '阿里云' },
                { value: 'tencent', label: '腾讯云' },
              ],
            },
            render: (val) =>
              val === 'aliyun' ? <Tag color="orange">阿里云</Tag> : <Tag color="blue">腾讯云</Tag>,
          },
          {
            title: '资源类型',
            dataIndex: 'resourceType',
            search: {
              type: 'select',
              options: [
                { value: 'vm', label: '虚拟机 (VM)' },
                { value: 'db', label: '数据库 (DB)' },
              ],
            },
            render: (val) => (val === 'vm' ? <Tag>虚拟机</Tag> : <Tag>数据库</Tag>),
          },
          {
            title: '可用区',
            dataIndex: 'vmRegion',
            search: {
              type: 'select',
              options: [],
            },
          },
          {
            title: '数据库引擎',
            dataIndex: 'dbType',
            search: {
              type: 'select',
              options: [],
            },
          },
          {
            title: '状态',
            dataIndex: 'status',
            search: false,
            render: (val) =>
              val === 'running' ? <Tag color="green">运行中</Tag> : <Tag color="red">已停止</Tag>,
          },
        ]}
        dataSource={filteredRows}
        headerExtra={<strong>高级表单联动 (多源组合)</strong>}
        searchForm={{
          onSearch: (values) => setSubmittedValues(values),
          onReset: (values) => setSubmittedValues(values),
          dependencies: [
            {
              source: 'cloudProvider',
              target: 'vmRegion',
              optionsMap: {
                aliyun: [
                  { value: 'cn-hangzhou', label: '阿里云-杭州' },
                  { value: 'cn-beijing', label: '阿里云-北京' },
                ],
                tencent: [
                  { value: 'ap-guangzhou', label: '腾讯云-广州' },
                  { value: 'ap-shanghai', label: '腾讯云-上海' },
                ],
              },
              resetOnSourceChange: true,
            },
            {
              source: 'cloudProvider',
              target: 'dbType',
              optionsMap: {
                aliyun: [
                  { value: 'polar', label: 'PolarDB' },
                  { value: 'rds', label: 'RDS MySQL' },
                ],
                tencent: [
                  { value: 'tdsql', label: 'TDSQL' },
                  { value: 'cynos', label: 'CynosDB' },
                ],
              },
              resetOnSourceChange: true,
            },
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
              resetOnSourceChange: true,
            },
          ],
        }}
      />
    </div>
  );
};

export const 高级搜索联动: Story = {
  render: () => <AdvancedSearchLinkedDemo />,
  parameters: {
    docs: {
      source: {
        code: advancedSearchLinkedCode,
      },
    },
  },
};
