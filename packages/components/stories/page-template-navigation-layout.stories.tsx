import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  DashboardOutlined,
  DeploymentUnitOutlined,
  GlobalOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Dropdown, Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProNavigation } from '../src/pro-navigation';
import { ProPageHeader } from '../src/pro-page-header';
import { SideBar } from '../src/side-bar';
import { zhCN, enUS } from '../src/locale';
import type { ProComponentsLocale } from '../src/locale';

// ─── 页面级文案（模拟业务方自己的 i18n 字典） ─────────────────────────
const pageTexts = {
  'zh-CN': {
    // 顶部导航
    navHome: '首页',
    navAssets: '资产中心',
    navAssetsOverview: '资源总览',
    navAssetsList: '实例列表',
    navWorkflow: '流程引擎',
    // 侧边栏
    sidebarTitle: '资源中心',
    sideDashboard: '总览工作台',
    sideWorkflow: '流程引擎',
    sideApproval: '审批流程',
    sideStateMachine: '状态机配置',
    sideSetting: '系统配置',
    // 页面内容
    pageTitle: '审批流程',
    pageSubTitle: '页面模板 / 页面级导航页',
    labelTop: '顶部',
    labelSide: '左侧',
    btnCreate: '新建流程',
    cardOverview: '流程概览',
    cardOverviewContent: (key: string) => `当前左侧导航：${key}`,
    cardTasks: '待处理任务',
    cardTasksContent: '12 条待处理流程任务',
    cardRisk: '风险提醒',
    cardRiskContent: '2 条流程配置告警',
    userName: '管理员',
  },
  'en-US': {
    navHome: 'Home',
    navAssets: 'Asset Center',
    navAssetsOverview: 'Resource Overview',
    navAssetsList: 'Instance List',
    navWorkflow: 'Workflow Engine',
    sidebarTitle: 'Resource Center',
    sideDashboard: 'Dashboard',
    sideWorkflow: 'Workflow Engine',
    sideApproval: 'Approval Process',
    sideStateMachine: 'State Machine',
    sideSetting: 'System Setting',
    pageTitle: 'Approval Process',
    pageSubTitle: 'Page Template / Navigation Layout',
    labelTop: 'Top',
    labelSide: 'Side',
    btnCreate: 'Create Process',
    cardOverview: 'Overview',
    cardOverviewContent: (key: string) => `Current sidebar: ${key}`,
    cardTasks: 'Pending Tasks',
    cardTasksContent: '12 pending workflow tasks',
    cardRisk: 'Risk Alerts',
    cardRiskContent: '2 config warnings',
    userName: 'Admin',
  },
} as const;

type PageLocaleKey = keyof typeof pageTexts;
const localeOptions: { key: PageLocaleKey; label: string; locale: ProComponentsLocale }[] = [
  { key: 'zh-CN', label: '🇨🇳 中文', locale: zhCN },
  { key: 'en-US', label: '🇺🇸 English', locale: enUS },
];

const layoutThemeVariables = [
  {
    key: '--cvicse-theme-navigation-bg',
    label: '顶部导航背景',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-navigation-active-text',
    label: '顶部导航激活文字',
    initialValue: '#1171ff',
  },
  {
    key: '--cvicse-theme-sidebar-bg',
    label: '侧栏背景',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-selected-text',
    label: '侧栏子菜单选中文字',
    initialValue: '#1171ff',
  },
  {
    key: '--cvicse-card-shadow',
    label: '卡片阴影',
    initialValue: '0 8px 20px rgba(15, 23, 42, 0.12)',
  },
];

const HEX_COLOR_PATTERN = /^#([\da-fA-F]{3}|[\da-fA-F]{6})$/;

const isHexColorValue = (value: string): boolean => HEX_COLOR_PATTERN.test(value);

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
    const [themeKey, setThemeKey] = React.useState<'light' | 'dark' | 'brand'>('light');
    const [currentLocale, setCurrentLocale] = React.useState(enUS);

    const localeKey = (currentLocale.locale ?? 'zh-CN') as PageLocaleKey;
    const t = pageTexts[localeKey] ?? pageTexts['zh-CN'];

    // 根据当前语言动态生成菜单数据
    const topNav = React.useMemo(
      () => [
        { title: t.navHome, url: '/home' },
        {
          title: t.navAssets,
          url: '/assets',
          children: [
            { title: t.navAssetsOverview, url: '/assets/overview' },
            { title: t.navAssetsList, url: '/assets/list' },
          ],
        },
        { title: t.navWorkflow, url: '/workflow' },
      ],
      [t],
    );

    const sideItems = React.useMemo(
      () => [
        { key: 'dashboard', icon: <DashboardOutlined />, label: t.sideDashboard },
        {
          key: 'workflow',
          icon: <DeploymentUnitOutlined />,
          label: t.sideWorkflow,
          children: [
            { key: 'workflow-approval', label: t.sideApproval },
            { key: 'workflow-state', label: t.sideStateMachine },
          ],
        },
        { key: 'setting', icon: <SettingOutlined />, label: t.sideSetting },
      ],
      [t],
    );

    return (
      <ProConfigProvider locale={currentLocale} themeKey={themeKey}>
        <div
          style={{
            display: 'grid',
            gridTemplateRows: 'auto 1fr',
            minHeight: '100vh',
            background: '#f5f7fa',
          }}
        >
          <ProNavigation
            data={topNav}
            activeKey={activeKey}
            currentThemeKey={themeKey}
            actions={[
              { key: 'search', type: 'search' },
              { key: 'refresh', type: 'refresh' },
              { key: 'theme', type: 'theme' },
            ]}
            themeOptions={[
              { key: 'light', label: localeKey === 'zh-CN' ? '浅色' : 'Light' },
              { key: 'dark', label: localeKey === 'zh-CN' ? '深色' : 'Dark' },
              { key: 'brand', label: localeKey === 'zh-CN' ? '品牌' : 'Brand' },
            ]}
            onThemeChange={(nextTheme) => setThemeKey(nextTheme as 'light' | 'dark' | 'brand')}
            user={{
              name: t.userName,
              menuItems: [
                {
                  key: 'change-password',
                  label: localeKey === 'zh-CN' ? '修改密码' : 'Change Password',
                },
                {
                  key: 'logout',
                  label: localeKey === 'zh-CN' ? '退出登录' : 'Logout',
                  danger: true,
                },
              ],
            }}
            rightExtra={
              <Dropdown
                menu={{
                  items: localeOptions.map((opt) => ({
                    key: opt.key,
                    label: opt.label,
                    style:
                      localeKey === opt.key
                        ? { fontWeight: 600, color: '#1677ff', backgroundColor: '#e6f4ff' }
                        : undefined,
                  })),
                  onClick: ({ key }) => {
                    const target = localeOptions.find((opt) => opt.key === key);
                    if (target) {
                      setCurrentLocale(target.locale);
                    }
                  },
                }}
                trigger={['click']}
                placement="bottomRight"
              >
                <ProButton type="text" size="small" icon={<GlobalOutlined />}>
                  {localeKey}
                </ProButton>
              </Dropdown>
            }
            onSelect={({ key }) => setActiveKey(String(key))}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `${collapsed ? 81.6 : 220}px minmax(0, 1fr)`,
              transition: 'grid-template-columns 200ms cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <SideBar
              title={t.sidebarTitle}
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
                title={t.pageTitle}
                subTitle={t.pageSubTitle}
                extra={
                  <Space>
                    <Tag color="blue">
                      {t.labelTop}：{activeKey}
                    </Tag>
                    <Tag color="green">
                      {t.labelSide}：{selectedKey}
                    </Tag>
                    <Tag color="purple">🌐 {localeKey}</Tag>
                    <ProButton type="primary">{t.btnCreate}</ProButton>
                  </Space>
                }
              />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 16,
                  transition: 'grid-template-columns 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <ProCard header={t.cardOverview}>{t.cardOverviewContent(selectedKey)}</ProCard>
                <ProCard header={t.cardTasks}>{t.cardTasksContent}</ProCard>
                <ProCard header={t.cardRisk}>{t.cardRiskContent}</ProCard>
              </div>
            </div>
          </div>
        </div>
      </ProConfigProvider>
    );
  },
};

export const 主题联动指南: Story = {
  name: '主题联动指南（整页）',
  render: () => {
    const [selectedKey, setSelectedKey] = React.useState('workflow-approval');
    const [collapsed, setCollapsed] = React.useState(false);
    const [activeKey, setActiveKey] = React.useState('/assets/overview');
    const [themeKey, setThemeKey] = React.useState<'light' | 'dark' | 'brand'>('light');
    const [cssVariableValues, setCssVariableValues] = React.useState<Record<string, string>>(() =>
      Object.fromEntries(layoutThemeVariables.map((item) => [item.key, item.initialValue])),
    );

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

    const updateVariable = (key: string, nextValue: string) => {
      setCssVariableValues((prev) => ({
        ...prev,
        [key]: nextValue,
      }));
    };

    const snippet = `<ProConfigProvider
  themeKey="${themeKey}"
  cssVariables={${JSON.stringify(cssVariableValues, null, 2)}}
>
  <NavigationLayoutPage />
</ProConfigProvider>`;

    return (
      <div style={{ display: 'grid', gap: 16, padding: 16 }}>
        <ProCard header="整页联动变量（Navigation + SideBar + Card）" shadow="never">
          <div style={{ display: 'grid', gap: 8 }}>
            <div>
              这里展示的是页面模板联动：业务方只改一处 <code>cssVariables</code>
              ，即可同时影响顶部导航、左侧导航和内容卡片。
            </div>
            <div>
              推荐先用主题预设（<code>themeKey</code>），再按页面风格微调语义变量。
            </div>
          </div>
        </ProCard>

        <Space wrap>
          <Tag color="blue">切换主题预设</Tag>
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

        <ProCard header="联动变量清单（全局覆盖）" shadow="never">
          <div style={{ display: 'grid', gap: 8 }}>
            {layoutThemeVariables.map((item) => {
              const variableValue = cssVariableValues[item.key];
              const canUseColorPicker = isHexColorValue(variableValue);

              return (
                <div
                  key={item.key}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(240px, 1.5fr) minmax(220px, 1fr) auto',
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
                        width: canUseColorPicker ? 118 : 220,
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

        <ProConfigProvider
          themeKey={themeKey}
          cssVariables={cssVariableValues as Record<`--${string}`, string>}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateRows: 'auto 1fr',
              minHeight: 520,
              background: '#f5f7fa',
              border: '1px solid #e5eaf3',
              borderRadius: 12,
              overflow: 'hidden',
            }}
          >
            <ProNavigation
              data={topNav}
              activeKey={activeKey}
              currentThemeKey={themeKey}
              actions={[
                { key: 'search', type: 'search' },
                { key: 'refresh', type: 'refresh' },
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
              }}
              onSelect={({ key }) => setActiveKey(String(key))}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `${collapsed ? 81.6 : 220}px minmax(0, 1fr)`,
                transition: 'grid-template-columns 200ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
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
                  subTitle="主题联动演示页"
                  extra={
                    <Space>
                      <Tag color="blue">顶部：{activeKey}</Tag>
                      <Tag color="green">左侧：{selectedKey}</Tag>
                      <ProButton type="primary">新建流程</ProButton>
                    </Space>
                  }
                />
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: 16,
                  }}
                >
                  <ProCard shadow="always" header="流程概览">
                    当前左侧导航：{selectedKey}
                  </ProCard>
                  <ProCard shadow="always" header="待处理任务">
                    12 条待处理流程任务
                  </ProCard>
                  <ProCard shadow="always" header="风险提醒">
                    2 条流程配置告警
                  </ProCard>
                </div>
              </div>
            </div>
          </div>
        </ProConfigProvider>

        <ProCard header="可复制接入代码" shadow="never">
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
        height: '980px',
      },
      source: {
        code: `
<ProConfigProvider
  themeKey="light"
  cssVariables={{
    '--cvicse-theme-navigation-bg': '#ffffff',
    '--cvicse-theme-navigation-active-text': '#1171ff',
    '--cvicse-theme-sidebar-bg': '#ffffff',
    '--cvicse-theme-sidebar-menu-child-selected-text': '#1171ff',
    '--cvicse-card-shadow': '0 8px 20px rgba(15, 23, 42, 0.12)',
  }}
>
  <NavigationLayoutPage />
</ProConfigProvider>`,
      },
    },
  },
};
