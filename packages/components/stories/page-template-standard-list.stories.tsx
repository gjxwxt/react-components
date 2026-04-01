import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProPageHeader } from '../src/pro-page-header';
import { ProTable } from '../src/pro-table';
import { SearchForm } from '../src/search-form';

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
  { id: '4', name: '安全巡检任务', owner: '赵敏', status: '进行中' },
];

const meta = {
  title: '页面模板/标准列表页',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const 标准列表页: Story = {
  render: () => {
    const [queryValues, setQueryValues] = React.useState<Record<string, unknown>>({});
    const [current, setCurrent] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(10);

    const filteredRows = React.useMemo(() => {
      const keyword = String(queryValues.keyword ?? '')
        .trim()
        .toLowerCase();
      const status = String(queryValues.status ?? '');

      return rows.filter((item) => {
        const matchKeyword =
          !keyword ||
          item.id.toLowerCase().includes(keyword) ||
          item.name.toLowerCase().includes(keyword) ||
          item.owner.toLowerCase().includes(keyword);
        const matchStatus = !status || item.status === status;
        return matchKeyword && matchStatus;
      });
    }, [queryValues]);

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          padding: 16,
          background: '#f5f7fa',
          minHeight: '100vh',
        }}
      >
        <ProPageHeader
          title="任务列表"
          subTitle="页面模板 / 标准列表页"
          extra={
            <Space>
              <ProButton>导出</ProButton>
              <ProButton type="primary">新建任务</ProButton>
            </Space>
          }
        />

        <ProCard shadow="never">
          <SearchForm
            collapsible
            stripEmptyValues
            columns={3}
            labelAlign="right"
            fields={[
              {
                type: 'text',
                name: 'keyword',
                label: '关键词',
                placeholder: '任务编号 / 名称 / 负责人',
              },
              {
                type: 'select',
                name: 'status',
                label: '状态',
                placeholder: '请选择状态',
                options: [
                  { label: '进行中', value: '进行中' },
                  { label: '待验收', value: '待验收' },
                  { label: '已完成', value: '已完成' },
                ],
              },
              { type: 'date', name: 'date', label: '日期', placeholder: '请选择日期' },
              {
                type: 'dateRange',
                name: 'dateRange',
                label: '计划区间',
                placeholder: '请选择计划区间',
              },
              {
                type: 'select',
                name: 'priority',
                label: '优先级',
                placeholder: '请选择优先级',
                options: [
                  { label: '高', value: '高' },
                  { label: '中', value: '中' },
                  { label: '低', value: '低' },
                ],
              },
              { type: 'text', name: 'owner', label: '负责人', placeholder: '请输入负责人' },
            ]}
            onSearch={(values) => {
              setCurrent(1);
              setQueryValues(values);
            }}
            onReset={(values) => {
              setCurrent(1);
              setQueryValues(values);
            }}
          />
        </ProCard>

        <ProTable<Row>
          rowKey="id"
          columns={[
            { key: 'name', title: '任务名称', dataIndex: 'name' },
            { key: 'owner', title: '负责人', dataIndex: 'owner' },
            { key: 'status', title: '状态', dataIndex: 'status' },
          ]}
          dataSource={filteredRows}
          toolbar={
            <Space>
              <ProButton dashed>批量处理</ProButton>
              <ProButton>批量导出</ProButton>
            </Space>
          }
          batchActions={[
            {
              key: 'batch-assign',
              label: '批量分派',
              type: 'dashed',
              disabled: (context) => context.selectedCount === 0,
              onClick: () => undefined,
            },
          ]}
          rowSelection={{}}
          showRefresh
          showColumnSetting
          columnPersistenceKey="page-template-standard-list-columns"
          pagination={{ current, pageSize, total: filteredRows.length }}
          onPageChange={(page, size) => {
            setCurrent(page);
            setPageSize(size);
          }}
          onPageSizeChange={(page, size) => {
            setCurrent(page);
            setPageSize(size);
          }}
        />
      </div>
    );
  },
};
