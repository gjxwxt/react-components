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

const navigationThemeVariables = [
  {
    key: '--cvicse-theme-navigation-bg',
    label: '导航背景',
    description: '控制导航栏整体背景色。',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-navigation-text',
    label: '导航文字',
    description: '控制默认菜单文字色。',
    initialValue: '#33383d',
  },
  {
    key: '--cvicse-theme-navigation-icon',
    label: '导航图标',
    description: '控制右侧动作区图标颜色。',
    initialValue: '#64696e',
  },
  {
    key: '--cvicse-theme-navigation-active-text',
    label: '导航激活文字',
    description: '控制选中菜单项文字色。',
    initialValue: '#1171ff',
  },
  {
    key: '--cvicse-theme-navigation-divider',
    label: '导航分割线',
    description: '控制动作区分割符颜色。',
    initialValue: '#526077',
  },
  {
    key: '--cvicse-theme-navigation-menu-text',
    label: '菜单默认文字',
    description: '控制左侧菜单默认文字色。',
    initialValue: '#33383d',
  },
  {
    key: '--cvicse-theme-navigation-menu-hover-text',
    label: '菜单 Hover 文字',
    description: '控制左侧菜单 hover 文字色。',
    initialValue: '#1171ff',
  },
  {
    key: '--cvicse-theme-navigation-menu-hover-bg',
    label: '菜单 Hover 背景',
    description: '控制左侧菜单 hover 背景色。',
    initialValue: 'transparent',
  },
  {
    key: '--cvicse-theme-navigation-menu-selected-text',
    label: '菜单选中文字',
    description: '控制左侧菜单选中文字色。',
    initialValue: '#1171ff',
  },
  {
    key: '--cvicse-theme-navigation-menu-selected-indicator',
    label: '菜单选中下划线',
    description: '控制选中菜单项底部指示线颜色，品牌主题建议与选中文字一致。',
    initialValue: '#1171ff',
  },
  {
    key: '--cvicse-theme-navigation-menu-selected-bg',
    label: '菜单选中背景',
    description: '控制左侧菜单选中背景色。',
    initialValue: 'transparent',
  },
  {
    key: '--cvicse-theme-navigation-menu-disabled-text',
    label: '菜单禁用文字',
    description: '控制左侧菜单禁用文字色。',
    initialValue: '#c5cacf',
  },
  {
    key: '--cvicse-theme-navigation-menu-disabled-bg',
    label: '菜单禁用背景',
    description: '控制左侧菜单禁用背景色。',
    initialValue: 'transparent',
  },
  {
    key: '--cvicse-theme-navigation-action-text',
    label: '动作按钮默认文字',
    description: '控制右侧动作按钮默认文字/图标色。',
    initialValue: '#64696e',
  },
  {
    key: '--cvicse-theme-navigation-action-hover-text',
    label: '动作按钮 Hover 文字',
    description: '控制右侧动作按钮 hover 文字/图标色。',
    initialValue: '#1171ff',
  },
  {
    key: '--cvicse-theme-navigation-action-hover-bg',
    label: '动作按钮 Hover 背景',
    description: '控制右侧动作按钮 hover 背景色。',
    initialValue: 'transparent',
  },
  {
    key: '--cvicse-theme-navigation-action-active-text',
    label: '动作按钮 Active 文字',
    description: '控制右侧动作按钮按下态文字/图标色。',
    initialValue: '#64696e',
  },
  {
    key: '--cvicse-theme-navigation-action-active-bg',
    label: '动作按钮 Active 背景',
    description: '控制右侧动作按钮按下态背景色。',
    initialValue: '#f0f7ff',
  },
  {
    key: '--cvicse-theme-navigation-action-disabled-text',
    label: '动作按钮禁用文字',
    description: '控制右侧动作按钮禁用文字/图标色。',
    initialValue: '#c5cacf',
  },
  {
    key: '--cvicse-theme-navigation-action-disabled-bg',
    label: '动作按钮禁用背景',
    description: '控制右侧动作按钮禁用背景色。',
    initialValue: 'transparent',
  },
];

const navigationThemePresetVariables: Record<'light' | 'dark' | 'brand', Record<string, string>> = {
  light: {
    '--cvicse-theme-navigation-bg': '#ffffff',
    '--cvicse-theme-navigation-text': '#33383d',
    '--cvicse-theme-navigation-icon': '#64696e',
    '--cvicse-theme-navigation-active-text': '#1171ff',
    '--cvicse-theme-navigation-divider': '#526077',
    '--cvicse-theme-navigation-menu-text': '#33383d',
    '--cvicse-theme-navigation-menu-hover-text': '#1171ff',
    '--cvicse-theme-navigation-menu-hover-bg': 'transparent',
    '--cvicse-theme-navigation-menu-selected-text': '#1171ff',
    '--cvicse-theme-navigation-menu-selected-indicator': '#1171ff',
    '--cvicse-theme-navigation-menu-selected-bg': 'transparent',
    '--cvicse-theme-navigation-menu-disabled-text': '#c5cacf',
    '--cvicse-theme-navigation-menu-disabled-bg': 'transparent',
    '--cvicse-theme-navigation-action-text': '#64696e',
    '--cvicse-theme-navigation-action-hover-text': '#1171ff',
    '--cvicse-theme-navigation-action-hover-bg': 'transparent',
    '--cvicse-theme-navigation-action-active-text': '#64696e',
    '--cvicse-theme-navigation-action-active-bg': '#f0f7ff',
    '--cvicse-theme-navigation-action-disabled-text': '#c5cacf',
    '--cvicse-theme-navigation-action-disabled-bg': 'transparent',
  },
  dark: {
    '--cvicse-theme-navigation-bg': '#1d2129',
    '--cvicse-theme-navigation-text': '#ffffff',
    '--cvicse-theme-navigation-icon': '#ffffff',
    '--cvicse-theme-navigation-active-text': '#69acff',
    '--cvicse-theme-navigation-divider': '#e6e7e8',
    '--cvicse-theme-navigation-menu-text': '#ffffff',
    '--cvicse-theme-navigation-menu-hover-text': '#69acff',
    '--cvicse-theme-navigation-menu-hover-bg': 'transparent',
    '--cvicse-theme-navigation-menu-selected-text': '#69acff',
    '--cvicse-theme-navigation-menu-selected-indicator': '#69acff',
    '--cvicse-theme-navigation-menu-selected-bg': 'transparent',
    '--cvicse-theme-navigation-menu-disabled-text': '#6e7891',
    '--cvicse-theme-navigation-menu-disabled-bg': 'transparent',
    '--cvicse-theme-navigation-action-text': '#ffffff',
    '--cvicse-theme-navigation-action-hover-text': '#69acff',
    '--cvicse-theme-navigation-action-hover-bg': 'transparent',
    '--cvicse-theme-navigation-action-active-text': '#ffffff',
    '--cvicse-theme-navigation-action-active-bg': 'rgba(255, 255, 255, 0.18)',
    '--cvicse-theme-navigation-action-disabled-text': '#6e7891',
    '--cvicse-theme-navigation-action-disabled-bg': 'transparent',
  },
  brand: {
    '--cvicse-theme-navigation-bg': '#1171ff',
    '--cvicse-theme-navigation-text': '#c9e4ff',
    '--cvicse-theme-navigation-icon': '#ffffff',
    '--cvicse-theme-navigation-active-text': '#ffffff',
    '--cvicse-theme-navigation-divider': '#e6e7e8',
    '--cvicse-theme-navigation-menu-text': '#c9e4ff',
    '--cvicse-theme-navigation-menu-hover-text': '#ffffff',
    '--cvicse-theme-navigation-menu-hover-bg': 'transparent',
    '--cvicse-theme-navigation-menu-selected-text': '#ffffff',
    '--cvicse-theme-navigation-menu-selected-indicator': '#ffffff',
    '--cvicse-theme-navigation-menu-selected-bg': 'transparent',
    '--cvicse-theme-navigation-menu-disabled-text': 'rgba(255, 255, 255, 0.45)',
    '--cvicse-theme-navigation-menu-disabled-bg': 'transparent',
    '--cvicse-theme-navigation-action-text': '#ffffff',
    '--cvicse-theme-navigation-action-hover-text': '#ffffff',
    '--cvicse-theme-navigation-action-hover-bg': 'transparent',
    '--cvicse-theme-navigation-action-active-text': '#ffffff',
    '--cvicse-theme-navigation-action-active-bg': 'rgba(255, 255, 255, 0.24)',
    '--cvicse-theme-navigation-action-disabled-text': 'rgba(255, 255, 255, 0.45)',
    '--cvicse-theme-navigation-action-disabled-bg': 'transparent',
  },
};

const getNavigationThemeValues = (
  themeKey: 'light' | 'dark' | 'brand',
): Record<string, string> => ({ ...navigationThemePresetVariables[themeKey] });

const HEX_COLOR_PATTERN = /^#([\da-fA-F]{3}|[\da-fA-F]{6})$/;

const isHexColorValue = (value: string): boolean => HEX_COLOR_PATTERN.test(value);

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
            { key: 'alert', type: 'alert', onClick: () => setLastAction('查看告警') },
            { key: 'house', type: 'house', onClick: () => setLastAction('进入首页') },
            { key: 'search', type: 'search', onClick: () => setLastAction('打开搜索') },
            { key: 'bell', type: 'bell', onClick: () => setLastAction('查看消息') },
            { key: 'refresh', type: 'refresh', onClick: () => setLastAction('刷新页面') },
            { key: 'full', type: 'fullScreen' },
            { key: 'theme', type: 'theme' },
            { key: 'divider', type: 'divider' },
            { key: 'switch', type: 'switch', onClick: () => setLastAction('系统切换') },
            {
              key: 'export',
              icon: <DownloadOutlined />,
              label: '导出',
              onClick: () => setLastAction('导出数据'),
            },
            { key: 'logout', type: 'logout', onClick: () => setLastAction('退出登录') },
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
    { key: 'export', icon: <DownloadOutlined />, label: '导出', onClick: () => {} },
    { key: 'logout', type: 'logout' },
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

export const 主题自定义指南: Story = {
  name: '主题自定义指南（业务接入）',
  render: () => {
    const [activeKey, setActiveKey] = React.useState('/assets/overview');
    const [themeKey, setThemeKey] = React.useState<'light' | 'dark' | 'brand'>('light');
    const [overrideScope, setOverrideScope] = React.useState<'global' | 'local'>('local');
    const [cssVariableValues, setCssVariableValues] = React.useState<Record<string, string>>(() =>
      getNavigationThemeValues('light'),
    );

    React.useEffect(() => {
      setCssVariableValues(getNavigationThemeValues(themeKey));
    }, [themeKey]);

    const updateVariable = (key: string, nextValue: string) => {
      setCssVariableValues((prev) => ({
        ...prev,
        [key]: nextValue,
      }));
    };

    const globalCssVariables =
      overrideScope === 'global' ? (cssVariableValues as Record<`--${string}`, string>) : undefined;
    const localStyle =
      overrideScope === 'local' ? (cssVariableValues as unknown as React.CSSProperties) : undefined;

    const snippet = `<ProConfigProvider
  themeKey="${themeKey}"
  cssVariables={${JSON.stringify(globalCssVariables ?? {}, null, 2)}}
>
  <div style={${JSON.stringify(localStyle ?? {}, null, 2)}}>
    <ProNavigation data={menus} />
  </div>
</ProConfigProvider>`;

    return (
      <div style={{ display: 'grid', gap: 16, padding: 16 }}>
        <ProConfigProvider themeKey={themeKey} cssVariables={globalCssVariables}>
          <div style={{ display: 'grid', gap: 12, ...(localStyle ?? {}) }}>
            <ProNavigation
              data={defaultMenus}
              activeKey={activeKey}
              onSelect={({ key }) => setActiveKey(String(key))}
              actions={[
                { key: 'search', type: 'search' },
                { key: 'divider', type: 'divider' },
                { key: 'refresh', type: 'refresh' },
              ]}
              user={{
                name: '管理员',
                menuItems: [{ key: 'logout', label: '退出登录', danger: true }],
              }}
            />
            <ProCard header="预览反馈" shadow="never">
              <Tag color="blue">当前菜单：{activeKey}</Tag>
            </ProCard>
          </div>
        </ProConfigProvider>
        <ProCard header="怎么选：antd token 还是导航语义变量">
          <div style={{ display: 'grid', gap: 8 }}>
            <div>
              1. 改 <code>antd token</code>：用于全局基础视觉（主色、字体体系、基础控件风格）。
            </div>
            <div>
              2. 改 <code>--cvicse-theme-navigation-*</code>：用于 ProNavigation
              专属视觉（背景、激活色、图标色）。
            </div>
            <div>
              3. 需要全局统一就用 <code>ProConfigProvider cssVariables</code>
              ，只改单个实例就放外层容器
              <code>style</code>。
            </div>
          </div>
        </ProCard>

        <Space wrap>
          <Tag color="blue">步骤 1：切换预设主题</Tag>
          {(['light', 'dark', 'brand'] as const).map((item) => (
            <ProButton
              key={item}
              type={item === themeKey ? 'primary' : 'default'}
              onClick={() => setThemeKey(item)}
            >
              {item}
            </ProButton>
          ))}
        </Space>

        <Space wrap>
          <Tag color="purple">步骤 2：覆盖范围</Tag>
          <ProButton
            type={overrideScope === 'global' ? 'primary' : 'default'}
            onClick={() => setOverrideScope('global')}
          >
            全局覆盖（推荐）
          </ProButton>
          <ProButton
            type={overrideScope === 'local' ? 'primary' : 'default'}
            onClick={() => setOverrideScope('local')}
          >
            仅当前导航
          </ProButton>
        </Space>

        <ProCard header="ProNavigation 语义变量清单（可直接改）">
          <div style={{ display: 'grid', gap: 8 }}>
            {navigationThemeVariables.map((item) => {
              const variableValue = cssVariableValues[item.key];
              const canUseColorPicker = isHexColorValue(variableValue);

              return (
                <div
                  key={item.key}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(240px, 1.6fr) minmax(200px, 1fr) auto',
                    gap: 12,
                    alignItems: 'center',
                    padding: '8px 10px',
                    border: '1px solid #e5eaf3',
                    borderRadius: 8,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: '#5f6b7a' }}>
                      <code>{item.key}</code>
                    </div>
                    <div style={{ fontSize: 12, color: '#5f6b7a' }}>{item.description}</div>
                  </div>
                  <code>{variableValue}</code>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    {canUseColorPicker ? (
                      <input
                        type="color"
                        value={variableValue}
                        onChange={(e) => updateVariable(item.key, e.currentTarget.value)}
                      />
                    ) : null}
                    <input
                      type="text"
                      value={variableValue}
                      onChange={(e) => updateVariable(item.key, e.currentTarget.value)}
                      style={{
                        width: canUseColorPicker ? 118 : 164,
                        fontFamily: 'monospace',
                        fontSize: 12,
                        padding: '4px 6px',
                        borderRadius: 6,
                        border: '1px solid #d0d7e2',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </ProCard>

        <ProCard header="可复制接入代码">
          <pre
            style={{
              margin: 0,
              padding: 12,
              borderRadius: 8,
              background: '#0f172a',
              color: '#e2e8f0',
              overflowX: 'auto',
              whiteSpace: 'pre',
              fontSize: 12,
              lineHeight: 1.6,
            }}
          >
            {snippet}
          </pre>
        </ProCard>
      </div>
    );
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '760px',
      },
      source: {
        code: `
<ProConfigProvider
  themeKey="light"
  cssVariables={{
    '--cvicse-theme-navigation-bg': '#ffffff',
    '--cvicse-theme-navigation-text': '#33383d',
    '--cvicse-theme-navigation-icon': '#64696e',
    '--cvicse-theme-navigation-active-text': '#1171ff',
    '--cvicse-theme-navigation-divider': '#526077',
    '--cvicse-theme-navigation-menu-hover-bg': 'transparent',
    '--cvicse-theme-navigation-menu-selected-text': '#1171ff',
    '--cvicse-theme-navigation-menu-selected-indicator': '#1171ff',
    '--cvicse-theme-navigation-action-hover-bg': 'transparent',
    '--cvicse-theme-navigation-action-disabled-text': '#c5cacf',
  }}
>
  <ProNavigation data={menus} />
</ProConfigProvider>`,
      },
    },
  },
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

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  render: () => (
    <ProConfigProvider
      sizePreset="adaptive-rem"
      cssVariables={{
        '--cvicse-pro-navigation-min-height': '6rem',
        '--cvicse-pro-navigation-font-size': '1.6rem',
      }}
    >
      <div style={{ display: 'grid', gap: '1.2rem' }}>
        <ProNavigation
          data={defaultMenus}
          actions={[
            { key: 'search', type: 'search' },
            { key: 'refresh', type: 'refresh' },
            { key: 'theme', type: 'theme' },
          ]}
          user={{
            name: '管理员',
            menuItems: [
              { key: 'profile', label: '个人设置' },
              { key: 'logout', label: '退出登录', danger: true },
            ],
          }}
        />
      </div>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProNavigation 的容器高度、整体字号、左右内边距与动作区间距通过组件 alias 统一受控；这里额外覆盖了导航高度和字号，便于观察 Menu 与动作区同步缩放。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-pro-navigation-min-height': '6rem',
    '--cvicse-pro-navigation-font-size': '1.6rem',
  }}
>
  <ProNavigation data={menus} actions={[{ key: 'search', type: 'search' }]} />
</ProConfigProvider>`,
      },
    },
  },
};
