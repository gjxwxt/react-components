import React from 'react';

export const demoTexts = {
  'zh-CN': {
    // Header
    refresh: '刷新',
    messageCenter: '消息中心',
    // Sidebar Group Labels
    groupWorkbench: '组件工作台',
    groupAssets: '资产与工具',
    // Sidebar Item Labels
    menuMixedLab: '混合演练工位',
    menuRegression: '回归场景',
    menuProForm: 'ProForm 演示',
    menuDynamicForm: 'DynamicForm 演示',
    menuProTable: 'ProTable 演示',
    menuIcons: '图标验证',
    menuWorkflow: '流程引擎（预留）',
    menuSettings: '系统设置（预留）',
    // Page Meta
    pageMixedTitle: '组件工位总览',
    pageMixedSubTitle: '左侧导航 + 右侧业务内容，模拟企业后台主框架。',
    pageIconsTitle: '图标资产验证',
    pageIconsSubTitle: '用于快速校验图标渲染、命名与样式表现。',
    pageRegressionTitle: '组件回归场景',
    pageRegressionSubTitle: '聚焦组件联动与关键交互路径的稳定性验收。',
    pageProFormTitle: 'ProForm 二开演示',
    pageProFormSubTitle: '展示配置驱动、条件联动和统一操作区的表单能力。',
    pageDynamicFormTitle: 'DynamicForm 二开演示',
    pageDynamicFormSubTitle: '展示动态行编排、行级联动、只读回放与 ref 编排能力。',
    pageProTableTitle: 'ProTable 二开演示',
    pageProTableSubTitle: '展示查询联动、工具栏能力、列配置与分页协同。',
  },
  'en-US': {
    refresh: 'Refresh',
    messageCenter: 'Message Center',
    groupWorkbench: 'Workbench',
    groupAssets: 'Assets & Tools',
    menuMixedLab: 'Mixed Training',
    menuRegression: 'Regression',
    menuProForm: 'ProForm Demo',
    menuDynamicForm: 'DynamicForm Demo',
    menuProTable: 'ProTable Demo',
    menuIcons: 'Icon Assets',
    menuWorkflow: 'Workflow (Reserved)',
    menuSettings: 'System Settings (Reserved)',
    pageMixedTitle: 'Component Workbench',
    pageMixedSubTitle: 'Sidebar + Main content, simulating enterprise shell.',
    pageIconsTitle: 'Icon Asset Verification',
    pageIconsSubTitle: 'Quickly verify icon rendering, naming and styles.',
    pageRegressionTitle: 'Regression Scenarios',
    pageRegressionSubTitle: 'Focus on component interaction and stability.',
    pageProFormTitle: 'ProForm Lab',
    pageProFormSubTitle: 'Configuration-driven forms with unified actions.',
    pageDynamicFormTitle: 'DynamicForm Lab',
    pageDynamicFormSubTitle: 'Dynamic row orchestration and ref management.',
    pageProTableTitle: 'ProTable Lab',
    pageProTableSubTitle: 'Query linkage, toolbar, column settings and paging.',
  },
} as const;

export type DemoLocaleKey = keyof typeof demoTexts;

export interface DemoI18nContextProps {
  locale: DemoLocaleKey;
  setLocale: (l: DemoLocaleKey) => void;
  t: typeof demoTexts['zh-CN'] | typeof demoTexts['en-US'];
}

export const DemoI18nContext = React.createContext<DemoI18nContextProps>({
  locale: 'zh-CN',
  setLocale: () => {},
  t: demoTexts['zh-CN'],
});

export const useDemoI18n = () => React.useContext(DemoI18nContext);
