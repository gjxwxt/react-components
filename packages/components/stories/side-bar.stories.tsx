import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import {
  DashboardOutlined,
  DeploymentUnitOutlined,
  SettingOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
} from '@ant-design/icons';
import { Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProConfigProvider, proThemePresets } from '../src/pro-config-provider';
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

const sideBarDimensionsDetail = createObjectTypeDetail({
  name: 'SideBarDimensions',
  fields: [
    {
      name: 'headerMinHeight',
      type: 'number | string',
      optional: true,
      description: '顶部区域最小高度。',
    },
    {
      name: 'footerMinHeight',
      type: 'number | string',
      optional: true,
      description: '底部区域最小高度。',
    },
    {
      name: 'headerPaddingBlock',
      type: 'number | string',
      optional: true,
      description: '顶部区域垂直内边距。',
    },
    {
      name: 'headerPaddingInlineStart',
      type: 'number | string',
      optional: true,
      description: '顶部区域起始侧内边距。',
    },
    {
      name: 'headerPaddingInlineEnd',
      type: 'number | string',
      optional: true,
      description: '顶部区域结束侧内边距。',
    },
    {
      name: 'headerCollapsedPaddingInlineEnd',
      type: 'number | string',
      optional: true,
      description: '折叠态顶部区域结束侧内边距。',
    },
    {
      name: 'headerContentGap',
      type: 'number | string',
      optional: true,
      description: '顶部图标与标题间距。',
    },
    {
      name: 'borderRadius',
      type: 'number | string',
      optional: true,
      description: '侧栏容器圆角。',
    },
    {
      name: 'menuPaddingBlock',
      type: 'number | string',
      optional: true,
      description: '菜单滚动区域垂直内边距。',
    },
    {
      name: 'menuItemHeight',
      type: 'number | string',
      optional: true,
      description: '一级菜单项最小高度。',
    },
    {
      name: 'subMenuItemHeight',
      type: 'number | string',
      optional: true,
      description: '二级菜单项最小高度。',
    },
    {
      name: 'menuFontSize',
      type: 'number | string',
      optional: true,
      description: '一级菜单字体大小。',
    },
    {
      name: 'subMenuFontSize',
      type: 'number | string',
      optional: true,
      description: '二级菜单字体大小。',
    },
    {
      name: 'menuItemBorderRadius',
      type: 'number | string',
      optional: true,
      description: '菜单项圆角。',
    },
    {
      name: 'menuIconSize',
      type: 'number | string',
      optional: true,
      description: '菜单图标尺寸。',
    },
    {
      name: 'menuIconFontSize',
      type: 'number | string',
      optional: true,
      description: '菜单图标字号。',
    },
    {
      name: 'menuIconOffsetInlineStart',
      type: 'number | string',
      optional: true,
      description: '菜单图标起始侧偏移。',
    },
    {
      name: 'menuIconGap',
      type: 'number | string',
      optional: true,
      description: '菜单图标与标题间距。',
    },
    {
      name: 'popupMinInlineSize',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单的最小行内尺寸。',
    },
    {
      name: 'popupMaxInlineSize',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单的最大行内尺寸。',
    },
    {
      name: 'popupBorderRadius',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单面板圆角。',
    },
    {
      name: 'popupMenuItemBorderRadius',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单项圆角。',
    },
    {
      name: 'popupPaddingBlock',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单面板的垂直内边距。',
    },
    {
      name: 'popupPaddingInline',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单面板的水平内边距。',
    },
    {
      name: 'popupMenuIconOffsetInlineStart',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单图标的起始侧偏移。',
    },
    {
      name: 'popupMenuIconGap',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单图标与标题间距。',
    },
    {
      name: 'popupPaddingInlineEnd',
      type: 'number | string',
      optional: true,
      description: '折叠态弹出子菜单项的结束侧内边距。',
    },
    {
      name: 'collapsedTooltipFontSize',
      type: 'number | string',
      optional: true,
      description: '折叠态一级叶子菜单 Tooltip 字号。',
    },
    {
      name: 'collapsedTooltipLineHeight',
      type: 'number | string',
      optional: true,
      description: '折叠态一级叶子菜单 Tooltip 行高。',
    },
    {
      name: 'collapsedTooltipPaddingBlock',
      type: 'number | string',
      optional: true,
      description: '折叠态一级叶子菜单 Tooltip 垂直内边距。',
    },
    {
      name: 'collapsedTooltipPaddingInline',
      type: 'number | string',
      optional: true,
      description: '折叠态一级叶子菜单 Tooltip 水平内边距。',
    },
    {
      name: 'collapsedTooltipMaxInlineSize',
      type: 'number | string',
      optional: true,
      description: '折叠态一级叶子菜单 Tooltip 最大行内尺寸。',
    },
    {
      name: 'submenuIndent',
      type: 'number | string',
      optional: true,
      description: 'inline 模式子菜单缩进。',
    },
    {
      name: 'submenuArrowInlineEnd',
      type: 'number | string',
      optional: true,
      description: '父菜单展开箭头结束侧偏移。',
    },
    {
      name: 'submenuArrowWidth',
      type: 'number | string',
      optional: true,
      description: '父菜单展开箭头容器宽度。',
    },
    {
      name: 'submenuArrowLineWidth',
      type: 'number | string',
      optional: true,
      description: '父菜单展开箭头 SVG 图形尺寸；保留 lineWidth 命名以兼容旧线段实现。',
    },
    {
      name: 'submenuArrowLineHeight',
      type: 'number | string',
      optional: true,
      description:
        '旧线段实现的箭头线段厚度；默认 SVG 箭头不再消费该字段，描边比例由 --cvicse-sidebar-submenu-arrow-stroke-width 控制。',
    },
    {
      name: 'headerIconSize',
      type: 'number | string',
      optional: true,
      description:
        '顶部图标方形尺寸；未单独设置宽高时作为 headerIconWidth/headerIconHeight 的回退。',
    },
    {
      name: 'headerIconWidth',
      type: 'number | string',
      optional: true,
      description: '顶部图标宽度，适合横向品牌 Logo 单独控制比例。',
    },
    {
      name: 'headerIconHeight',
      type: 'number | string',
      optional: true,
      description: '顶部图标高度，适合横向品牌 Logo 单独控制比例。',
    },
    {
      name: 'headerIconFontSize',
      type: 'number | string',
      optional: true,
      description: '顶部图标字号。',
    },
    {
      name: 'collapsedIconWidth',
      type: 'number | string',
      optional: true,
      description:
        '折叠态 icon 容器宽度。不传时回落到 headerIconWidth → headerIconSize → 20px。用于展开/折叠 icon 尺寸不同的场景。',
    },
    {
      name: 'collapsedIconHeight',
      type: 'number | string',
      optional: true,
      description: '折叠态 icon 容器高度。不传时回落到 headerIconHeight → headerIconSize → 20px。',
    },
    { name: 'titleFontSize', type: 'number | string', optional: true, description: '标题字号。' },
    {
      name: 'titleMaxWidth',
      type: 'number | string',
      optional: true,
      description: '标题最大宽度。',
    },
    {
      name: 'footerPaddingInlineStart',
      type: 'number | string',
      optional: true,
      description: '底部内容起始侧内边距。',
    },
    {
      name: 'footerToggleSize',
      type: 'number | string',
      optional: true,
      description: '默认折叠按钮宽度。',
    },
    {
      name: 'footerToggleMinHeight',
      type: 'number | string',
      optional: true,
      description: '默认折叠按钮最小高度。',
    },
    {
      name: 'footerToggleBorderRadius',
      type: 'number | string',
      optional: true,
      description: '默认折叠按钮圆角。',
    },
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

const adaptiveRemSideBarPreviewCssVariables: Record<`--${string}`, string> = {
  '--cvicse-sidebar-width': '22rem',
  '--cvicse-sidebar-collapsed-width': '8.16rem',
  '--cvicse-sidebar-header-min-height': '5.2rem',
  '--cvicse-sidebar-footer-min-height': '4.2rem',
  '--cvicse-sidebar-header-padding-block': '0.8rem',
  '--cvicse-sidebar-header-padding-inline-start': '1rem',
  '--cvicse-sidebar-header-padding-inline-end': '1rem',
  '--cvicse-sidebar-header-collapsed-padding-inline-end': '0.8rem',
  '--cvicse-sidebar-header-content-gap': '0.8rem',
  '--cvicse-sidebar-border-radius': '0.8rem',
  '--cvicse-sidebar-menu-padding-block': '0.8rem',
  '--cvicse-sidebar-menu-item-height': '4rem',
  '--cvicse-sidebar-menu-sub-item-height': '3.6rem',
  '--cvicse-sidebar-menu-font-size': '1.4rem',
  '--cvicse-sidebar-menu-sub-item-font-size': '1.3rem',
  '--cvicse-sidebar-menu-item-margin-inline': '0.4rem',
  '--cvicse-sidebar-menu-item-margin-block': '0.4rem',
  '--cvicse-sidebar-menu-item-border-radius': '0.8rem',
  '--cvicse-sidebar-menu-icon-size': '1.6rem',
  '--cvicse-sidebar-menu-icon-font-size': '1.4rem',
  '--cvicse-sidebar-menu-icon-offset-inline-start': '1.6rem',
  '--cvicse-sidebar-menu-icon-gap': '1.2rem',
  '--cvicse-sidebar-popup-min-inline-size': '17.6rem',
  '--cvicse-sidebar-popup-max-inline-size': 'min(22rem, 24rem, calc(100vw - 3.2rem))',
  '--cvicse-sidebar-popup-border-radius': '0.8rem',
  '--cvicse-sidebar-popup-menu-item-border-radius': '0.8rem',
  '--cvicse-sidebar-popup-padding-block': '0rem',
  '--cvicse-sidebar-popup-padding-inline': '0rem',
  '--cvicse-sidebar-popup-menu-icon-offset-inline-start': '1.2rem',
  '--cvicse-sidebar-popup-menu-icon-gap': '0.8rem',
  '--cvicse-sidebar-popup-padding-inline-end': '1.2rem',
  '--cvicse-sidebar-collapsed-tooltip-font-size': '1.4rem',
  '--cvicse-sidebar-collapsed-tooltip-line-height': '2rem',
  '--cvicse-sidebar-collapsed-tooltip-padding-block': '0.6rem',
  '--cvicse-sidebar-collapsed-tooltip-padding-inline': '0.8rem',
  '--cvicse-sidebar-collapsed-tooltip-max-inline-size': '24rem',
  '--cvicse-sidebar-submenu-indent': '3.2rem',
  '--cvicse-sidebar-submenu-arrow-inline-end': '1.6rem',
  '--cvicse-sidebar-submenu-arrow-width': '1rem',
  '--cvicse-sidebar-submenu-arrow-line-width': '0.6rem',
  '--cvicse-sidebar-header-icon-width': '2rem',
  '--cvicse-sidebar-header-icon-height': '2rem',
  '--cvicse-sidebar-header-icon-font-size': '1.6rem',
  '--cvicse-sidebar-title-font-size': '1.4rem',
  '--cvicse-sidebar-title-max-width': '15.6rem',
  '--cvicse-sidebar-footer-padding-inline-start': '2.8rem',
  '--cvicse-sidebar-footer-toggle-size': '2.4rem',
  '--cvicse-sidebar-footer-toggle-min-height': '2.8rem',
  '--cvicse-sidebar-footer-toggle-border-radius': '0.4rem',
};

const AdaptiveRemPresetStory: React.FC = () => {
  React.useEffect(() => {
    const root = document.documentElement;
    const previousFontSize = root.style.fontSize;
    const previousMarker = root.getAttribute('data-cvicse-adaptive-rem-preview');

    root.style.fontSize = '10px';
    root.setAttribute('data-cvicse-adaptive-rem-preview', 'true');

    return () => {
      root.style.fontSize = previousFontSize;
      if (previousMarker === null) {
        root.removeAttribute('data-cvicse-adaptive-rem-preview');
      } else {
        root.setAttribute('data-cvicse-adaptive-rem-preview', previousMarker);
      }
    };
  }, []);

  return (
    <ProConfigProvider cssVariables={adaptiveRemSideBarPreviewCssVariables}>
      <div style={{ display: 'grid', gap: 12, padding: 16 }}>
        <Space wrap>
          <Tag color="blue">10px 基线 rem 预设</Tag>
          <Tag>仅当前 Story 临时设置 html font-size: 10px</Tag>
        </Space>
        <div style={{ maxWidth: 320 }}>
          <SideBar
            title="自适应尺寸导航"
            icon={<DashboardOutlined />}
            items={items}
            defaultOpenKeys={['workflow']}
          />
        </div>
      </div>
    </ProConfigProvider>
  );
};

const sideBarThemeVariables = [
  {
    key: '--cvicse-theme-sidebar-bg',
    label: '侧栏背景',
    description: '控制侧栏和折叠菜单弹层的整体背景。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#1171ff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-closed-bg',
    label: '父菜单-关闭态背景',
    description: '父菜单在未展开且无子项选中时的背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: 'transparent',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-closed-text',
    label: '父菜单-关闭态文字',
    description: '父菜单在关闭态的文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-hover-bg',
    label: '父菜单-hover背景',
    description: '父菜单 hover 态背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#eaf3ff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-hover-text',
    label: '父菜单-hover文字',
    description: '父菜单 hover 态文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#0050b3',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-open-bg',
    label: '父菜单-展开态背景',
    description: '父菜单展开态（且未命中子菜单选中组合）背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#237cff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-open-text',
    label: '父菜单-展开态文字',
    description: '父菜单展开态文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-child-selected-bg',
    label: '父菜单-子菜单选中态背景',
    description: '父菜单命中“任意子菜单选中态”时的基础背景。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#237cff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-child-selected-text',
    label: '父菜单-子菜单选中态文字',
    description: '父菜单命中“任意子菜单选中态”时的基础文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-child-selected-hover-bg',
    label: '父菜单-子菜单选中-hover背景',
    description: '父菜单命中“子菜单选中”且 hover 时的背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#237cff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-child-selected-hover-text',
    label: '父菜单-子菜单选中-hover文字',
    description: '父菜单命中“子菜单选中”且 hover 时的文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-child-selected-closed-bg',
    label: '父菜单-子菜单选中-关闭态背景',
    description: '父菜单命中“子菜单选中 + 关闭态”时背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#237cff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-child-selected-closed-text',
    label: '父菜单-子菜单选中-关闭态文字',
    description: '父菜单命中“子菜单选中 + 关闭态”时文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-child-selected-open-bg',
    label: '父菜单-子菜单选中-展开态背景',
    description: '父菜单命中“子菜单选中 + 展开态”时背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#237cff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-parent-child-selected-open-text',
    label: '父菜单-子菜单选中-展开态文字',
    description: '父菜单命中“子菜单选中 + 展开态”时文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-bg',
    label: '子菜单-非选中背景',
    description: '子菜单在非选中态（默认）背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: 'transparent',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-text',
    label: '子菜单-非选中文字',
    description: '子菜单在非选中态（默认）文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-hover-bg',
    label: '子菜单-hover背景',
    description: '子菜单 hover 态背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#eaf3ff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-hover-text',
    label: '子菜单-hover文字',
    description: '子菜单 hover 态文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#0050b3',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-selected-bg',
    label: '子菜单-选中背景',
    description: '子菜单选中态背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#f0f5ff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-selected-text',
    label: '子菜单-选中文字',
    description: '子菜单选中态文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#237cff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-selected-hover-bg',
    label: '子菜单-选中-hover背景',
    description: '子菜单选中且 hover 时背景色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#f0f5ff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-child-selected-hover-text',
    label: '子菜单-选中-hover文字',
    description: '子菜单选中且 hover 时文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#237cff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-disabled-bg',
    label: '菜单-禁用背景',
    description: '菜单项禁用态背景色（父子菜单统一）。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#eaf3ff',
  },
  {
    key: '--cvicse-theme-sidebar-menu-disabled-text',
    label: '菜单-禁用文字',
    description: '菜单项禁用态文字色（父子菜单统一）。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#8c8c8c',
  },
  {
    key: '--cvicse-theme-sidebar-footer-toggle-text',
    label: '默认折叠按钮文字',
    description: '仅作用于默认 footer 折叠/展开按钮文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
  {
    key: '--cvicse-theme-sidebar-footer-toggle-hover-bg',
    label: '默认折叠按钮-hover背景',
    description: '仅作用于默认 footer 折叠/展开按钮 hover 背景。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: 'rgba(255, 255, 255, 0.16)',
  },
  {
    key: '--cvicse-theme-sidebar-footer-toggle-hover-text',
    label: '默认折叠按钮-hover文字',
    description: '仅作用于默认 footer 折叠/展开按钮 hover 文字色。',
    recommendedLayer: '语义变量（组件视觉）',
    initialValue: '#ffffff',
  },
];

const HEX_COLOR_PATTERN = /^#([\da-fA-F]{3}|[\da-fA-F]{6})$/;

const isHexColorValue = (value: string): boolean => HEX_COLOR_PATTERN.test(value);

type SideBarThemeKey = 'brand' | 'dark' | 'light';

const getSideBarThemeValues = (themeKey: SideBarThemeKey): Record<string, string> => {
  const presetVariables = proThemePresets[themeKey]?.cssVariables ?? {};

  return Object.fromEntries(
    sideBarThemeVariables.map((item) => [
      item.key,
      String(presetVariables[item.key as keyof typeof presetVariables] ?? item.initialValue),
    ]),
  );
};

const sideBarThemeGuideVariableKeys = new Set([
  '--cvicse-theme-sidebar-bg',
  '--cvicse-theme-sidebar-border-color',
  '--cvicse-theme-sidebar-header-text',
  '--cvicse-theme-sidebar-menu-text',
  '--cvicse-theme-sidebar-menu-parent-hover-bg',
  '--cvicse-theme-sidebar-menu-parent-hover-text',
  '--cvicse-theme-sidebar-menu-parent-open-bg',
  '--cvicse-theme-sidebar-menu-parent-open-text',
  '--cvicse-theme-sidebar-menu-child-hover-bg',
  '--cvicse-theme-sidebar-menu-child-hover-text',
  '--cvicse-theme-sidebar-menu-child-selected-bg',
  '--cvicse-theme-sidebar-menu-child-selected-text',
  '--cvicse-theme-sidebar-menu-disabled-bg',
  '--cvicse-theme-sidebar-menu-disabled-text',
  '--cvicse-theme-sidebar-footer-toggle-hover-bg',
  '--cvicse-theme-sidebar-footer-toggle-hover-text',
]);

const sideBarThemeGuideVariables = sideBarThemeVariables.filter((item) =>
  sideBarThemeGuideVariableKeys.has(item.key),
);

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
    showHeader: {
      description: '是否展示顶部区域；默认根据 title/icon/headerRender 自动判断。',
      control: 'boolean',
    },
    width: {
      description: '展开态宽度，支持 number(px) 或任意合法 CSS 长度。',
      table: {
        type: {
          summary: 'number | string',
        },
      },
      control: 'text',
    },
    collapsedWidth: {
      description: '折叠态宽度，支持 number(px) 或任意合法 CSS 长度。',
      table: {
        type: {
          summary: 'number | string',
        },
      },
      control: 'text',
    },
    dimensions: {
      description: '侧栏内部尺寸令牌，支持 number(px) 或任意合法 CSS 长度。',
      table: {
        type: {
          summary: 'SideBarDimensions',
          detail: sideBarDimensionsDetail,
        },
      },
      control: false,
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

export const AdaptiveRemPresetSimulation: Story = {
  name: '模拟 adaptive-rem 预设',
  render: () => <AdaptiveRemPresetStory />,
  parameters: {
    docs: {
      source: {
        code: `
const adaptiveRemSideBarPreviewCssVariables = {
  '--cvicse-sidebar-width': '22rem',
  '--cvicse-sidebar-collapsed-width': '8.16rem',
  '--cvicse-sidebar-header-padding-block': '0.8rem',
  '--cvicse-sidebar-border-radius': '0.8rem',
  '--cvicse-sidebar-menu-padding-block': '0.8rem',
  '--cvicse-sidebar-menu-item-height': '4rem',
  '--cvicse-sidebar-menu-font-size': '1.4rem',
  '--cvicse-sidebar-menu-item-border-radius': '0.8rem',
  '--cvicse-sidebar-popup-border-radius': '0.8rem',
  '--cvicse-sidebar-popup-menu-item-border-radius': '0.8rem',
  '--cvicse-sidebar-popup-padding-block': '0rem',
  '--cvicse-sidebar-popup-padding-inline': '0rem',
  '--cvicse-sidebar-collapsed-tooltip-font-size': '1.4rem',
  '--cvicse-sidebar-collapsed-tooltip-line-height': '2rem',
  '--cvicse-sidebar-submenu-arrow-inline-end': '1.6rem',
};

document.documentElement.style.fontSize = '10px';

<ProConfigProvider cssVariables={adaptiveRemSideBarPreviewCssVariables}>
  <SideBar
    title="自适应尺寸导航"
    icon={<DashboardOutlined />}
    items={items}
    defaultOpenKeys={['workflow']}
  />
</ProConfigProvider>`,
      },
    },
  },
};

export const NoHeader: Story = {
  name: '无顶部区域',
  args: {
    items,
    showHeader: false,
  },
};

export const DimensionCustomize: Story = {
  name: '尺寸定制',
  args: {
    title: '紧凑型导航',
    icon: <DashboardOutlined />,
    items,
    width: '18rem',
    collapsedWidth: '4.5rem',
    defaultOpenKeys: ['workflow'],
    dimensions: {
      headerMinHeight: '3rem',
      footerMinHeight: '2.5rem',
      headerPaddingBlock: '0.5rem',
      headerPaddingInlineStart: '0.75rem',
      headerPaddingInlineEnd: '0.75rem',
      headerCollapsedPaddingInlineEnd: '0.5rem',
      headerContentGap: '0.5rem',
      borderRadius: '0.75rem',
      menuPaddingBlock: '0.5rem',
      menuItemHeight: '2.75rem',
      subMenuItemHeight: '2.4rem',
      menuFontSize: '0.875rem',
      subMenuFontSize: '0.8125rem',
      menuItemBorderRadius: '0.5rem',
      menuIconSize: '0.9375rem',
      menuIconGap: '0.625rem',
      menuIconOffsetInlineStart: '0.875rem',
      popupMinInlineSize: '11rem',
      popupMaxInlineSize: 'min(22rem, 240px, calc(100vw - 32px))',
      popupBorderRadius: '0.75rem',
      popupMenuItemBorderRadius: '0.5rem',
      popupPaddingBlock: '0rem',
      popupPaddingInline: '0rem',
      popupMenuIconOffsetInlineStart: '0.75rem',
      popupMenuIconGap: '0.625rem',
      popupPaddingInlineEnd: '0.875rem',
      collapsedTooltipFontSize: '0.875rem',
      collapsedTooltipLineHeight: '1.25rem',
      collapsedTooltipPaddingBlock: '0.375rem',
      collapsedTooltipPaddingInline: '0.5rem',
      collapsedTooltipMaxInlineSize: '15rem',
      submenuIndent: '1.75rem',
      submenuArrowInlineEnd: '0.875rem',
      submenuArrowWidth: '0.625rem',
      submenuArrowLineWidth: '0.375rem',
      headerIconWidth: '1.5rem',
      headerIconHeight: '1.5rem',
      footerPaddingInlineStart: '1rem',
      footerToggleSize: '2rem',
      footerToggleMinHeight: '2rem',
      footerToggleBorderRadius: '0.375rem',
    },
  },
  parameters: {
    docs: {
      source: {
        code: `
<SideBar
  title="紧凑型导航"
  icon={<DashboardOutlined />}
  items={items}
  width="18rem"
  collapsedWidth="4.5rem"
  dimensions={{
    headerMinHeight: '3rem',
    headerPaddingBlock: '0.5rem',
    borderRadius: '0.75rem',
    menuPaddingBlock: '0.5rem',
    menuItemHeight: '2.75rem',
    subMenuItemHeight: '2.4rem',
    menuFontSize: '0.875rem',
    menuItemBorderRadius: '0.5rem',
    popupMinInlineSize: '11rem',
    popupBorderRadius: '0.75rem',
    popupMenuItemBorderRadius: '0.5rem',
    popupPaddingBlock: '0rem',
    popupPaddingInline: '0rem',
    popupMenuIconGap: '0.625rem',
    collapsedTooltipFontSize: '0.875rem',
    submenuIndent: '1.75rem',
    submenuArrowInlineEnd: '0.875rem',
    headerIconWidth: '1.5rem',
    headerIconHeight: '1.5rem',
    footerPaddingInlineStart: '1rem',
    footerToggleBorderRadius: '0.375rem',
  }}
/>`,
      },
    },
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
          <div
            onClick={toggle}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle();
              }
            }}
            role="button"
            tabIndex={0}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: isCollapsed ? 'center' : 'flex-start',
              padding: isCollapsed ? '12px 0' : '12px 24px',
              cursor: 'pointer',
              color: '#5f6b7a',
              background: '#f6f9fc',
              borderTop: '1px solid #e5eaf3',
              transition: 'all 0.2s',
            }}
          >
            <span style={{ fontSize: 16, marginRight: isCollapsed ? 0 : 8 }}>
              {isCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </span>
            {!isCollapsed && <span>收起侧边栏</span>}
          </div>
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
    <div
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
      role="button"
      tabIndex={0}
    >
      {collapsed ? <MenuUnfoldOutlined /> : <><MenuFoldOutlined /> 收起侧边栏</>}
    </div>
  )}
/>`,
      },
    },
  },
};

export const ThemePresets: Story = {
  name: '主题预设',
  render: () => {
    const [themeKey, setThemeKey] = React.useState<SideBarThemeKey>('brand');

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

export const ThemeCustomizeGuide: Story = {
  name: '主题自定义指南（业务接入）',
  render: () => {
    const [themeKey, setThemeKey] = React.useState<SideBarThemeKey>('brand');
    const [overrideScope, setOverrideScope] = React.useState<'global' | 'local'>('local');
    const [antdPrimary, setAntdPrimary] = React.useState('#3a7bff');
    const [cssVariableValues, setCssVariableValues] = React.useState<Record<string, string>>(() =>
      getSideBarThemeValues('brand'),
    );

    React.useEffect(() => {
      setCssVariableValues(getSideBarThemeValues(themeKey));
    }, [themeKey]);

    const updateVariable = (key: string, nextValue: string) => {
      setCssVariableValues((prev) => ({
        ...prev,
        [key]: nextValue,
      }));
    };

    const guideCssVariableValues = Object.fromEntries(
      sideBarThemeGuideVariables.map((item) => [item.key, cssVariableValues[item.key]]),
    ) as Record<string, string>;
    const globalCssVariables =
      overrideScope === 'global'
        ? (guideCssVariableValues as Record<`--${string}`, string>)
        : undefined;
    const localStyle =
      overrideScope === 'local'
        ? (guideCssVariableValues as unknown as React.CSSProperties)
        : undefined;

    const snippet = `<ProConfigProvider
  themeKey="${themeKey}"
  theme={{ token: { colorPrimary: '${antdPrimary}' } }}
  cssVariables={${JSON.stringify(globalCssVariables ?? {}, null, 2)}}
>
  <SideBar
    title="业务侧栏"
    items={items}
    style={${JSON.stringify(localStyle ?? {}, null, 2)}}
  />
</ProConfigProvider>`;

    return (
      <div style={{ display: 'grid', gap: 16, padding: 16 }}>
        <ProCard header="怎么选：antd token 还是组件语义变量">
          <div style={{ display: 'grid', gap: 8 }}>
            <div>
              1. 改 <code>antd token</code>：用于全局基础视觉（如主色、圆角、基础控件风格）。
            </div>
            <div>
              2. 改 <code>--cvicse-theme-sidebar-*</code>：用于 SideBar
              专属视觉（hover/selected/disabled 等状态）。
            </div>
            <div>
              3. 需要全局统一就用 <code>ProConfigProvider cssVariables</code>，只改单个实例就放
              <code>SideBar style</code>。
            </div>
            <div>
              4. 若使用 <code>footerRender</code>{' '}
              自定义底部，默认折叠按钮变量（footer-toggle-*）不再直接生效。
            </div>
          </div>
        </ProCard>

        <div style={{ display: 'grid', gap: 12 }}>
          <Space wrap>
            <Tag color="blue">步骤 1：切换预设主题</Tag>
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
              仅当前 SideBar
            </ProButton>
          </Space>

          <Space wrap>
            <Tag color="cyan">步骤 3：antd token</Tag>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span>colorPrimary</span>
              <input
                type="color"
                value={antdPrimary}
                onChange={(e) => setAntdPrimary(e.currentTarget.value)}
              />
              <code>{antdPrimary}</code>
            </label>
          </Space>
        </div>

        <ProCard header="SideBar 推荐语义变量清单（常用）">
          <div style={{ display: 'grid', gap: 12 }}>
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                background: '#f6f9fc',
                color: '#4b5563',
                fontSize: 13,
                lineHeight: 1.6,
              }}
            >
              当前面板只展示业务最常改的主题变量。像
              <code>parent-child-selected-open/closed</code> 这类细分状态仍由组件内部语义链路兜底，
              一般不需要业务逐项覆盖。
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {sideBarThemeGuideVariables.map((item) => {
                const variableValue = cssVariableValues[item.key];
                const canUseColorPicker = isHexColorValue(variableValue);

                return (
                  <div
                    key={item.key}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'minmax(240px, 1.6fr) minmax(220px, 1fr) auto',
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
                        <code>{item.key}</code> · {item.recommendedLayer}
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
          </div>
        </ProCard>

        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '300px minmax(0, 1fr)' }}>
          <ProConfigProvider
            themeKey={themeKey}
            theme={{ token: { colorPrimary: antdPrimary } }}
            cssVariables={globalCssVariables}
          >
            <SideBar
              title={overrideScope === 'global' ? '全局覆盖示例' : '局部覆盖示例'}
              icon={<DashboardOutlined />}
              items={themedItems}
              style={localStyle}
              defaultOpenKeys={['flow']}
            />
          </ProConfigProvider>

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
      </div>
    );
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: '860px',
      },
      source: {
        code: `
<ProConfigProvider
  themeKey="brand"
  theme={{ token: { colorPrimary: '#3a7bff' } }}
  cssVariables={{
    '--cvicse-theme-sidebar-bg': '#1171ff',
    '--cvicse-theme-sidebar-border-color': '#1171ff',
    '--cvicse-theme-sidebar-header-text': '#ffffff',
    '--cvicse-theme-sidebar-menu-text': '#ffffff',
    '--cvicse-theme-sidebar-menu-parent-hover-bg': '#eaf3ff',
    '--cvicse-theme-sidebar-menu-parent-hover-text': '#0050b3',
    '--cvicse-theme-sidebar-menu-parent-open-bg': '#237cff',
    '--cvicse-theme-sidebar-menu-parent-open-text': '#ffffff',
    '--cvicse-theme-sidebar-menu-child-hover-bg': '#eaf3ff',
    '--cvicse-theme-sidebar-menu-child-hover-text': '#0050b3',
    '--cvicse-theme-sidebar-menu-child-selected-bg': '#f0f5ff',
    '--cvicse-theme-sidebar-menu-child-selected-text': '#237cff',
    '--cvicse-theme-sidebar-menu-disabled-bg': '#eaf3ff',
    '--cvicse-theme-sidebar-menu-disabled-text': '#8c8c8c',
    '--cvicse-theme-sidebar-footer-toggle-hover-bg': 'rgba(255, 255, 255, 0.16)',
    '--cvicse-theme-sidebar-footer-toggle-hover-text': '#ffffff',
  }}
>
  <SideBar title="业务侧栏" items={items} />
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
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggle();
                }
              }}
              role="button"
              tabIndex={0}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: isCollapsed ? 'center' : 'space-between',
                padding: isCollapsed ? '16px 0' : '16px 20px',
                cursor: 'pointer',
                background: 'var(--cvicse-sidebar-bg)',
                color: 'var(--cvicse-sidebar-menu-text)',
                borderTop: '1px solid var(--cvicse-sidebar-border-color)',
                transition: 'all 0.2s',
              }}
            >
              {!isCollapsed && <span style={{ fontSize: 14 }}>收起侧边栏</span>}
              <span style={{ fontSize: 16 }}>
                {isCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              </span>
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
    <div
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
      role="button"
      tabIndex={0}
    >
      {!collapsed && <span>收起</span>}
      {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
    </div>
  )}
/>`,
      },
    },
  },
};

/** 折叠 icon 与展开 icon 尺寸不同的场景。
 *
 * - `icon`：展开态图标（这里用纯色方块模拟品牌 logo）。
 * - `collapsedIcon`：折叠态图标（不传时复用 `icon`，只受 `collapsedIconWidth/Height` 控制）。
 * - `dimensions.headerIconWidth/Height`：展开态容器尺寸。
 * - `dimensions.collapsedIconWidth/Height`：折叠态容器尺寸（居中公式自动使用该值）。
 */
export const CollapsedIconCustomize: StoryObj<typeof SideBar> = {
  name: '折叠 Icon 自定义',
  render: () => {
    const ExpandedLogo = (
      <span
        style={{
          display: 'inline-block',
          width: '100%',
          height: '100%',
          background: 'rgba(255,255,255,0.25)',
          borderRadius: 6,
          fontSize: 10,
          color: '#fff',
          textAlign: 'center',
          lineHeight: '28px',
          letterSpacing: 1,
        }}
      >
        LOGO
      </span>
    );

    const CollapsedLogo = (
      <span
        style={{
          display: 'inline-flex',
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(255,255,255,0.2)',
          borderRadius: '50%',
          fontSize: 16,
          color: '#fff',
        }}
      >
        L
      </span>
    );

    return (
      <div style={{ display: 'flex', gap: 24, height: 480 }}>
        {/* 场景1：同图不同尺寸（不传 collapsedIcon，复用 icon） */}
        <SideBar
          items={[
            { key: 'a', label: '场景1：同图不同尺寸', icon: <DashboardOutlined /> },
            { key: 'b', label: '不传 collapsedIcon', icon: <SettingOutlined /> },
          ]}
          icon={ExpandedLogo}
          dimensions={{
            headerIconWidth: 80,
            headerIconHeight: 28,
            collapsedIconWidth: 40,
            collapsedIconHeight: 40,
          }}
          title="展开"
        />

        {/* 场景2：不同图，各有尺寸 */}
        <SideBar
          items={[
            { key: 'c', label: '场景2：不同图', icon: <DashboardOutlined /> },
            { key: 'd', label: '传入 collapsedIcon', icon: <SettingOutlined /> },
          ]}
          icon={ExpandedLogo}
          collapsedIcon={CollapsedLogo}
          dimensions={{
            headerIconWidth: 80,
            headerIconHeight: 28,
            collapsedIconWidth: 40,
            collapsedIconHeight: 40,
          }}
          title="展开"
        />

        {/* 场景3：headerContentRender 自定义 content 区域 */}
        <SideBar
          items={[
            { key: 'e', label: '场景3：自定义 content', icon: <DashboardOutlined /> },
            { key: 'f', label: 'headerContentRender', icon: <SettingOutlined /> },
          ]}
          icon={ExpandedLogo}
          collapsedIcon={CollapsedLogo}
          dimensions={{
            headerIconWidth: 80,
            headerIconHeight: 28,
            collapsedIconWidth: 40,
            collapsedIconHeight: 40,
          }}
          headerContentRender={({ collapsed }) =>
            collapsed ? null : (
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>产品名称</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11 }}>副标题</div>
              </div>
            )
          }
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
// 场景1：同图不同尺寸
<SideBar
  icon={<img src="logo.png" />}
  dimensions={{
    headerIconWidth: 80,
    headerIconHeight: 28,
    collapsedIconWidth: 40,
    collapsedIconHeight: 40,
  }}
  title="产品名称"
/>

// 场景2：不同图
<SideBar
  icon={<img src="logo-full.png" />}
  collapsedIcon={<img src="logo-icon.png" />}
  dimensions={{
    headerIconWidth: 80,
    headerIconHeight: 28,
    collapsedIconWidth: 40,
    collapsedIconHeight: 40,
  }}
/>

// 场景3：自定义 content 区域
<SideBar
  icon={<img src="logo-icon.png" />}
  headerContentRender={({ collapsed }) =>
    collapsed ? null : (
      <div>
        <div>产品名称</div>
        <div>副标题</div>
      </div>
    )
  }
/>`,
      },
    },
  },
};

/**
 * 针对不同类型的 Logo 传入方式，侧边栏提供了灵活的尺寸控制。
 *
 * - **图片型 Logo** (例如 \`<img />\`)：它天然会填满父容器，只需要配置容器尺寸 \`headerIconWidth\` 和 \`headerIconHeight\`。
 * - **字体图标型 Logo** (例如 \`<DashboardOutlined />\`)：它的本质是一个字符，缩放依赖于 \`font-size\`。此时需要使用 \`headerIconFontSize\` 来控制它的实际大小，而 \`headerIconWidth/Height\` 则只决定它所占的包裹区域（用于对齐）。
 */
export const HeaderIconSizeControl: StoryObj<typeof SideBar> = {
  name: 'Logo 尺寸控制机制',
  render: () => {
    return (
      <div style={{ display: 'flex', gap: 24, height: 400 }}>
        {/* 场景1：字体图标，需要用 FontSize 控制大小 */}
        <SideBar
          items={[
            { key: '1', label: '字体图标 Logo', icon: <DashboardOutlined /> },
            { key: '2', label: '依赖 headerIconFontSize', icon: <SettingOutlined /> },
          ]}
          icon={<DashboardOutlined />}
          dimensions={{
            headerIconWidth: 60,
            headerIconHeight: 60,
            headerIconFontSize: 32, // 控制图标真正的大小
          }}
          title="字体图标"
        />

        {/* 场景2：图片，只需 Width 和 Height 容器尺寸即可，图片自动填满 */}
        <SideBar
          items={[
            { key: '3', label: '图片 Logo', icon: <DashboardOutlined /> },
            { key: '4', label: '自动填满 Width/Height', icon: <SettingOutlined /> },
          ]}
          icon={
            <img
              src="https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg"
              alt="logo"
            />
          }
          dimensions={{
            headerIconWidth: 40,
            headerIconHeight: 40,
          }}
          title="图片图标"
        />
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
// 场景1：传入 Antd Icon 等字体图标
// 此时需要结合 width/height (决定占位) 和 fontSize (决定图标大小)
<SideBar
  icon={<DashboardOutlined />}
  dimensions={{
    headerIconWidth: 60,
    headerIconHeight: 60,
    headerIconFontSize: 32,
  }}
  title="字体图标"
/>

// 场景2：传入原生 <img />
// 内部会自动使图片填满容器，因此只需提供 width/height 即可
<SideBar
  icon={<img src="logo.svg" />}
  dimensions={{
    headerIconWidth: 40,
    headerIconHeight: 40,
  }}
  title="图片图标"
/>`,
      },
    },
  },
};
