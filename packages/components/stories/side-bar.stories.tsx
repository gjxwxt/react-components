import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { DashboardOutlined, DeploymentUnitOutlined, SettingOutlined } from '@ant-design/icons';

import { SideBar } from '../src/side-bar';

const items = [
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
  { key: 'security', icon: <SettingOutlined />, label: '安全策略' },
];

const themedItems = [
  { key: 'app', icon: <DashboardOutlined />, label: '应用管理' },
  {
    key: 'flow',
    icon: <DeploymentUnitOutlined />,
    label: '流程引擎',
    children: [
      { key: 'flow-center', label: '流程中心' },
      { key: 'flow-monitor', label: '流程监控' },
    ],
  },
  { key: 'setting', icon: <SettingOutlined />, label: '策略配置', disabled: true },
];

const meta = {
  title: '导航/SideBar-侧边栏',
  component: SideBar,
  parameters: {
    layout: 'padded',
    docs: {
      story: {
        inline: false,
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SideBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  name: '基础用法',
  args: {
    title: '场景导航',
    icon: <DashboardOutlined />,
    items,
  },
};

export const Controlled: Story = {
  name: '受控模式',
  args: {
    items,
    title: '受控侧栏',
    menuProps: {
      defaultOpenKeys: ['workflow'],
    },
  },
  render: (args) => {
    const [selectedKey, setSelectedKey] = React.useState('workflow-approval');
    const [collapsed, setCollapsed] = React.useState(false);

    return (
      <SideBar
        {...args}
        selectedKey={selectedKey}
        collapsed={collapsed}
        onSelect={setSelectedKey}
        onCollapsedChange={setCollapsed}
      />
    );
  },
};

export const InteractionRegression: Story = {
  name: '交互回归',
  args: {
    items,
    title: '企业导航',
    icon: <DeploymentUnitOutlined />,
  },
  render: (args) => {
    const [selectedKey, setSelectedKey] = React.useState('workflow-state');
    const [collapsed, setCollapsed] = React.useState(false);

    return (
      <SideBar
        {...args}
        selectedKey={selectedKey}
        collapsed={collapsed}
        menuProps={{ defaultOpenKeys: ['workflow'] }}
        onSelect={setSelectedKey}
        onCollapsedChange={setCollapsed}
        footerRender={({ collapsed: isCollapsed, toggle }) => (
          <button type="button" onClick={toggle} style={{ width: '100%', height: 28 }}>
            {isCollapsed ? '展开导航' : '收起导航'}
          </button>
        )}
      />
    );
  },
};

export const ThemePresets: Story = {
  name: '主题预设',
  args: {
    items: [],
  },
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(220px, 1fr))', gap: 16 }}>
        <SideBar title="品牌蓝主题" icon={<DashboardOutlined />} items={themedItems} theme="brand" />
        <SideBar title="深色主题" icon={<DashboardOutlined />} items={themedItems} theme="dark" />
        <SideBar title="浅色主题" icon={<DashboardOutlined />} items={themedItems} theme="light" />
      </div>
    );
  },
};
