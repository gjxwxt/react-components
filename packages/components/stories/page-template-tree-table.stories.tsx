import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProPageHeader } from '../src/pro-page-header';
import { ProTable } from '../src/pro-table';
import { SearchForm } from '../src/search-form';
import { TreeFilter } from '../src/tree-filter';

type Row = {
  id: string;
  name: string;
  owner: string;
  domain: string;
  status: string;
};

const treeData = [
  {
    title: '业务域',
    value: 'domain',
    key: 'domain',
    children: [
      { title: '运维域', value: 'ops', key: 'ops' },
      { title: '安全域', value: 'security', key: 'security' },
      { title: '数据域', value: 'data', key: 'data' },
    ],
  },
];

const rows: Row[] = [
  { id: '1', name: '主机巡检任务', owner: '陈舟', domain: 'ops', status: '运行中' },
  { id: '2', name: '权限审计任务', owner: '李青', domain: 'security', status: '待处理' },
  { id: '3', name: '指标治理任务', owner: '王宁', domain: 'data', status: '已完成' },
  { id: '4', name: '机房巡检任务', owner: '赵敏', domain: 'ops', status: '已完成' },
];

const meta = {
  title: '页面模板/左树右表页',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const 左树右表页: Story = {
  render: () => {
    const [treeValue, setTreeValue] = React.useState<string>('ops');
    const [queryValues, setQueryValues] = React.useState<Record<string, unknown>>({});

    const filteredRows = React.useMemo(() => {
      const keyword = String(queryValues.keyword ?? '').trim().toLowerCase();
      return rows.filter((item) => {
        const matchTree = item.domain === treeValue;
        const matchKeyword =
          !keyword || item.name.toLowerCase().includes(keyword) || item.owner.toLowerCase().includes(keyword);
        return matchTree && matchKeyword;
      });
    }, [queryValues, treeValue]);

    return (
      <div style={{ display: 'grid', gap: 16, padding: 16, background: '#f5f7fa', minHeight: '100vh' }}>
        <ProPageHeader
          title="资源目录"
          subTitle="页面模板 / 左树右表页"
          extra={<Tag color="blue">当前节点：{treeValue}</Tag>}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '280px minmax(0, 1fr)', gap: 16 }}>
          <ProCard header="业务域筛选" shadow="never">
            <TreeFilter
              treeData={treeData}
              value={treeValue}
              onChange={(next) => setTreeValue(String(next))}
              style={{ width: '100%' }}
            />
          </ProCard>

          <div style={{ display: 'grid', gap: 12 }}>
            <ProCard shadow="never">
              <SearchForm
                fields={[{ type: 'text', name: 'keyword', label: '关键词', placeholder: '任务名称 / 负责人' }]}
                onSearch={(values) => setQueryValues(values)}
                onReset={(values) => setQueryValues(values)}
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
                  <ProButton>导出</ProButton>
                </Space>
              }
              showRefresh
              showColumnSetting
              pagination={{ current: 1, pageSize: 10, total: filteredRows.length }}
            />
          </div>
        </div>
      </div>
    );
  },
};
