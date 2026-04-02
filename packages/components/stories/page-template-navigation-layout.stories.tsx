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
    const sideBarTheme = themeKey === 'dark' ? 'dark' : themeKey === 'brand' ? 'brand' : 'light';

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
              theme={sideBarTheme}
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
