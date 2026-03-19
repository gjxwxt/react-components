import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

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
  title: 'Components/ProTable',
  component: ProTable<Row>,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProTable<Row>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    columns,
    dataSource,
    headerExtra: <strong>ProTable Basic</strong>,
    pagination: { current: 1, pageSize: 10, total: dataSource.length },
  },
};

export const ControlledPagination: Story = {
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
  args: {
    columns,
    dataSource,
  },
  render: () => {
    const [visibleColumnKeys, setVisibleColumnKeys] = React.useState<string[]>(['name', 'owner', 'status']);

    return (
      <ProTable<Row>
        columns={columns}
        dataSource={dataSource}
        headerExtra={<strong>Controlled Visible Columns: {visibleColumnKeys.join(', ')}</strong>}
        showColumnSetting
        visibleColumnKeys={visibleColumnKeys}
        onVisibleColumnKeysChange={setVisibleColumnKeys}
      />
    );
  },
};

export const EdgeCases: Story = {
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
