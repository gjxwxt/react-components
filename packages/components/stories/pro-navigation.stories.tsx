import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { DashboardOutlined, DeploymentUnitOutlined, HomeOutlined, SettingOutlined } from '@ant-design/icons';
import { Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProNavigation } from '../src/pro-navigation';
import { ProPageHeader } from '../src/pro-page-header';

const meta = {
  title: '导航/ProNavigation-顶部导航',
  component: ProNavigation,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  args: {
    activeKey: '/assets/overview',
    userName: '管理员',
    data: [
      { title: '首页', url: '/home', icon: <HomeOutlined /> },
      {
        title: '资产中心',
        url: '/assets',
        icon: <DashboardOutlined />,
        children: [
          { title: '资源总览', url: '/assets/overview' },
          { title: '实例列表', url: '/assets/list' },
        ],
      },
      { title: '流程引擎', url: '/flow', icon: <DeploymentUnitOutlined /> },
    ],
  },
} satisfies Meta<typeof ProNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 页面级导航模板: Story = {
  name: '页面级导航模板',
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: () => {
    const [activeKey, setActiveKey] = React.useState('/assets/overview');

    return (
      <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
        <ProNavigation
          activeKey={activeKey}
          userName="管理员"
          data={[
            { title: '首页', url: '/home', icon: <HomeOutlined /> },
            {
              title: '资产中心',
              url: '/assets',
              icon: <DashboardOutlined />,
              children: [
                { title: '资源总览', url: '/assets/overview' },
                { title: '实例列表', url: '/assets/list' },
              ],
            },
            { title: '流程引擎', url: '/flow', icon: <DeploymentUnitOutlined /> },
            { title: '系统配置', url: '/setting', icon: <SettingOutlined /> },
          ]}
          buttonConfig={{
            showAlertButton: true,
            showSearchButton: true,
            showRefreshButton: true,
            showDivider: true,
            showUserInfo: true,
            showSwitchButton: true,
            showLogoutButton: true,
          }}
          onSelect={({ key }) => setActiveKey(String(key))}
          onAlert={() => console.log('alert')}
          onSearch={() => console.log('search')}
          onRefresh={() => console.log('refresh')}
          onUserInfo={() => console.log('user-info')}
          onSwitch={() => console.log('switch')}
          onLogout={() => console.log('logout')}
          onHouse={() => console.log('house')}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
          <ProPageHeader
            title="资产总览"
            subTitle="页面模板 / 顶部导航页"
            extra={
              <Space>
                <Tag color="blue">当前导航：{activeKey}</Tag>
                <Tag color="green">顶部导航 + 内容区</Tag>
                <ProButton type="primary">新建资产</ProButton>
              </Space>
            }
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
            {[
              { title: '资源总量', value: '1,248', hint: '覆盖 6 个业务域' },
              { title: '在线实例', value: '326', hint: '同步状态正常' },
              { title: '待处理事项', value: '18', hint: '含 3 条高优先级' },
            ].map((item) => (
              <ProCard key={item.title} header={item.title} shadow="never" bodyStyle={{ minHeight: 96 }}>
                <div style={{ display: 'grid', gap: 8 }}>
                  <div style={{ fontSize: 32, fontWeight: 600, lineHeight: 1 }}>{item.value}</div>
                  <div style={{ color: '#8c8c8c' }}>{item.hint}</div>
                </div>
              </ProCard>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
            <ProCard header="导航模板说明" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
              <div style={{ lineHeight: 1.8, color: '#4b5563' }}>
                顶部导航适合作为平台主入口，适合承载跨模块菜单、全局搜索、用户区与系统操作。
              </div>
              <div style={{ lineHeight: 1.8, color: '#4b5563' }}>
                这个模板把导航、页头和内容看板放在同一个页面里，方便业务方直接理解组件的落位方式。
              </div>
            </ProCard>
            <ProCard header="常用动作" shadow="never" bodyStyle={{ display: 'grid', gap: 12 }}>
              {['查看告警', '全局搜索', '页面刷新', '系统切换', '退出登录'].map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: '#f8fafc',
                  }}
                >
                  <span>{item}</span>
                  <Tag color="default">可扩展</Tag>
                </div>
              ))}
            </ProCard>
          </div>
        </div>
      </div>
    );
  },
};

export const 基础示例: Story = {};

export const 带操作区: Story = {
  args: {
    buttonConfig: {
      showAlertButton: true,
      showSearchButton: true,
      showRefreshButton: true,
      showDivider: true,
      showUserInfo: true,
      showSwitchButton: true,
      showLogoutButton: true,
    },
  },
  render: (args) => <ProNavigation {...args} />,
};
