import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DashboardOutlined, DeploymentUnitOutlined, SettingOutlined } from '@ant-design/icons';
import { Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProNavigation } from '../src/pro-navigation';
import { ProPageHeader } from '../src/pro-page-header';
import { SideBar } from '../src/side-bar';

const sideItems = [
  { key: 'dashboard', icon: <DashboardOutlined />, label: '总览工作台' },
  {
    key: 'workflow',
    icon: <DeploymentUnitOutlined />,
    label: '流程引擎',
    children: [
      { key: 'workflow-approval', label: '审批流程' },
      { key: 'workflow-state', label: '状态机配置' },
    ],
  },
  { key: 'setting', icon: <SettingOutlined />, label: '系统配置' },
];

const topNav = [
  { title: '首页', url: '/home' },
  {
    title: '资产中心',
    url: '/assets',
    children: [
      { title: '资源总览', url: '/assets/overview' },
      { title: '实例列表', url: '/assets/list' },
    ],
  },
  { title: '流程引擎', url: '/workflow' },
];

const meta = {
  title: '页面模板/页面级导航页',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const 页面级导航页: Story = {
  render: () => {
    const [selectedKey, setSelectedKey] = React.useState('workflow-approval');
    const [collapsed, setCollapsed] = React.useState(false);
    const [activeKey, setActiveKey] = React.useState('/assets/overview');

    return (
      <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', minHeight: '100vh', background: '#f5f7fa' }}>
        <ProNavigation
          data={topNav}
          activeKey={activeKey}
          userName="管理员"
          buttonConfig={{
            showAlertButton: true,
            showSearchButton: true,
            showRefreshButton: true,
            showDivider: true,
            showUserInfo: true,
            showSwitchButton: true,
          }}
          onSelect={({ key }) => setActiveKey(String(key))}
        />

        <div style={{ display: 'grid', gridTemplateColumns: `${collapsed ? 81.6 : 220}px minmax(0, 1fr)`, transition: 'grid-template-columns 200ms cubic-bezier(0.4, 0, 0.2, 1)' }}>
          <SideBar
            title="资源中心"
            icon={<DashboardOutlined />}
            items={sideItems}
            selectedKey={selectedKey}
            collapsed={collapsed}
            defaultOpenKeys={['workflow']}
            onSelect={setSelectedKey}
            onCollapsedChange={setCollapsed}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
            <ProPageHeader
              title="审批流程"
              subTitle="页面模板 / 页面级导航页"
              extra={
                <Space>
                  <Tag color="blue">顶部：{activeKey}</Tag>
                  <Tag color="green">左侧：{selectedKey}</Tag>
                  <ProButton type="primary">新建流程</ProButton>
                </Space>
              }
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16, transition: 'grid-template-columns 200ms cubic-bezier(0.4, 0, 0.2, 1)' }}>
              <ProCard header="流程概览">当前左侧导航：{selectedKey}</ProCard>
              <ProCard header="待处理任务">12 条待处理流程任务</ProCard>
              <ProCard header="风险提醒">2 条流程配置告警</ProCard>
            </div>
          </div>
        </div>
      </div>
    );
  },
};
