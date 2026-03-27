import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProForm } from '../src/pro-form';
import { ProTable } from '../src/pro-table';

type Row = {
  id: string;
  name: string;
  owner: string;
  status: string;
};

const columns = [
  { key: 'name', title: '任务名称', dataIndex: 'name' as const },
  { key: 'owner', title: '负责人', dataIndex: 'owner' as const },
  { key: 'status', title: '状态', dataIndex: 'status' as const },
];

const dataSource: Row[] = [
  { id: '1', name: '审批流程引擎改造', owner: '陈舟', status: '进行中' },
  { id: '2', name: '指标看板升级', owner: '李青', status: '待验收' },
  { id: '3', name: '资源同步任务', owner: '王宁', status: '已完成' },
];

const meta = {
  title: '数据展示/ProTable-表格',
  component: ProTable<Row>,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProTable<Row>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  name: '基础用法',
  args: {
    columns,
    dataSource,
    headerExtra: <strong>ProTable Basic</strong>,
    pagination: { current: 1, pageSize: 10, total: dataSource.length },
  },
};

export const ControlledPagination: Story = {
  name: '受控分页',
  args: {
    columns,
    dataSource,
  },
  render: () => {
    const [current, setCurrent] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(2);

    return (
      <ProTable<Row>
        columns={columns}
        dataSource={dataSource}
        headerExtra={<strong>Controlled Pagination</strong>}
        pagination={{ current, pageSize, total: dataSource.length }}
        onPageChange={(page, size) => {
          setCurrent(page);
          setPageSize(size);
        }}
        onPageSizeChange={(page, size) => {
          setCurrent(page);
          setPageSize(size);
        }}
      />
    );
  },
};

export const ControlledVisibleColumns: Story = {
  name: '受控列设置',
  args: {
    columns,
    dataSource,
  },
  render: () => {
    const [visibleColumnKeys, setVisibleColumnKeys] = React.useState<string[]>([
      'name',
      'owner',
      'status',
    ]);

    return (
      <ProTable<Row>
        columns={columns}
        dataSource={dataSource}
        headerExtra={
          <strong>Controlled Visible Columns: {visibleColumnKeys.join(', ')}</strong>
        }
        showColumnSetting
        visibleColumnKeys={visibleColumnKeys}
        onVisibleColumnKeysChange={setVisibleColumnKeys}
      />
    );
  },
};

export const SearchToolbarAndPersistence: Story = {
  name: '查询区与工具栏联动',
  args: {
    columns,
    dataSource,
  },
  render: () => {
    const [keyword, setKeyword] = React.useState('');
    const [visibleColumnKeys, setVisibleColumnKeys] = React.useState<string[]>([
      'name',
      'owner',
      'status',
    ]);

    const filteredRows = dataSource.filter((item) => {
      const q = keyword.trim().toLowerCase();
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.owner.toLowerCase().includes(q)
      );
    });

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <ProForm
          showFootButton={false}
          initialValues={{ keyword: '' }}
          fields={[
            {
              name: 'keyword',
              label: '关键词',
              type: 'input',
              placeholder: '任务编号 / 名称 / 负责人',
              style: { width: 360 },
            },
          ]}
          operation={
            <Space>
              <ProButton type="primary">查询</ProButton>
            </Space>
          }
          onValuesChange={(values) => {
            setKeyword(String(values.keyword ?? ''));
          }}
        />

        <ProTable<Row>
          columns={columns}
          dataSource={filteredRows}
          headerExtra={<strong>Search + Toolbar + Persistence</strong>}
          search={<Tag color="blue">当前关键词：{keyword || '无'}</Tag>}
          toolbar={
            <Space>
              <ProButton dashed>批量操作</ProButton>
              <ProButton>导出</ProButton>
            </Space>
          }
          columnPersistenceKey="storybook-pro-table-columns"
          rowSelection={{}}
          batchActions={[
            {
              key: 'batch-upgrade',
              label: '批量升级',
              type: 'dashed',
              disabled: (context) => context.selectedRowKeys.length === 0,
              onClick: () => undefined,
            },
          ]}
          visibleColumnKeys={visibleColumnKeys}
          onVisibleColumnKeysChange={setVisibleColumnKeys}
          pagination={{ current: 1, pageSize: 5, total: filteredRows.length }}
        />
      </div>
    );
  },
};

export const PaginationAndBatchContext: Story = {
  name: '分页与批量上下文',
  args: {
    columns,
    dataSource,
  },
  render: () => {
    const [selectedRowKeys, setSelectedRowKeys] = React.useState<React.Key[]>(['1']);
    const [current, setCurrent] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(2);
    const [status, setStatus] = React.useState('已选 1 条，等待批量操作');

    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <Tag color="green">{status}</Tag>

        <ProTable<Row>
          columns={columns}
          dataSource={dataSource}
          rowKey="id"
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => {
              setSelectedRowKeys(keys);
              setStatus(`当前选中 ${keys.length} 条`);
            },
          }}
          batchActions={[
            {
              key: 'clear',
              label: '清空选择',
              onClick: (context) => {
                context.clearSelection();
                setStatus(`批量上下文：${context.selectedCount} 条已触发清空`);
              },
            },
            {
              key: 'refresh',
              label: '触发刷新',
              type: 'dashed',
              onClick: (context) => {
                context.refresh();
                setStatus(`刷新当前第 ${current} 页，页大小 ${pageSize}`);
              },
            },
          ]}
          onRefresh={() => setStatus(`刷新动作已触发，当前第 ${current} 页`)}
          pagination={{ current, pageSize, total: dataSource.length, showSizeChanger: true }}
          onPageChange={(nextPage, nextPageSize) => {
            setCurrent(nextPage);
            setPageSize(nextPageSize);
            setStatus(`切到第 ${nextPage} 页，每页 ${nextPageSize} 条`);
          }}
          onPageSizeChange={(nextPage, nextPageSize) => {
            setCurrent(nextPage);
            setPageSize(nextPageSize);
            setStatus(`切换页大小为 ${nextPageSize}，当前第 ${nextPage} 页`);
          }}
        />
      </div>
    );
  },
};

export const EdgeCases: Story = {
  name: '边界场景',
  args: {
    columns: [
      ...columns,
      {
        key: 'longText',
        title: '长文本列',
        dataIndex: 'name',
        ellipsis: true,
        render: (_, row) => `${row.name} - this is a long text used for layout stress test in edge cases.`,
      },
    ],
    dataSource,
    showRefresh: true,
    showColumnSetting: true,
    pagination: { current: 1, pageSize: 2, total: dataSource.length, showSizeChanger: true },
  },
};
