import React from 'react';
import { ConfigProvider, Menu } from 'antd';
import type { MenuProps, ThemeConfig } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/react-utils';
import { useLocale } from '../locale/useLocale.js';
import { ProButton } from '../pro-button/index.js';
import { DEFAULT_SUBMENU_POPUP_OFFSET, mapPopupMenuItems } from './menu-item-utils.js';
import { useStyles } from './style/index.js';

const SIDE_BAR_RUNTIME_VARIABLES: Record<`--${string}`, string> = {
  '--cvicse-sidebar-bg': 'var(--cvicse-theme-sidebar-bg, var(--cvicse-color-primary, #1171ff))',
  '--cvicse-sidebar-border-width': '1px',
  '--cvicse-sidebar-border-color':
    'var(--cvicse-theme-sidebar-border-color, var(--cvicse-color-primary, #1171ff))',
  '--cvicse-sidebar-header-text':
    'var(--cvicse-theme-sidebar-header-text, var(--cvicse-fill-color-blank, #ffffff))',
  '--cvicse-sidebar-menu-text':
    'var(--cvicse-theme-sidebar-menu-text, var(--cvicse-fill-color-blank, #ffffff))',
  '--cvicse-sidebar-menu-hover-bg':
    'var(--cvicse-theme-sidebar-menu-hover-bg, var(--cvicse-color-primary-light-9, #eaf3ff))',
  '--cvicse-sidebar-menu-hover-text': 'var(--cvicse-theme-sidebar-menu-hover-text, #0050b3)',
  '--cvicse-sidebar-menu-disabled-bg':
    'var(--cvicse-theme-sidebar-menu-disabled-bg, var(--cvicse-color-primary-light-9, #eaf3ff))',
  '--cvicse-sidebar-menu-disabled-text':
    'var(--cvicse-theme-sidebar-menu-disabled-text, var(--cvicse-text-color-disabled, #c5cacf))',
  '--cvicse-sidebar-menu-selected-bg': 'var(--cvicse-theme-sidebar-menu-selected-bg, #f0f5ff)',
  '--cvicse-sidebar-menu-selected-text': 'var(--cvicse-theme-sidebar-menu-selected-text, #237cff)',
  '--cvicse-sidebar-menu-selected-bar':
    'var(--cvicse-theme-sidebar-menu-selected-bar, var(--cvicse-color-primary, #1171ff))',
  '--cvicse-sidebar-menu-parent-open-bg':
    'var(--cvicse-theme-sidebar-menu-parent-open-bg, var(--cvicse-color-primary, #1171ff))',
  '--cvicse-sidebar-menu-parent-open-text':
    'var(--cvicse-theme-sidebar-menu-parent-open-text, var(--cvicse-fill-color-blank, #ffffff))',
  '--cvicse-sidebar-menu-parent-closed-bg':
    'var(--cvicse-theme-sidebar-menu-parent-closed-bg, transparent)',
  '--cvicse-sidebar-menu-parent-closed-text':
    'var(--cvicse-theme-sidebar-menu-parent-closed-text, var(--cvicse-theme-sidebar-menu-text, var(--cvicse-fill-color-blank, #ffffff)))',
  '--cvicse-sidebar-menu-parent-hover-bg':
    'var(--cvicse-theme-sidebar-menu-parent-hover-bg, var(--cvicse-theme-sidebar-menu-hover-bg, var(--cvicse-color-primary-light-9, #eaf3ff)))',
  '--cvicse-sidebar-menu-parent-hover-text':
    'var(--cvicse-theme-sidebar-menu-parent-hover-text, var(--cvicse-theme-sidebar-menu-hover-text, #0050b3))',
  '--cvicse-sidebar-menu-parent-child-selected-bg':
    'var(--cvicse-theme-sidebar-menu-parent-child-selected-bg, var(--cvicse-theme-sidebar-menu-parent-open-bg, var(--cvicse-color-primary, #1171ff)))',
  '--cvicse-sidebar-menu-parent-child-selected-text':
    'var(--cvicse-theme-sidebar-menu-parent-child-selected-text, var(--cvicse-theme-sidebar-menu-parent-open-text, var(--cvicse-fill-color-blank, #ffffff)))',
  '--cvicse-sidebar-menu-parent-child-selected-closed-bg':
    'var(--cvicse-theme-sidebar-menu-parent-child-selected-closed-bg, var(--cvicse-theme-sidebar-menu-parent-child-selected-bg, var(--cvicse-theme-sidebar-menu-parent-open-bg, var(--cvicse-color-primary, #1171ff))))',
  '--cvicse-sidebar-menu-parent-child-selected-closed-text':
    'var(--cvicse-theme-sidebar-menu-parent-child-selected-closed-text, var(--cvicse-theme-sidebar-menu-parent-child-selected-text, var(--cvicse-theme-sidebar-menu-parent-open-text, var(--cvicse-fill-color-blank, #ffffff))))',
  '--cvicse-sidebar-menu-parent-child-selected-open-bg':
    'var(--cvicse-theme-sidebar-menu-parent-child-selected-open-bg, var(--cvicse-theme-sidebar-menu-parent-child-selected-bg, var(--cvicse-theme-sidebar-menu-parent-open-bg, var(--cvicse-color-primary, #1171ff))))',
  '--cvicse-sidebar-menu-parent-child-selected-open-text':
    'var(--cvicse-theme-sidebar-menu-parent-child-selected-open-text, var(--cvicse-theme-sidebar-menu-parent-child-selected-text, var(--cvicse-theme-sidebar-menu-parent-open-text, var(--cvicse-fill-color-blank, #ffffff))))',
  '--cvicse-sidebar-menu-parent-child-selected-hover-bg':
    'var(--cvicse-theme-sidebar-menu-parent-child-selected-hover-bg, var(--cvicse-theme-sidebar-menu-parent-child-selected-open-bg, var(--cvicse-theme-sidebar-menu-parent-open-bg, var(--cvicse-color-primary, #1171ff))))',
  '--cvicse-sidebar-menu-parent-child-selected-hover-text':
    'var(--cvicse-theme-sidebar-menu-parent-child-selected-hover-text, var(--cvicse-theme-sidebar-menu-parent-child-selected-open-text, var(--cvicse-theme-sidebar-menu-parent-open-text, var(--cvicse-fill-color-blank, #ffffff))))',
  '--cvicse-sidebar-menu-child-bg': 'var(--cvicse-theme-sidebar-menu-child-bg, transparent)',
  '--cvicse-sidebar-menu-child-text':
    'var(--cvicse-theme-sidebar-menu-child-text, var(--cvicse-theme-sidebar-menu-text, var(--cvicse-fill-color-blank, #ffffff)))',
  '--cvicse-sidebar-menu-child-hover-bg':
    'var(--cvicse-theme-sidebar-menu-child-hover-bg, var(--cvicse-theme-sidebar-menu-hover-bg, var(--cvicse-color-primary-light-9, #eaf3ff)))',
  '--cvicse-sidebar-menu-child-hover-text':
    'var(--cvicse-theme-sidebar-menu-child-hover-text, var(--cvicse-theme-sidebar-menu-hover-text, #0050b3))',
  '--cvicse-sidebar-menu-child-selected-bg':
    'var(--cvicse-theme-sidebar-menu-child-selected-bg, var(--cvicse-theme-sidebar-menu-selected-bg, #f0f5ff))',
  '--cvicse-sidebar-menu-child-selected-text':
    'var(--cvicse-theme-sidebar-menu-child-selected-text, var(--cvicse-theme-sidebar-menu-selected-text, #237cff))',
  '--cvicse-sidebar-menu-child-selected-hover-bg':
    'var(--cvicse-theme-sidebar-menu-child-selected-hover-bg, var(--cvicse-theme-sidebar-menu-child-selected-bg, var(--cvicse-theme-sidebar-menu-selected-bg, #f0f5ff)))',
  '--cvicse-sidebar-menu-child-selected-hover-text':
    'var(--cvicse-theme-sidebar-menu-child-selected-hover-text, var(--cvicse-theme-sidebar-menu-child-selected-text, var(--cvicse-theme-sidebar-menu-selected-text, #237cff)))',
  '--cvicse-sidebar-footer-toggle-text':
    'var(--cvicse-theme-sidebar-footer-toggle-text, var(--cvicse-fill-color-blank, #ffffff))',
  '--cvicse-sidebar-footer-toggle-hover-bg':
    'var(--cvicse-theme-sidebar-footer-toggle-hover-bg, rgba(255, 255, 255, 0.16))',
  '--cvicse-sidebar-footer-toggle-hover-text':
    'var(--cvicse-theme-sidebar-footer-toggle-hover-text, var(--cvicse-theme-sidebar-footer-toggle-text, var(--cvicse-fill-color-blank, #ffffff)))',
};

export type CssLength = number | string;

const normalizeCssLength = (value: CssLength | undefined): string | undefined => {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
};

const extractCssVariables = (
  style?: React.CSSProperties,
): Record<`--${string}`, string | number> => {
  if (!style) return {};

  const cssVariableEntries = Object.entries(style).filter(
    ([key, value]) => key.startsWith('--') && value !== undefined && value !== null,
  );

  return Object.fromEntries(cssVariableEntries) as Record<`--${string}`, string | number>;
};

const setCssLengthVariable = (
  target: Partial<Record<`--${string}`, string>>,
  key: `--${string}`,
  value: CssLength | undefined,
) => {
  const normalizedValue = normalizeCssLength(value);
  if (normalizedValue !== undefined) {
    target[key] = normalizedValue;
  }
};

const getFirstSelectableKey = (items: NonNullable<MenuProps['items']>): string => {
  for (const item of items) {
    if (!item || item.type === 'divider') continue;

    if (item.type === 'group') {
      const groupChildKey = item.children ? getFirstSelectableKey(item.children) : '';
      if (groupChildKey) return groupChildKey;
      continue;
    }

    // 父菜单 disabled 时，跳过整个 submenu（包括其子项），disabled submenu 不可选中
    if ('disabled' in item && item.disabled) continue;

    if ('children' in item && item.children?.length) {
      const childKey = getFirstSelectableKey(item.children);
      if (childKey) return childKey;
      continue;
    }

    if ('key' in item && item.key) return String(item.key);
  }

  return '';
};

const hasSelectableKey = (items: NonNullable<MenuProps['items']>, targetKey: string): boolean => {
  for (const item of items) {
    if (!item || item.type === 'divider') continue;

    if (item.type === 'group') {
      if (item.children?.length && hasSelectableKey(item.children, targetKey)) {
        return true;
      }
      continue;
    }

    // disabled submenu 整体跳过：其子项不应被视为可选中状态
    if ('disabled' in item && item.disabled) continue;

    if ('key' in item && item.key && String(item.key) === targetKey) {
      return true;
    }

    if ('children' in item && item.children?.length && hasSelectableKey(item.children, targetKey)) {
      return true;
    }
  }

  return false;
};

const getSelectedAncestorOpenKeys = (
  items: NonNullable<MenuProps['items']>,
  targetKey: string,
): string[] => {
  const walk = (nodes: NonNullable<MenuProps['items']>): string[] | null => {
    for (const item of nodes) {
      if (!item || item.type === 'divider') continue;

      if (item.type === 'group') {
        const groupPath = item.children ? walk(item.children) : null;
        if (groupPath) {
          return groupPath;
        }
        continue;
      }

      if ('disabled' in item && item.disabled) continue;

      const itemKey = 'key' in item && item.key ? String(item.key) : '';

      if ('children' in item && item.children?.length) {
        if (itemKey === targetKey) {
          return itemKey ? [itemKey] : [];
        }

        const childPath = walk(item.children);
        if (childPath) {
          return itemKey ? [itemKey, ...childPath] : childPath;
        }

        continue;
      }

      if (itemKey === targetKey) {
        return [];
      }
    }

    return null;
  };

  return walk(items) ?? [];
};

export interface SideBarProps {
  /** 侧边栏尺寸配置，支持 number(px) 或任意合法 CSS 长度 */
  dimensions?: {
    headerMinHeight?: CssLength;
    footerMinHeight?: CssLength;
    headerPaddingBlock?: CssLength;
    headerPaddingInlineStart?: CssLength;
    headerPaddingInlineEnd?: CssLength;
    headerCollapsedPaddingInlineEnd?: CssLength;
    headerContentGap?: CssLength;
    borderRadius?: CssLength;
    menuPaddingBlock?: CssLength;
    menuItemHeight?: CssLength;
    subMenuItemHeight?: CssLength;
    menuFontSize?: CssLength;
    subMenuFontSize?: CssLength;
    menuItemBorderRadius?: CssLength;
    menuIconSize?: CssLength;
    menuIconFontSize?: CssLength;
    menuIconOffsetInlineStart?: CssLength;
    menuIconGap?: CssLength;
    popupMinInlineSize?: CssLength;
    popupMaxInlineSize?: CssLength;
    popupBorderRadius?: CssLength;
    popupMenuItemBorderRadius?: CssLength;
    popupPaddingBlock?: CssLength;
    popupPaddingInline?: CssLength;
    popupMenuIconOffsetInlineStart?: CssLength;
    popupMenuIconGap?: CssLength;
    popupPaddingInlineEnd?: CssLength;
    collapsedTooltipFontSize?: CssLength;
    collapsedTooltipLineHeight?: CssLength;
    collapsedTooltipPaddingBlock?: CssLength;
    collapsedTooltipPaddingInline?: CssLength;
    collapsedTooltipMaxInlineSize?: CssLength;
    submenuIndent?: CssLength;
    submenuArrowInlineEnd?: CssLength;
    submenuArrowWidth?: CssLength;
    /** SVG 箭头图形尺寸；保留 lineWidth 命名以兼容旧线段实现。 */
    submenuArrowLineWidth?: CssLength;
    /** 旧线段实现的箭头线段厚度；默认 SVG 箭头描边比例由 --cvicse-sidebar-submenu-arrow-stroke-width 控制。 */
    submenuArrowLineHeight?: CssLength;
    headerIconSize?: CssLength;
    headerIconWidth?: CssLength;
    headerIconHeight?: CssLength;
    headerIconFontSize?: CssLength;
    /** 折叠态 icon 容器宽度；不传时回落到 headerIconWidth → headerIconSize → 20px。 */
    collapsedIconWidth?: CssLength;
    /** 折叠态 icon 容器高度；不传时回落到 headerIconHeight → headerIconSize → 20px。 */
    collapsedIconHeight?: CssLength;
    titleFontSize?: CssLength;
    titleMaxWidth?: CssLength;
    footerPaddingInlineStart?: CssLength;
    footerToggleSize?: CssLength;
    footerToggleMinHeight?: CssLength;
    footerToggleBorderRadius?: CssLength;
  };
  /** 侧边栏顶部标题 */
  title?: React.ReactNode;
  /** 侧边栏顶部图标（展开态 Logo） */
  icon?: React.ReactNode;
  /**
   * 侧边栏折叠态顶部图标。
   * - 不传时复用 icon，仅尺寸由 dimensions.collapsedIconWidth/Height 控制。
   * - 传了此 prop，折叠态渲染该节点，展开态仍渲染 icon。
   */
  collapsedIcon?: React.ReactNode;
  /**
   * header 右侧 content 区域自定义 render。
   * - 不传时显示 title。
   * - 传了此 prop，title 不再渲染。
   * - 注意：此区域在侧边栏折叠 (collapsed) 状态下默认不可见（容器会被隐藏并设置为 aria-hidden）。
   */
  headerContentRender?: (params: { collapsed: boolean }) => React.ReactNode;
  /** 导航菜单项数据，透传给 antd Menu */
  items: NonNullable<MenuProps['items']>;
  /** 传递给内部 antd Menu 的额外属性 */
  menuProps?: Omit<
    MenuProps,
    | 'items'
    | 'selectedKeys'
    | 'onSelect'
    | 'inlineCollapsed'
    | 'mode'
    | 'openKeys'
    | 'defaultOpenKeys'
    | 'onOpenChange'
  >;
  /** 当前选中的菜单项 key（受控模式） */
  selectedKey?: string;
  /** 默认选中的菜单项 key（非受控模式） */
  defaultSelectedKey?: string;
  /** 菜单项被点击时的回调 */
  onSelect?: (key: string) => void;
  /** 当前展开的子菜单 keys（受控模式） */
  openKeys?: string[];
  /** 默认展开的子菜单 keys（非受控模式） */
  defaultOpenKeys?: string[];
  /** 子菜单展开状态变化时的回调 */
  onOpenChange?: (keys: string[]) => void;
  /** 当前是否折叠收起（受控模式） */
  collapsed?: boolean;
  /** 默认是否折叠收起（非受控模式） */
  defaultCollapsed?: boolean;
  /** 折叠状态发生变化时的回调 */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** 自定义顶部区域渲染逻辑；传入后 icon/collapsedIcon/headerContentRender/title 全部忽略 */
  headerRender?: ((params: { collapsed: boolean }) => React.ReactNode) | false;
  /** 是否展示顶部区域；未显式传入时会根据 title/icon/headerRender 自动判断 */
  showHeader?: boolean;
  /** 自定义底部区域（通常为折叠触发器）渲染逻辑 */
  footerRender?: (params: { collapsed: boolean; toggle: () => void }) => React.ReactNode;
  /** 侧边栏展开时的宽度，默认 220px */
  width?: CssLength;
  /** 侧边栏折叠收起时的宽度，默认 81.6px */
  collapsedWidth?: CssLength;
  /** 侧栏折叠态子菜单弹层偏移，默认 [8, 0]，用于避免弹层与菜单重叠 */
  submenuPopupOffset?: [number, number];
  /** 容器级内联样式 */
  style?: React.CSSProperties;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
  /** 附加的 CSS 类名 */
  className?: string;
}

export const SideBar: React.FC<SideBarProps> = ({
  dimensions,
  title,
  icon,
  collapsedIcon,
  headerContentRender,
  items,
  menuProps,
  selectedKey,
  defaultSelectedKey,
  onSelect,
  openKeys,
  defaultOpenKeys,
  onOpenChange,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  headerRender,
  showHeader,
  footerRender,
  width,
  collapsedWidth,
  submenuPopupOffset,
  style,
  dataTestid,
  ['data-testid']: explicitDataTestid,
  className,
}) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('SideBar');
  const shouldShowHeaderByInput =
    Boolean(title) ||
    Boolean(icon) ||
    Boolean(collapsedIcon) ||
    typeof headerRender === 'function' ||
    typeof headerContentRender === 'function';
  const mergedShowHeader = headerRender === false ? false : (showHeader ?? shouldShowHeaderByInput);
  const mergedTitle = title ?? (showHeader === true ? locale.title : undefined);
  // 与组件库统一测试协议保持一致，显式 data-testid 优先覆盖 scope 派生值。
  const testId = explicitDataTestid ?? createTestId(dataTestid ?? 'side-bar', 'container');
  const isCollapsedControlled = typeof collapsed === 'boolean';
  const [innerCollapsed, setInnerCollapsed] = React.useState(defaultCollapsed);
  const [innerSelectedKey, setInnerSelectedKey] = React.useState(
    defaultSelectedKey ?? getFirstSelectableKey(items),
  );
  const isOpenControlled = Array.isArray(openKeys);
  const [innerOpenKeys, setInnerOpenKeys] = React.useState<string[]>(defaultOpenKeys ?? []);
  const popupThemeIdRef = React.useRef(
    `cvicse-side-bar-popup-${Math.random().toString(36).slice(2, 10)}`,
  );

  const mergedCollapsed = isCollapsedControlled ? collapsed : innerCollapsed;
  const isSelectedControlled = selectedKey !== undefined;
  const activeSelectedKey = isSelectedControlled ? selectedKey : innerSelectedKey;
  const mergedSelectedKeys = [activeSelectedKey].filter(Boolean);
  const mergedOpenKeys = isOpenControlled ? openKeys : innerOpenKeys;
  const mergedOpenKeysRef = React.useRef<string[]>(mergedOpenKeys);
  const popupThemeClassName = popupThemeIdRef.current;
  const headerTestId = createTestId(dataTestid ?? 'side-bar', 'header');
  const titleTestId = createTestId(dataTestid ?? 'side-bar', 'title');
  const menuTestId = createTestId(dataTestid ?? 'side-bar', 'menu');
  const footerTestId = createTestId(dataTestid ?? 'side-bar', 'footer');
  const toggleTestId = createTestId(createTestId(dataTestid ?? 'side-bar', 'toggle'), 'button');
  const mergedSubmenuPopupOffset = submenuPopupOffset ?? DEFAULT_SUBMENU_POPUP_OFFSET;
  const customCssVariables = React.useMemo(() => extractCssVariables(style), [style]);
  const explicitDimensionCssVariables = React.useMemo(() => {
    const cssVariables: Partial<Record<`--${string}`, string>> = {};

    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-min-height',
      dimensions?.headerMinHeight,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-footer-min-height',
      dimensions?.footerMinHeight,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-padding-block',
      dimensions?.headerPaddingBlock,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-padding-inline-start',
      dimensions?.headerPaddingInlineStart,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-padding-inline-end',
      dimensions?.headerPaddingInlineEnd,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-collapsed-padding-inline-end',
      dimensions?.headerCollapsedPaddingInlineEnd,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-content-gap',
      dimensions?.headerContentGap,
    );
    setCssLengthVariable(cssVariables, '--cvicse-sidebar-border-radius', dimensions?.borderRadius);
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-menu-padding-block',
      dimensions?.menuPaddingBlock,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-menu-item-height',
      dimensions?.menuItemHeight,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-menu-sub-item-height',
      dimensions?.subMenuItemHeight,
    );
    setCssLengthVariable(cssVariables, '--cvicse-sidebar-menu-font-size', dimensions?.menuFontSize);
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-menu-sub-item-font-size',
      dimensions?.subMenuFontSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-menu-item-border-radius',
      dimensions?.menuItemBorderRadius,
    );
    setCssLengthVariable(cssVariables, '--cvicse-sidebar-menu-icon-size', dimensions?.menuIconSize);
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-menu-icon-font-size',
      dimensions?.menuIconFontSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-menu-icon-offset-inline-start',
      dimensions?.menuIconOffsetInlineStart,
    );
    setCssLengthVariable(cssVariables, '--cvicse-sidebar-menu-icon-gap', dimensions?.menuIconGap);
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-min-inline-size',
      dimensions?.popupMinInlineSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-max-inline-size',
      dimensions?.popupMaxInlineSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-border-radius',
      dimensions?.popupBorderRadius,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-menu-item-border-radius',
      dimensions?.popupMenuItemBorderRadius,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-padding-block',
      dimensions?.popupPaddingBlock,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-padding-inline',
      dimensions?.popupPaddingInline,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-menu-icon-offset-inline-start',
      dimensions?.popupMenuIconOffsetInlineStart,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-menu-icon-gap',
      dimensions?.popupMenuIconGap,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-popup-padding-inline-end',
      dimensions?.popupPaddingInlineEnd,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-collapsed-tooltip-font-size',
      dimensions?.collapsedTooltipFontSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-collapsed-tooltip-line-height',
      dimensions?.collapsedTooltipLineHeight,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-collapsed-tooltip-padding-block',
      dimensions?.collapsedTooltipPaddingBlock,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-collapsed-tooltip-padding-inline',
      dimensions?.collapsedTooltipPaddingInline,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-collapsed-tooltip-max-inline-size',
      dimensions?.collapsedTooltipMaxInlineSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-submenu-indent',
      dimensions?.submenuIndent,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-submenu-arrow-inline-end',
      dimensions?.submenuArrowInlineEnd,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-submenu-arrow-width',
      dimensions?.submenuArrowWidth,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-submenu-arrow-line-width',
      dimensions?.submenuArrowLineWidth,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-submenu-arrow-line-height',
      dimensions?.submenuArrowLineHeight,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-icon-size',
      dimensions?.headerIconSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-icon-width',
      dimensions?.headerIconWidth ?? dimensions?.headerIconSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-icon-height',
      dimensions?.headerIconHeight ?? dimensions?.headerIconSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-header-icon-font-size',
      dimensions?.headerIconFontSize,
    );
    // 折叠态 icon 尺寸：显式传入才覆盖，否则靠 tokens.css var() 回落到展开态尺寸
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-collapsed-icon-width',
      dimensions?.collapsedIconWidth,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-collapsed-icon-height',
      dimensions?.collapsedIconHeight,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-title-font-size',
      dimensions?.titleFontSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-title-max-width',
      dimensions?.titleMaxWidth,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-footer-padding-inline-start',
      dimensions?.footerPaddingInlineStart,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-footer-toggle-size',
      dimensions?.footerToggleSize,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-footer-toggle-min-height',
      dimensions?.footerToggleMinHeight,
    );
    setCssLengthVariable(
      cssVariables,
      '--cvicse-sidebar-footer-toggle-border-radius',
      dimensions?.footerToggleBorderRadius,
    );

    return cssVariables;
  }, [dimensions]);
  const explicitWidthCssVariables = React.useMemo(() => {
    const cssVariables: Partial<Record<`--${string}`, string>> = {};

    setCssLengthVariable(cssVariables, '--cvicse-sidebar-width', width);
    setCssLengthVariable(cssVariables, '--cvicse-sidebar-collapsed-width', collapsedWidth);

    return cssVariables;
  }, [collapsedWidth, width]);
  const popupThemeVariables = React.useMemo(
    () => ({
      ...SIDE_BAR_RUNTIME_VARIABLES,
      ...explicitDimensionCssVariables,
      ...customCssVariables,
    }),
    [customCssVariables, explicitDimensionCssVariables],
  );

  const popupThemeStyleText = React.useMemo(
    () => `
      .${popupThemeClassName} {
        ${Object.entries(popupThemeVariables)
          .map(([key, value]) => `${key}: ${String(value)};`)
          .join('\n')}
      }

      .${popupThemeClassName}.cvicse-side-bar-collapsed-tooltip {
        max-width: var(--cvicse-sidebar-collapsed-tooltip-max-inline-size, 240px) !important;
        max-inline-size: var(--cvicse-sidebar-collapsed-tooltip-max-inline-size, 240px) !important;
        font-size: var(--cvicse-sidebar-collapsed-tooltip-font-size, var(--cvicse-sidebar-menu-font-size, 14px)) !important;
        line-height: var(--cvicse-sidebar-collapsed-tooltip-line-height, 20px) !important;
      }

      .${popupThemeClassName}.cvicse-side-bar-collapsed-tooltip .ant-tooltip-inner {
        font-size: var(--cvicse-sidebar-collapsed-tooltip-font-size, var(--cvicse-sidebar-menu-font-size, 14px)) !important;
        line-height: var(--cvicse-sidebar-collapsed-tooltip-line-height, 20px) !important;
        padding: var(--cvicse-sidebar-collapsed-tooltip-padding-block, 6px) var(--cvicse-sidebar-collapsed-tooltip-padding-inline, 8px) !important;
      }
    `,
    [popupThemeClassName, popupThemeVariables],
  );
  const menuInlineStyle = React.useMemo(
    () =>
      ({
        borderInlineEnd: 'none',
      }) as React.CSSProperties,
    [],
  );
  const collapsedTooltipClassName = cx('cvicse-side-bar-collapsed-tooltip', popupThemeClassName);
  const tooltipConfig = React.useMemo(
    () => ({
      classNames: {
        root: collapsedTooltipClassName,
      },
    }),
    [collapsedTooltipClassName],
  );
  const {
    expandIcon: menuExpandIcon,
    inlineIndent: menuInlineIndent,
    style: customMenuStyle,
    ...restMenuProps
  } = (menuProps ?? {}) as NonNullable<SideBarProps['menuProps']>;
  const hasCustomExpandIcon = menuProps
    ? Object.prototype.hasOwnProperty.call(menuProps, 'expandIcon')
    : false;
  const renderSubmenuExpandIcon = React.useCallback(
    ({ isOpen, isSubMenu }: { isOpen?: boolean; isSubMenu?: boolean }) => {
      if (!isSubMenu) return null;

      return (
        <span
          aria-hidden="true"
          className={cx(
            'ant-menu-submenu-arrow',
            'cvicse-side-bar-submenu-arrow',
            isOpen && 'is-open',
          )}
        >
          <svg className="cvicse-side-bar-submenu-arrow-icon" focusable="false" viewBox="0 0 10 10">
            <path d="M2 3.25L5 6.25L8 3.25" />
          </svg>
        </span>
      );
    },
    [cx],
  );

  const mergedItems = React.useMemo(
    () =>
      mapPopupMenuItems(items, cx(styles.popupMenu, popupThemeClassName), mergedSubmenuPopupOffset),
    [cx, items, mergedSubmenuPopupOffset, popupThemeClassName, styles.popupMenu],
  );
  const firstSelectableKey = React.useMemo(() => getFirstSelectableKey(items), [items]);
  const selectedAncestorOpenKeys = React.useMemo(
    () => (activeSelectedKey ? getSelectedAncestorOpenKeys(items, activeSelectedKey) : []),
    [activeSelectedKey, items],
  );
  const selectedAncestorSignature = React.useMemo(
    () => selectedAncestorOpenKeys.join('|'),
    [selectedAncestorOpenKeys],
  );
  const lastAutoExpandedSignatureRef = React.useRef('');

  const menuThemeConfig = React.useMemo<ThemeConfig>(
    () => ({
      inherit: true, // 继承父级 ConfigProvider
      components: {
        Menu: {
          itemBg: 'var(--cvicse-sidebar-menu-child-bg)',
          itemColor: 'var(--cvicse-sidebar-menu-child-text)',
          itemHoverBg: 'var(--cvicse-sidebar-menu-child-hover-bg)',
          itemHoverColor: 'var(--cvicse-sidebar-menu-child-hover-text)',
          itemSelectedBg: 'var(--cvicse-sidebar-menu-child-selected-bg)',
          itemSelectedColor: 'var(--cvicse-sidebar-menu-child-selected-text)',
          itemDisabledColor: 'var(--cvicse-sidebar-menu-disabled-text)',
          subMenuItemBg: 'var(--cvicse-sidebar-bg)',
          activeBarBorderWidth: 0,
        },
      },
    }),
    [],
  );

  const handleToggle = () => {
    const next = !mergedCollapsed;
    if (!isCollapsedControlled) {
      setInnerCollapsed(next);
    }
    onCollapsedChange?.(next);
  };

  const handleMenuSelect: MenuProps['onSelect'] = ({ key }) => {
    const nextKey = String(key);
    if (!isSelectedControlled) {
      setInnerSelectedKey(nextKey);
    }
    onSelect?.(nextKey);
  };

  const handleOpenChange = (keys: string[]) => {
    if (!isOpenControlled) {
      setInnerOpenKeys(keys);
    }
    onOpenChange?.(keys);
  };

  const handleMenuOpenChange: MenuProps['onOpenChange'] = (keys) => {
    if (mergedCollapsed) return;
    handleOpenChange(keys.map(String));
  };

  React.useLayoutEffect(() => {
    if (isSelectedControlled) return;
    if (innerSelectedKey && hasSelectableKey(items, innerSelectedKey)) return;
    if (innerSelectedKey === firstSelectableKey) return;
    setInnerSelectedKey(firstSelectableKey);
  }, [firstSelectableKey, innerSelectedKey, isSelectedControlled, items]);

  React.useEffect(() => {
    mergedOpenKeysRef.current = mergedOpenKeys;
  }, [mergedOpenKeys]);

  React.useEffect(() => {
    if (mergedCollapsed || selectedAncestorOpenKeys.length === 0) {
      return;
    }

    if (lastAutoExpandedSignatureRef.current === selectedAncestorSignature) {
      return;
    }

    lastAutoExpandedSignatureRef.current = selectedAncestorSignature;
    const currentOpenKeys = mergedOpenKeysRef.current;
    const nextOpenKeys = Array.from(new Set([...currentOpenKeys, ...selectedAncestorOpenKeys]));
    const isAlreadySynced =
      nextOpenKeys.length === currentOpenKeys.length &&
      nextOpenKeys.every((key, index) => key === currentOpenKeys[index]);

    if (isAlreadySynced) {
      return;
    }

    // 只在选中链路切换时补开祖先分组，保留后续手动收起的空间。
    if (isOpenControlled) {
      onOpenChange?.(nextOpenKeys);
      return;
    }

    setInnerOpenKeys(nextOpenKeys);
  }, [
    isOpenControlled,
    mergedCollapsed,
    onOpenChange,
    selectedAncestorSignature,
    selectedAncestorOpenKeys,
  ]);

  return (
    <aside
      className={cx(
        'cvicse-side-bar',
        styles.root,
        mergedCollapsed && styles.rootCollapsed,
        className,
        mergedCollapsed && 'is-collapsed',
      )}
      data-testid={testId}
      data-collapsed={mergedCollapsed ? 'true' : 'false'}
      style={
        {
          ...SIDE_BAR_RUNTIME_VARIABLES,
          ...explicitDimensionCssVariables,
          ...explicitWidthCssVariables,
          ...(style ?? {}),
        } as React.CSSProperties
      }
    >
      <style>{popupThemeStyleText}</style>
      {mergedShowHeader ? (
        <div
          className={cx(
            'cvicse-side-bar-header',
            styles.header,
            mergedCollapsed && styles.headerCollapsed,
          )}
          data-testid={headerTestId}
        >
          {typeof headerRender === 'function' ? (
            headerRender({ collapsed: mergedCollapsed })
          ) : (
            <div className={cx(styles.headerInner, mergedCollapsed && styles.headerInnerCollapsed)}>
              {/* Icon 区域：折叠态优先用 collapsedIcon，否则 fallback 到 icon */}
              {icon || collapsedIcon ? (
                <span
                  className={cx(styles.headerIcon, mergedCollapsed && styles.headerIconCollapsed)}
                >
                  {mergedCollapsed ? (collapsedIcon ?? icon) : icon}
                </span>
              ) : null}
              {/* Content 区域：展开态可见，折叠态淡出隐藏 */}
              <div
                className={cx(
                  styles.headerContent,
                  mergedCollapsed && styles.headerContentCollapsed,
                )}
                aria-hidden={mergedCollapsed || undefined}
              >
                {typeof headerContentRender === 'function' ? (
                  headerContentRender({ collapsed: mergedCollapsed })
                ) : mergedTitle ? (
                  <h4
                    className={cx(styles.title, mergedCollapsed && styles.titleCollapsed)}
                    aria-hidden={mergedCollapsed}
                    data-testid={titleTestId}
                  >
                    {mergedTitle}
                  </h4>
                ) : null}
              </div>
            </div>
          )}
        </div>
      ) : null}

      <div className={cx('cvicse-side-bar-menu', styles.menuWrap)} data-testid={menuTestId}>
        <ConfigProvider theme={menuThemeConfig} tooltip={tooltipConfig}>
          <Menu
            mode="inline"
            inlineCollapsed={mergedCollapsed}
            items={mergedItems}
            selectedKeys={mergedSelectedKeys}
            openKeys={mergedCollapsed ? undefined : mergedOpenKeys}
            onSelect={handleMenuSelect}
            onOpenChange={handleMenuOpenChange}
            style={customMenuStyle ?? menuInlineStyle}
            expandIcon={hasCustomExpandIcon ? menuExpandIcon : renderSubmenuExpandIcon}
            {...restMenuProps}
            inlineIndent={menuInlineIndent ?? 0}
          />
        </ConfigProvider>
      </div>

      <div
        className={cx(
          'cvicse-side-bar-footer',
          styles.footer,
          mergedCollapsed && styles.footerCollapsed,
        )}
        data-testid={footerTestId}
      >
        {footerRender ? (
          footerRender({ collapsed: mergedCollapsed, toggle: handleToggle })
        ) : (
          <ProButton
            type="text"
            className={styles.footerToggle}
            onClick={handleToggle}
            aria-label={mergedCollapsed ? '展开侧栏' : '收起侧栏'}
            data-testid={toggleTestId}
          >
            {mergedCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </ProButton>
        )}
      </div>
    </aside>
  );
};
