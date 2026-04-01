import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space, Tag, Tooltip } from 'antd';
import {
  ReloadOutlined,
  PlusOutlined,
  SettingOutlined,
  ClusterOutlined,
  FolderOpenOutlined,
  SafetyOutlined,
  BuildOutlined,
  DeploymentUnitOutlined,
  ShareAltOutlined,
} from '@ant-design/icons';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProPageHeader } from '../src/pro-page-header';
import { ProTable } from '../src/pro-table';
import { SearchForm } from '../src/search-form';
import { ProTree } from '../src/pro-tree';

type Row = {
  id: string;
  name: string;
  owner: string;
  domain: string;
  status: string;
};

const treeData = [
  {
    title: '全业务域',
    key: 'all',
    icon: <ClusterOutlined />,
    children: [
      {
        title: '核心业务',
        key: 'core',
        icon: <FolderOpenOutlined />,
        children: [
          { title: '运维域', key: 'ops', icon: <BuildOutlined /> },
          { title: '安全域', key: 'security', icon: <SafetyOutlined /> },
        ],
      },
      {
        title: '支撑业务',
        key: 'support',
        icon: <FolderOpenOutlined />,
        children: [
          { title: '数据域', key: 'data', icon: <DeploymentUnitOutlined /> },
          { title: '网络域', key: 'network', icon: <ShareAltOutlined /> },
        ],
      },
    ],
  },
];

const rows: Row[] = [
  { id: '1', name: '主机巡检任务', owner: '陈舟', domain: 'ops', status: '运行中' },
  { id: '2', name: '权限审计任务', owner: '李青', domain: 'security', status: '待处理' },
  { id: '3', name: '指标治理任务', owner: '王宁', domain: 'data', status: '已完成' },
  { id: '4', name: '机房巡检任务', owner: '赵敏', domain: 'ops', status: '已完成' },
  { id: '5', name: '流量分析巡查', owner: '张三', domain: 'network', status: '进行中' },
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
      const keyword = String(queryValues.keyword ?? '')
        .trim()
        .toLowerCase();
      return rows.filter((item) => {
        const matchTree = item.domain === treeValue || treeValue === 'all';
        const matchKeyword =
          !keyword ||
          item.name.toLowerCase().includes(keyword) ||
          item.owner.toLowerCase().includes(keyword);
        return matchTree && matchKeyword;
      });
    }, [queryValues, treeValue]);

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          padding: '16px 16px 0 16px',
          background: '#f5f7fa',
          height: '100vh',
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        <ProPageHeader
          title="资源目录"
          subTitle="页面模板 / 左树右表页"
          extra={<Tag color="blue">当前节点：{treeValue}</Tag>}
        />

        <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
          <ProCard
            header="业务域筛选"
            shadow="never"
            bodyStyle={{
              padding: '0 0 8px 0',
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              minHeight: 0,
            }}
            style={{ width: 300, height: '100%', display: 'flex', flexDirection: 'column' }}
            extra={<ProButton type="text" size="small" icon={<SettingOutlined />} />}
          >
            <ProTree
              treeData={treeData}
              selectedKeys={[treeValue]}
              onSelect={(keys) => setTreeValue(String(keys[0] || 'all'))}
              panel={false}
              showSearch={{
                placeholder: '检索业务域...',
              }}
              toolbar={
                <Space size={4}>
                  <Tooltip title="新增根节点">
                    <ProButton type="text" size="small" icon={<PlusOutlined />} />
                  </Tooltip>
                  <Tooltip title="刷新列表">
                    <ProButton type="text" size="small" icon={<ReloadOutlined />} />
                  </Tooltip>
                </Space>
              }
              defaultExpandedKeys={['all', 'core', 'support']}
              blockNode
              style={{ flex: 1, padding: '0 8px' }}
              treeHeight={560}
              showIcon
            />
          </ProCard>

          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              minWidth: 0,
              overflowY: 'auto',
            }}
          >
            <ProCard shadow="never">
              <SearchForm
                fields={[
                  {
                    type: 'text',
                    name: 'keyword',
                    label: '关键词',
                    placeholder: '任务名称 / 负责人',
                  },
                ]}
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
                  <ProButton>导出数据</ProButton>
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
