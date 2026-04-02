import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import {
  DashboardOutlined,
  DeploymentUnitOutlined,
  DownloadOutlined,
  GlobalOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import { Dropdown, Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProConfigProvider } from '../src/pro-config-provider';
import { zhCN, enUS } from '../src/locale';
import { ProNavigation } from '../src/pro-navigation';
import type { ProNavigationProps } from '../src/pro-navigation';
import { createObjectTypeDetail } from './story-type-detail';

const defaultMenus = [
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
];

const proNavigationMenuItemDetail = createObjectTypeDetail({
  name: 'ProNavigationMenuItem',
  fields: [
    { name: 'title', type: 'string', description: '菜单名称。' },
    { name: 'url', type: 'string', description: '菜单唯一标识 / 跳转地址。' },
    {
      name: 'icon',
      type: 'ReactNode',
      optional: true,
      description: '菜单图标；现在推荐直接传图标组件。',
    },
    { name: 'disabled', type: 'boolean', optional: true, description: '是否禁用当前菜单。' },
    {
      name: 'children',
      type: 'ProNavigationMenuItem[]',
      optional: true,
      description: '二级菜单配置。',
    },
  ],
  notes: [
    '顶部导航会按 data 递归渲染，适合 1 到 2 层导航逻辑。',
    'url 也是 antd Menu 的 key，建议保持全局唯一。',
  ],
  example: [
    'const menus: ProNavigationMenuItem[] = [',
    "  { title: '首页', url: '/home', icon: <HomeOutlined /> },",
    "  { title: '系统设置', url: '/settings', children: [...] },",
    '];',
  ],
});

const proNavigationActionItemDetail = createObjectTypeDetail({
  name: 'ProNavigationActionItem',
  fields: [
    { name: 'key', type: 'string', description: '动作项唯一标识。' },
    {
      name: 'type',
      type: "'alert' | 'house' | 'search' | 'bell' | 'refresh' | 'fullScreen' | 'switch' | 'logout' | 'theme' | 'divider' | 'custom'",
      optional: true,
      description: '内置动作类型；常见按钮可直接声明，不必每次手写。',
    },
    {
      name: 'icon',
      type: 'ReactNode',
      optional: true,
      description: '自定义图标；type=custom 时通常会配合它使用。',
    },
    { name: 'label', type: 'ReactNode', optional: true, description: '按钮文本或自定义节点。' },
    { name: 'disabled', type: 'boolean', optional: true, description: '是否禁用。' },
    { name: 'danger', type: 'boolean', optional: true, description: '是否展示危险态。' },
    {
      name: 'onClick',
      type: '() => void',
      optional: true,
      description: '点击回调；不同按钮的行为由业务自行接管。',
    },
  ],
  notes: [
    '推荐优先用 actions 配置右侧操作区，内置类型（如 search, bell, fullScreen）自带逻辑。',
    '当需要高度定制时，可以使用 type: "custom" 并配合 icon/label。',
  ],
  example: [
    'const actions: ProNavigationActionItem[] = [',
    "  { key: 'search', type: 'search', onClick: () => console.log('搜索') },",
    "  { key: 'download', type: 'custom', icon: <DownloadOutlined />, label: '导出报告' },",
    '];',
  ],
});

const proNavigationUserConfigDetail = createObjectTypeDetail({
  name: 'ProNavigationUserConfig',
  fields: [
    { name: 'name', type: 'string', optional: true, description: '用户名展示。' },
    { name: 'icon', type: 'ReactNode', optional: true, description: '头像图标或自定义头像节点。' },
    {
      name: 'menuItems',
      type: '{ key: string; label: ReactNode; icon?: ReactNode; disabled?: boolean; danger?: boolean; onClick?: () => void }[]',
      optional: true,
      description: '头像下拉菜单项；适合“修改密码 / 退出登录”等常见动作。',
    },
    { name: 'onClick', type: '() => void', optional: true, description: '点击头像区域回调。' },
    {
      name: 'onMenuClick',
      type: '(key: string) => void',
      optional: true,
    },
  ],
  notes: [
    '用于展示当前登录用户信息及相关操作（如修改密码、个人中心、退出登录）。',
    'onMenuClick 是一个统一的事件分发器，可以通过 key 来判断具体操作。',
  ],
  example: [
    'user={{',
    "  name: '管理员',",
    '  menuItems: [',
    "    { key: 'profile', label: '个人简历', icon: <UserOutlined /> },",
    "    { key: 'logout', label: '退出登录', icon: <LogoutOutlined />, danger: true },",
    '  ],',
    "  onMenuClick: (key) => console.log('点击了:', key),",
    '}}',
  ],
});

const proNavigationThemeOptionDetail = createObjectTypeDetail({
  name: 'ProNavigationThemeOption',
  fields: [
    { name: 'key', type: "'light' | 'dark' | 'brand' | string", description: '主题唯一标识。' },
    { name: 'label', type: 'ReactNode', description: '主题名称。' },
    { name: 'icon', type: 'ReactNode', optional: true, description: '主题图标。' },
    { name: 'disabled', type: 'boolean', optional: true, description: '是否禁用。' },
  ],
  notes: [
    '主题切换通常由全局 ProConfigProvider 维护状态，本组件仅作为切换触发器。',
    '内置支持 light, dark, brand 三种标准主题色。',
  ],
  example: [
    'const themeOptions: ProNavigationThemeOption[] = [',
    "  { key: 'brand', label: '品牌蓝', icon: <BgColorsOutlined /> },",
    "  { key: 'dark', label: '深色模式' },",
    '];',
  ],
});

const meta = {
  title: '导航/ProNavigation-顶部导航',
  component: ProNavigation,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  args: {
    activeKey: '/assets/overview',
    data: defaultMenus,
  },
  argTypes: {
    leftContent: {
      control: false,
      description: '顶部左侧内容（如品牌图标、系统 Logo）',
    },
    showMenu: {
      control: 'boolean',
      description: '是否显示菜单区（默认 true）',
    },
    data: {
      description: '导航菜单数据',
      table: {
        type: {
          summary: 'ProNavigationMenuItem[]',
          detail: proNavigationMenuItemDetail,
        },
      },
    },
    actions: {
      description: '右侧动作区配置（推荐）',
      table: {
        type: {
          summary: 'ProNavigationActionItem[]',
          detail: proNavigationActionItemDetail,
        },
      },
    },
    user: {
      description: '用户区配置（推荐）',
      table: {
        type: {
          summary: 'ProNavigationUserConfig',
          detail: proNavigationUserConfigDetail,
        },
      },
    },
    themeOptions: {
      description: '主题动作可选项',
      table: {
        type: {
          summary: 'ProNavigationThemeOption[]',
          detail: proNavigationThemeOptionDetail,
        },
      },
    },
  },
} satisfies Meta<typeof ProNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

function BasicDemo(args: ProNavigationProps): React.ReactElement {
  const [activeKey, setActiveKey] = React.useState('/assets/overview');
  return (
    <ProNavigation
      {...args}
      activeKey={activeKey}
      onSelect={({ key }) => setActiveKey(String(key))}
    />
  );
}

export const 基础示例: Story = {
  render: (args) => <BasicDemo {...args} />,
  parameters: {
    docs: {
      source: {
        code: `
const [activeKey, setActiveKey] = useState('/assets/overview');

<ProNavigation
  data={defaultMenus}
  activeKey={activeKey}
  onSelect={({ key }) => setActiveKey(String(key))}
/>;
`,
      },
    },
  },
};

function ActionsDemo(): React.ReactElement {
  const [activeKey, setActiveKey] = React.useState('/assets/overview');
  const [themeKey, setThemeKey] = React.useState<'light' | 'dark' | 'brand'>('light');
  const [localeKey, setLocaleKey] = React.useState<'zh-CN' | 'en-US'>('zh-CN');
  const [lastAction, setLastAction] = React.useState('未触发');

  return (
    <ProConfigProvider locale={localeKey === 'zh-CN' ? zhCN : enUS} themeKey={themeKey}>
      <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
        <ProNavigation
          activeKey={activeKey}
          data={defaultMenus}
          currentThemeKey={themeKey}
          actions={[
            { key: 'alert', type: 'alert' },
            { key: 'house', type: 'house' },
            { key: 'search', type: 'search' },
            { key: 'bell', type: 'bell' },
            { key: 'refresh', type: 'refresh' },
            { key: 'full', type: 'fullScreen' },
            { key: 'theme', type: 'theme' },
            { key: 'divider', type: 'divider' },
            { key: 'switch', type: 'switch' },
            { key: 'logout', type: 'logout' },
            {
              key: 'export',
              icon: <DownloadOutlined />,
              label: '导出',
              onClick: () => setLastAction('导出数据'),
            },
          ]}
          themeOptions={[
            { key: 'light', label: '浅色' },
            { key: 'dark', label: '深色' },
            { key: 'brand', label: '品牌' },
          ]}
          onThemeChange={(nextTheme) => {
            setThemeKey(nextTheme as 'light' | 'dark' | 'brand');
            setLastAction(`切换主题：${nextTheme}`);
          }}
          onAlert={() => setLastAction('查看告警')}
          onHouse={() => setLastAction('进入首页')}
          onSearch={() => setLastAction('打开搜索')}
          onBell={() => setLastAction('查看消息')}
          onRefresh={() => setLastAction('刷新页面')}
          onSwitch={() => setLastAction('系统切换')}
          onLogout={() => setLastAction('退出登录')}
          onFullScreen={() => setLastAction('切换全屏')}
          user={{
            name: '管理员',
            menuItems: [
              { key: 'change-password', label: '修改密码' },
              { key: 'profile', label: '个人中心' },
            ],
            onMenuClick: (key) => setLastAction(`用户菜单：${key}`),
          }}
          rightExtra={
            <Dropdown
              trigger={['click']}
              placement="bottomRight"
              menu={{
                items: [
                  { key: 'zh-CN', label: '🇨🇳 中文' },
                  { key: 'en-US', label: '🇺🇸 English' },
                ],
                onClick: ({ key }) => {
                  setLocaleKey(key as 'zh-CN' | 'en-US');
                  setLastAction(`切换语言：${key}`);
                },
              }}
            >
              <ProButton type="text" size="small" icon={<GlobalOutlined />}>
                {localeKey}
              </ProButton>
            </Dropdown>
          }
          onSelect={({ key }) => setActiveKey(String(key))}
        />

        <div style={{ padding: 16 }}>
          <ProCard header="操作反馈" shadow="never">
            <Space>
              <Tag color="blue">当前菜单：{activeKey}</Tag>
              <Tag color="purple">当前主题：{themeKey}</Tag>
              <Tag color="cyan">当前语言：{localeKey}</Tag>
              <Tag color="green">最近动作：{lastAction}</Tag>
            </Space>
          </ProCard>
        </div>
      </div>
    </ProConfigProvider>
  );
}

export const 可扩展操作区: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        code: `
<ProNavigation
  data={defaultMenus}
  actions={[
    { key: 'alert', type: 'alert' },
    { key: 'house', type: 'house' },
    { key: 'search', type: 'search' },
    { key: 'bell', type: 'bell' },
    { key: 'refresh', type: 'refresh' },
    { key: 'full', type: 'fullScreen' },
    { key: 'theme', type: 'theme' },
    { key: 'divider', type: 'divider' },
    { key: 'switch', type: 'switch' },
    { key: 'logout', type: 'logout' },
    { key: 'export', icon: <DownloadOutlined />, label: '导出', onClick: () => {} },
  ]}
  rightExtra={
    <Dropdown menu={{ items: [{ key: 'zh-CN', label: '🇨🇳 中文' }, { key: 'en-US', label: '🇺🇸 English' }] }}>
      <ProButton type="text" icon={<GlobalOutlined />}>zh-CN</ProButton>
    </Dropdown>
  }
  user={{
    name: '管理员',
    menuItems: [{ key: 'change-password', label: '修改密码' }],
  }}
/>;
`,
      },
    },
  },
  render: () => <ActionsDemo />,
};

function UserThemeDemo(): React.ReactElement {
  const [activeKey, setActiveKey] = React.useState('/assets/overview');
  const [themeKey, setThemeKey] = React.useState<'light' | 'dark' | 'brand'>('light');
  const [lastUserAction, setLastUserAction] = React.useState('未触发');

  return (
    <ProConfigProvider themeKey={themeKey} locale="zh-CN">
      <div
        style={{ minHeight: '100vh', background: 'var(--cvicse-fill-color-extra-light, #f5f7fa)' }}
      >
        <ProNavigation
          activeKey={activeKey}
          data={defaultMenus}
          currentThemeKey={themeKey}
          actions={[
            { key: 'search', type: 'search' },
            { key: 'theme', type: 'theme' },
          ]}
          themeOptions={[
            { key: 'light', label: '浅色' },
            { key: 'dark', label: '深色' },
            { key: 'brand', label: '品牌' },
          ]}
          onThemeChange={(nextTheme) => setThemeKey(nextTheme as 'light' | 'dark' | 'brand')}
          user={{
            name: '管理员',
            menuItems: [
              { key: 'change-password', label: '修改密码' },
              { key: 'logout', label: '退出登录', danger: true },
            ],
            onMenuClick: (key) => setLastUserAction(`用户菜单：${key}`),
          }}
          onSelect={({ key }) => setActiveKey(String(key))}
        />

        <div style={{ padding: 16 }}>
          <ProCard
            header="主题与用户动作"
            shadow="never"
            extra={<ProButton type="primary">新建资产</ProButton>}
          >
            <Space>
              <Tag color="blue">当前主题：{themeKey}</Tag>
              <Tag color="green">{lastUserAction}</Tag>
            </Space>
          </ProCard>
        </div>
      </div>
    </ProConfigProvider>
  );
}

export const 用户菜单与主题切换: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        code: `
const [themeKey, setThemeKey] = useState<'light' | 'dark' | 'brand'>('light');

<ProConfigProvider themeKey={themeKey} locale="zh-CN">
  <ProNavigation
    data={defaultMenus}
    actions={[{ key: 'theme', type: 'theme' }]}
    currentThemeKey={themeKey}
    onThemeChange={(key) => setThemeKey(key as 'light' | 'dark' | 'brand')}
    user={{
      name: '管理员',
      menuItems: [
        { key: 'change-password', label: '修改密码' },
        { key: 'logout', label: '退出登录', danger: true },
      ],
    }}
  />
</ProConfigProvider>;
`,
      },
    },
  },
  render: () => <UserThemeDemo />,
};

function LeftIconActionsDemo(): React.ReactElement {
  return (
    <ProNavigation
      leftContent={
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
          <DeploymentUnitOutlined />
          <span>CVICSE Platform</span>
        </div>
      }
      showMenu={false}
      actions={[
        { key: 'search', type: 'search' },
        { key: 'refresh', type: 'refresh' },
      ]}
      user={{
        name: '管理员',
        menuItems: [
          { key: 'change-password', label: '修改密码' },
          { key: 'logout', label: '退出登录', danger: true },
        ],
      }}
    />
  );
}

export const 左侧图标与右侧动作区: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        code: `
<ProNavigation
  leftContent={<BrandLogo />}
  showMenu={false}
  actions={[
    { key: 'search', type: 'search' },
    { key: 'refresh', type: 'refresh' },
  ]}
  user={{
    name: '管理员',
    menuItems: [
      { key: 'change-password', label: '修改密码' },
      { key: 'logout', label: '退出登录', danger: true },
    ],
  }}
/>;
`,
      },
    },
  },
  render: () => <LeftIconActionsDemo />,
};
