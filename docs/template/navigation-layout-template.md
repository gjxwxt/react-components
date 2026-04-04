# SideBar + ProNavigation + ProPageHeader 页面级导航模板

更新时间：2026-04-01

## 1. 组合定位

`SideBar + ProNavigation + ProPageHeader` 是 React 组件库面向企业级中后台工作台、资源中心、运营后台等场景的页面级导航模板。

这类页面的关键不在单个导航组件，而在完整的信息架构：

1. `SideBar` 承载一级或结构化导航入口。
2. `ProNavigation` 承载顶部导航与全局动作区。
3. `ProPageHeader` 承载当前页面标题、返回语义和页面级操作区。

## 2. 适用场景

推荐场景：

1. 工作台、平台首页、资源中心、配置中心等页面级导航场景。
2. 同时需要左侧导航、顶部导航和页面头部的中后台系统。
3. 希望把导航布局沉淀为可推广模板，而不是让业务自行拼壳子。

不推荐场景：

1. 页面结构极轻，不需要完整导航外壳。
2. 只是单页内容展示，不存在明显的导航结构。
3. 业务应用已有稳定壳子，不适合重复造壳。

## 3. 组件职责边界

### 3.1 SideBar 负责什么

1. 承载左侧结构化导航。
2. 管理折叠、选中和主题化视觉基线。
3. 提供系统级一级导航或分组导航入口。

### 3.2 ProNavigation 负责什么

1. 承载顶部菜单和动作区。
2. 提供用户、搜索、告警、刷新等顶部能力入口。
3. 作为系统级导航补充层，而不是页面内容本身。

### 3.3 ProPageHeader 负责什么

1. 承载当前页面标题、副标题和返回语义。
2. 承载与当前页面强相关的操作区。
3. 作为内容区和导航区之间的页面级语义分层。

### 3.4 页面容器负责什么

1. 统一维护导航选中态、折叠态和当前页面状态。
2. 决定当前展示哪个内容模块。
3. 编排页面级数据和页面级动作。

## 4. 标准状态流

推荐状态流如下：

1. 用户点击左侧导航或顶部导航。
2. 页面容器更新当前 `selectedKey / activeKey / pageTitle`。
3. `ProPageHeader` 根据当前页面上下文更新标题、副标题和操作区。
4. 内容区根据当前导航状态渲染对应模块。

## 5. 标准示例代码

```tsx
import React from 'react';
import { DashboardOutlined, DeploymentUnitOutlined, SettingOutlined } from '@ant-design/icons';
import { Space, Tag } from 'antd';

import {
  ProButton,
  ProCard,
  ProConfigProvider,
  ProNavigation,
  ProPageHeader,
  SideBar,
} from '@cvicse/react-components';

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

export const NavigationLayoutTemplate = () => {
  const [selectedKey, setSelectedKey] = React.useState('workflow-approval');
  const [collapsed, setCollapsed] = React.useState(false);
  const [activeKey, setActiveKey] = React.useState('/assets/overview');
  const [themeKey, setThemeKey] = React.useState<'light' | 'dark' | 'brand'>('light');

  return (
    <ProConfigProvider themeKey={themeKey}>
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
          }}
        >
          <SideBar
            title="资源中心"
            icon={<DashboardOutlined />}
            items={sideItems}
            selectedKey={selectedKey}
            collapsed={collapsed}
            menuProps={{ defaultOpenKeys: ['workflow'] }}
            onSelect={setSelectedKey}
            onCollapsedChange={setCollapsed}
          />

          <div style={{ display: 'grid', gap: 16, padding: 16 }}>
            <ProPageHeader
              title="审批流程"
              subTitle="页面级导航模板"
              extra={
                <Space>
                  <Tag color="blue">当前顶部：{activeKey}</Tag>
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
              <ProCard header="流程概览">当前左侧导航：{selectedKey}</ProCard>
              <ProCard header="待处理任务">12 条待处理流程任务</ProCard>
              <ProCard header="风险提醒">2 条流程配置告警</ProCard>
            </div>
          </div>
        </div>
      </div>
    </ProConfigProvider>
  );
};
```

## 6. 常见误用

1. 左侧导航、顶部导航、页面头部各自维护一套脱节状态。
2. 把业务内容直接塞进导航组件内部。
3. 页面头部和导航选择态没有统一来源，导致标题和当前页面不一致。

## 7. Storybook 对应入口

建议配套页面级 story：

1. `页面模板/页面级导航页`

可参考已有组件级 story：

1. `packages/components/stories/side-bar.stories.tsx`
2. `packages/components/stories/pro-navigation.stories.tsx`
3. `packages/components/stories/pro-page-header.stories.tsx`

## 8. 关联文档

1. `docs/enterprise-page-template-index.md`
2. `docs/react-component-library-execution-tasklist.md`
3. `docs/template/page-detail-edit-template.md`
