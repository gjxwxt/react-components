import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { DashboardOutlined, DeploymentUnitOutlined, SettingOutlined } from '@ant-design/icons';
import { Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProPageHeader } from '../src/pro-page-header';
import { SideBar } from '../src/side-bar';
import { createObjectTypeDetail } from './story-type-detail';

const sideBarItemDetail = createObjectTypeDetail({
  name: 'SideBarItem',
  fields: [
    { name: 'key', type: 'string', description: '菜单项唯一标识。' },
    { name: 'label', type: 'ReactNode', description: '菜单项文本。' },
    { name: 'icon', type: 'ReactNode', optional: true, description: '菜单项图标。' },
    { name: 'children', type: 'SideBarItem[]', optional: true, description: '子菜单配置。' },
    { name: 'disabled', type: 'boolean', optional: true, description: '是否禁用。' },
    { name: 'type', type: "'group' | 'divider'", optional: true, description: '菜单项类型。' },
  ],
});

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
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      description: '侧边栏菜单项配置。',
      table: {
        type: {
          summary: 'SideBarItem[]',
          detail: sideBarItemDetail,
        },
      },
    },
  },
  args: {
    items: [],
  },
} satisfies Meta<typeof SideBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 平台工作台模板: Story = {
  name: '平台工作台模板',
  render: () => {
    const [selectedKey, setSelectedKey] = React.useState('workflow-approval');
    const [collapsed, setCollapsed] = React.useState(false);

    return (
      <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `${collapsed ? 81.6 : 220}px minmax(0, 1fr)`,
            minHeight: '100vh',
            transition: 'grid-template-columns 200ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <SideBar
            title="资源中心"
            icon={<DashboardOutlined />}
            items={items}
            selectedKey={selectedKey}
            collapsed={collapsed}
            defaultOpenKeys={['workflow']}
            onSelect={setSelectedKey}
            onCollapsedChange={setCollapsed}
            footerRender={({ collapsed: isCollapsed, toggle }) => (
              <ProButton block type="text" size="small" onClick={toggle}>
                {isCollapsed ? '展开导航' : '收起导航'}
              </ProButton>
            )}
          />

          <div
            style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16, minWidth: 0 }}
          >
            <ProPageHeader
              title="平台工作台"
              subTitle="页面模板 / 左侧导航壳子"
              extra={
                <Space>
                  <Tag color="blue">选中节点：{selectedKey}</Tag>
                  <ProButton type="primary">新建任务</ProButton>
                </Space>
              }
            />

            <div
              style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}
            >
              {[
                { title: '运行中流程', value: '128', hint: '覆盖 4 个业务域' },
                { title: '今日待处理', value: '24', hint: '审批 / 配置 / 发布' },
                { title: '告警提醒', value: '6', hint: '2 条高优先级风险' },
              ].map((item) => (
                <ProCard key={item.title} header={item.title} shadow="never">
                  <div style={{ fontSize: 32, fontWeight: 600 }}>{item.value}</div>
                  <div style={{ color: '#8c8c8c' }}>{item.hint}</div>
                </ProCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [collapsed, setCollapsed] = useState(false);
const [selectedKey, setSelectedKey] = useState('home');

<div style={{ display: 'grid', gridTemplateColumns: \`\${collapsed ? 82 : 220}px 1fr\`, minHeight: '100vh' }}>
  <SideBar
    title="管理后台"
    items={menuItems}
    collapsed={collapsed}
    selectedKey={selectedKey}
    onSelect={setSelectedKey}
    onCollapsedChange={setCollapsed}
  />
  <main>主体内容...</main>
</div>`,
      },
    },
  },
};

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
    defaultOpenKeys: ['workflow'],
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
  parameters: {
    docs: {
      source: {
        code: `
const [selectedKey, setSelectedKey] = useState('workflow-approval');
const [collapsed, setCollapsed] = useState(false);

<SideBar
  items={items}
  selectedKey={selectedKey}
  collapsed={collapsed}
  onSelect={setSelectedKey}
  onCollapsedChange={setCollapsed}
/>`,
      },
    },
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
        defaultOpenKeys={['workflow']}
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
  parameters: {
    docs: {
      source: {
        code: `
<SideBar
  items={items}
  defaultOpenKeys={['workflow']}
  footerRender={({ collapsed, toggle }) => (
    <button type="button" onClick={toggle}>
      {collapsed ? '展开导航' : '收起导航'}
    </button>
  )}
/>`,
      },
    },
  },
};

export const ThemePresets: Story = {
  name: '主题预设',
  render: () => {
    const [themeKey, setThemeKey] = React.useState<'brand' | 'dark' | 'light'>('brand');

    return (
      <ProConfigProvider themeKey={themeKey}>
        <div
          style={{
            display: 'grid',
            gap: 16,
            padding: 16,
          }}
        >
          <Space wrap>
            <Tag color="blue">当前主题：{themeKey}</Tag>
            {(['brand', 'dark', 'light'] as const).map((item) => (
              <ProButton
                key={item}
                type={item === themeKey ? 'primary' : 'default'}
                onClick={() => setThemeKey(item)}
              >
                {item}
              </ProButton>
            ))}
          </Space>
          <div style={{ maxWidth: 280 }}>
            <SideBar title="主题预设侧栏" icon={<DashboardOutlined />} items={themedItems} />
          </div>
        </div>
      </ProConfigProvider>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [themeKey, setThemeKey] = useState<'brand' | 'dark' | 'light'>('brand');

<ProConfigProvider themeKey={themeKey}>
  <SideBar items={items} />
</ProConfigProvider>`,
      },
    },
  },
};

export const CustomFooter: Story = {
  name: '自定义底部动作',
  render: () => {
    const [collapsed, setCollapsed] = React.useState(false);
    return (
      <div style={{ height: 400 }}>
        <SideBar
          title="自定义侧栏"
          items={items}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          footerRender={({ collapsed: isCollapsed, toggle }) => (
            <div
              onClick={toggle}
              style={{
                padding: 12,
                textAlign: 'center',
                cursor: 'pointer',
                background: 'rgba(0,0,0,0.05)',
                color: '#666',
              }}
            >
              {isCollapsed ? '展开' : '点击此处收起侧边栏'}
            </div>
          )}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<SideBar
  footerRender={({ collapsed, toggle }) => (
    <div onClick={toggle}>
      {collapsed ? '展开' : '收起'}
    </div>
  )}
/>`,
      },
    },
  },
};
