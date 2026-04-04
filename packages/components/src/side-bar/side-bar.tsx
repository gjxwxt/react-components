import React from 'react';
import { ConfigProvider, Menu } from 'antd';
import type { MenuProps, ThemeConfig } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button/index.js';
import { useLocale } from '../locale/useLocale.js';
import { useStyles } from './style/index.js';

export type SideBarTheme = 'brand' | 'dark' | 'light';

export interface SideBarThemeTokens {
  sidebarBg: string;
  sidebarBorderColor: string;
  headerTextColor: string;
  menuTextColor: string;
  menuHoverBg: string;
  menuHoverTextColor: string;
  menuSelectedBg: string;
  menuSelectedTextColor: string;
  menuSelectedBarColor: string;
  menuParentOpenBg: string;
  menuParentOpenTextColor: string;
  menuDisabledTextColor: string;
  menuDisabledBgColor: string;
  footerToggleTextColor: string;
  footerToggleHoverBg: string;
}

const darkPreset: SideBarThemeTokens = {
  sidebarBg: 'var(--cvicse-theme-sidebar-dark-bg, #171f2d)',
  sidebarBorderColor: 'var(--cvicse-theme-sidebar-dark-border-color, #2a3447)',
  headerTextColor: 'var(--cvicse-theme-sidebar-dark-header-text, #e7ebf3)',
  menuTextColor: 'var(--cvicse-theme-sidebar-dark-menu-text, #abb4c4)',
  menuHoverBg: 'var(--cvicse-theme-sidebar-dark-menu-hover-bg, #243347)',
  menuHoverTextColor: 'var(--cvicse-theme-sidebar-dark-menu-hover-text, #e6edf8)',
  menuSelectedBg: 'var(--cvicse-theme-sidebar-dark-menu-selected-bg, #1f6feb)',
  menuSelectedTextColor: 'var(--cvicse-theme-sidebar-dark-menu-selected-text, #ffffff)',
  menuSelectedBarColor: 'var(--cvicse-theme-sidebar-dark-menu-selected-bar, #7db8ff)',
  menuParentOpenBg:
    'var(--cvicse-theme-sidebar-dark-menu-parent-open-bg, rgba(255, 255, 255, 0.08))',
  menuParentOpenTextColor: 'var(--cvicse-theme-sidebar-dark-menu-parent-open-text, #cdd5e5)',
  menuDisabledBgColor: 'var(--cvicse-theme-sidebar-dark-menu-disabled-bg, #2a3447)',
  menuDisabledTextColor: 'var(--cvicse-theme-sidebar-dark-menu-disabled-text, #6e7891)',
  footerToggleTextColor: 'var(--cvicse-theme-sidebar-dark-footer-toggle-text, #d9e2f2)',
  footerToggleHoverBg: 'var(--cvicse-theme-sidebar-dark-footer-toggle-hover-bg, #2a3447)',
};

const lightPreset: SideBarThemeTokens = {
  sidebarBg: 'var(--cvicse-theme-sidebar-light-bg, var(--cvicse-fill-color-blank, #ffffff))',
  sidebarBorderColor:
    'var(--cvicse-theme-sidebar-light-border-color, var(--cvicse-border-color-extra-light, #e9ecef))',
  headerTextColor:
    'var(--cvicse-theme-sidebar-light-header-text, var(--cvicse-text-color-primary, #1f2329))',
  menuTextColor:
    'var(--cvicse-theme-sidebar-light-menu-text, var(--cvicse-text-color-primary, #1f2329))',
  menuHoverBg: 'var(--cvicse-theme-sidebar-light-menu-hover-bg, #f1f4f8)',
  menuHoverTextColor:
    'var(--cvicse-theme-sidebar-light-menu-hover-text, var(--cvicse-text-color-primary, #1f2329))',
  menuSelectedBg:
    'var(--cvicse-theme-sidebar-light-menu-selected-bg, var(--cvicse-color-primary-light-9, #eaf3ff))',
  menuSelectedTextColor:
    'var(--cvicse-theme-sidebar-light-menu-selected-text, var(--cvicse-color-primary, #1171ff))',
  menuSelectedBarColor:
    'var(--cvicse-theme-sidebar-light-menu-selected-bar, var(--cvicse-color-primary, #1171ff))',
  menuParentOpenBg: 'var(--cvicse-theme-sidebar-light-menu-parent-open-bg, #f4f8ff)',
  menuParentOpenTextColor: 'var(--cvicse-theme-sidebar-light-menu-parent-open-text, #42526e)',
  menuDisabledBgColor: 'var(--cvicse-theme-sidebar-light-menu-disabled-bg, #f1f4f8)',
  menuDisabledTextColor:
    'var(--cvicse-theme-sidebar-light-menu-disabled-text, var(--cvicse-text-color-secondary, #b7bdc9))',
  footerToggleTextColor:
    'var(--cvicse-theme-sidebar-light-footer-toggle-text, var(--cvicse-text-color-primary, #1f2329))',
  footerToggleHoverBg: 'var(--cvicse-theme-sidebar-light-footer-toggle-hover-bg, #f1f4f8)',
};

const brandPreset: SideBarThemeTokens = {
  sidebarBg: 'var(--cvicse-theme-sidebar-bg, var(--cvicse-color-primary, #1171ff))',
  sidebarBorderColor:
    'var(--cvicse-theme-sidebar-border-color, var(--cvicse-color-primary, #1171ff))',
  headerTextColor:
    'var(--cvicse-theme-sidebar-header-text, var(--cvicse-fill-color-blank, #ffffff))',
  menuTextColor: 'var(--cvicse-theme-sidebar-menu-text, var(--cvicse-fill-color-blank, #ffffff))',
  menuHoverBg:
    'var(--cvicse-theme-sidebar-menu-hover-bg, var(--cvicse-color-primary-light-9, #eaf3ff))',
  menuHoverTextColor: 'var(--cvicse-theme-sidebar-menu-hover-text, #0050b3)',
  menuSelectedBg: 'var(--cvicse-theme-sidebar-menu-selected-bg, #f0f5ff)',
  menuSelectedTextColor: 'var(--cvicse-theme-sidebar-menu-selected-text, #237cff)',
  menuSelectedBarColor:
    'var(--cvicse-theme-sidebar-menu-selected-bar, var(--cvicse-color-primary, #1171ff))',
  menuParentOpenBg:
    'var(--cvicse-theme-sidebar-menu-parent-open-bg, var(--cvicse-color-primary, #1171ff))',
  menuParentOpenTextColor:
    'var(--cvicse-theme-sidebar-menu-parent-open-text, var(--cvicse-fill-color-blank, #ffffff))',
  menuDisabledBgColor:
    'var(--cvicse-theme-sidebar-menu-disabled-bg, var(--cvicse-color-primary-light-9, #eaf3ff))',
  menuDisabledTextColor:
    'var(--cvicse-theme-sidebar-menu-disabled-text, var(--cvicse-text-color-secondary, #8c8c8c))',
  footerToggleTextColor:
    'var(--cvicse-theme-sidebar-footer-toggle-text, var(--cvicse-fill-color-blank, #ffffff))',
  footerToggleHoverBg:
    'var(--cvicse-theme-sidebar-footer-toggle-hover-bg, rgba(255, 255, 255, 0.16))',
};

export const SIDE_BAR_THEME_PRESETS: Record<SideBarTheme, SideBarThemeTokens> = {
  brand: brandPreset,
  dark: darkPreset,
  light: lightPreset,
};

const getFirstSelectableKey = (items: NonNullable<MenuProps['items']>): string => {
  for (const item of items) {
    if (!item || item.type === 'divider') continue;

    if (item.type === 'group') {
      const groupChildKey = item.children ? getFirstSelectableKey(item.children) : '';
      if (groupChildKey) return groupChildKey;
      continue;
    }

    if ('children' in item && item.children?.length) {
      const childKey = getFirstSelectableKey(item.children);
      if (childKey) return childKey;
    }

    if ('key' in item && item.key && !('disabled' in item && item.disabled))
      return String(item.key);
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

    if (
      'key' in item &&
      item.key &&
      String(item.key) === targetKey &&
      !('disabled' in item && item.disabled)
    ) {
      return true;
    }

    if ('children' in item && item.children?.length && hasSelectableKey(item.children, targetKey)) {
      return true;
    }
  }

  return false;
};

const mapPopupMenuItems = (
  items: NonNullable<MenuProps['items']>,
  popupClassName: string,
): NonNullable<MenuProps['items']> =>
  items.map((item) => {
    if (
      !item ||
      item.type === 'divider' ||
      item.type === 'group' ||
      !('children' in item) ||
      !item.children
    ) {
      return item;
    }

    return {
      ...item,
      popupClassName,
      children: mapPopupMenuItems(item.children, popupClassName),
    };
  });

export interface SideBarProps {
  /** 侧边栏顶部标题 */
  title?: React.ReactNode;
  /** 侧边栏顶部图标 (Logo) */
  icon?: React.ReactNode;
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
  /** 自定义顶部区域渲染逻辑 */
  headerRender?: (params: { collapsed: boolean }) => React.ReactNode;
  /** 自定义底部区域（通常为折叠触发器）渲染逻辑 */
  footerRender?: (params: { collapsed: boolean; toggle: () => void }) => React.ReactNode;
  /** 侧边栏展开时的宽度，默认 220px */
  width?: number;
  /** 侧边栏折叠收起时的宽度，默认 64px (按 antd 标准) */
  collapsedWidth?: number;
  /** 预设的主题风格 */
  theme?: SideBarTheme;
  /** 局部主题 Token 定制，用于细粒度控制颜色 */
  themeTokens?: Partial<SideBarThemeTokens>;
  /** 菜单的背景色（优先级高于 themeTokens） */
  menuBackgroundColor?: string;
  /** 容器级内联样式 */
  style?: React.CSSProperties;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
  /** 附加的 CSS 类名 */
  className?: string;
}

const getSideBarVariables = (theme: SideBarThemeTokens, sidebarBg: string) => ({
  '--cvicse-sidebar-bg': sidebarBg,
  '--cvicse-sidebar-border-color': theme.sidebarBorderColor,
  '--cvicse-sidebar-header-text': theme.headerTextColor,
  '--cvicse-sidebar-menu-text': theme.menuTextColor,
  '--cvicse-sidebar-menu-hover-bg': theme.menuHoverBg,
  '--cvicse-sidebar-menu-hover-text': theme.menuHoverTextColor,
  '--cvicse-sidebar-menu-disabled-bg': theme.menuDisabledBgColor,
  '--cvicse-sidebar-menu-disabled-text': theme.menuDisabledTextColor,
  '--cvicse-sidebar-menu-selected-bg': theme.menuSelectedBg,
  '--cvicse-sidebar-menu-selected-text': theme.menuSelectedTextColor,
  '--cvicse-sidebar-menu-selected-bar': theme.menuSelectedBarColor,
  '--cvicse-sidebar-menu-parent-open-bg': theme.menuParentOpenBg,
  '--cvicse-sidebar-menu-parent-open-text': theme.menuParentOpenTextColor,
  '--cvicse-sidebar-footer-toggle-text': theme.footerToggleTextColor,
  '--cvicse-sidebar-footer-toggle-hover-bg': theme.footerToggleHoverBg,
});

export const SideBar: React.FC<SideBarProps> = ({
  title,
  icon,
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
  footerRender,
  width = 220,
  collapsedWidth,
  theme = 'brand',
  themeTokens,
  menuBackgroundColor,
  style,
  dataTestid,
  ['data-testid']: explicitDataTestid,
  className,
}) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('SideBar');
  const mergedTitle = title ?? locale.title;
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
  const mergedSelectedKeys = [isSelectedControlled ? selectedKey : innerSelectedKey].filter(
    Boolean,
  );
  const mergedOpenKeys = isOpenControlled ? openKeys : innerOpenKeys;
  const popupThemeClassName = popupThemeIdRef.current;
  const headerTestId = createTestId(dataTestid ?? 'side-bar', 'header');
  const titleTestId = createTestId(dataTestid ?? 'side-bar', 'title');
  const menuTestId = createTestId(dataTestid ?? 'side-bar', 'menu');
  const footerTestId = createTestId(dataTestid ?? 'side-bar', 'footer');
  // antd Menu 折叠态内部宽度为 80px，加上 1.6px 边框 = 81.6
  const mergedCollapsedWidth = collapsedWidth ?? 81.6;
  const mergedTheme = React.useMemo(
    () => ({
      ...SIDE_BAR_THEME_PRESETS[theme],
      ...themeTokens,
    }),
    [theme, themeTokens],
  );
  const mergedSidebarBg = menuBackgroundColor || mergedTheme.sidebarBg;

  const sidebarVariables = React.useMemo(
    () => getSideBarVariables(mergedTheme, mergedSidebarBg),
    [mergedTheme, mergedSidebarBg],
  );

  const popupThemeStyleText = React.useMemo(
    () => `
      .${popupThemeClassName} {
        ${Object.entries(sidebarVariables)
          .map(([key, value]) => `${key}: ${value};`)
          .join('\n')}
      }
    `,
    [popupThemeClassName, sidebarVariables],
  );

  const mergedItems = React.useMemo(
    () => mapPopupMenuItems(items, cx(styles.popupMenu, popupThemeClassName)),
    [cx, items, popupThemeClassName, styles.popupMenu],
  );
  const firstSelectableKey = React.useMemo(() => getFirstSelectableKey(items), [items]);

  const menuThemeConfig = React.useMemo<ThemeConfig>(
    () => ({
      inherit: true, // 继承父级 ConfigProvider
      components: {
        Menu: {
          itemBg: mergedSidebarBg,
          itemColor: mergedTheme.menuTextColor,
          itemHoverBg: mergedTheme.menuHoverBg,
          itemHoverColor: mergedTheme.menuHoverTextColor,
          itemSelectedBg: mergedTheme.menuSelectedBg,
          itemSelectedColor: mergedTheme.menuSelectedTextColor,
          itemDisabledColor: mergedTheme.menuDisabledTextColor,
          subMenuItemBg: mergedSidebarBg,
          activeBarBorderWidth: 0,
        },
      },
    }),
    [mergedSidebarBg, mergedTheme],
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

  React.useLayoutEffect(() => {
    if (isSelectedControlled) return;
    if (innerSelectedKey && hasSelectableKey(items, innerSelectedKey)) return;
    if (innerSelectedKey === firstSelectableKey) return;
    setInnerSelectedKey(firstSelectableKey);
  }, [firstSelectableKey, innerSelectedKey, isSelectedControlled, items]);

  return (
    <aside
      className={cx('cvicse-side-bar', styles.root, className, mergedCollapsed && 'is-collapsed')}
      data-testid={testId}
      data-theme={theme}
      data-collapsed={mergedCollapsed ? 'true' : 'false'}
      style={
        {
          ...(style ?? {}),
          width: mergedCollapsed ? mergedCollapsedWidth : width,
          backgroundColor: mergedSidebarBg,
          ...sidebarVariables,
        } as React.CSSProperties
      }
    >
      <style>{popupThemeStyleText}</style>
      <div
        className={cx(
          'cvicse-side-bar-header',
          styles.header,
          mergedCollapsed && styles.headerCollapsed,
        )}
        data-testid={headerTestId}
      >
        {headerRender ? (
          headerRender({ collapsed: mergedCollapsed })
        ) : (
          <div className={cx(styles.headerInner, mergedCollapsed && styles.headerInnerCollapsed)}>
            {icon ? <span className={styles.headerIcon}>{icon}</span> : null}
            <h4
              className={cx(styles.title, mergedCollapsed && styles.titleCollapsed)}
              aria-hidden={mergedCollapsed}
              data-testid={titleTestId}
            >
              {mergedTitle}
            </h4>
          </div>
        )}
      </div>

      <div
        className={cx(
          'cvicse-side-bar-menu',
          styles.menuWrap,
          mergedCollapsed && styles.menuWrapCollapsed,
        )}
        data-testid={menuTestId}
      >
        <ConfigProvider theme={menuThemeConfig}>
          <Menu
            mode="inline"
            inlineCollapsed={mergedCollapsed}
            items={mergedItems}
            selectedKeys={mergedSelectedKeys}
            openKeys={mergedOpenKeys}
            onSelect={handleMenuSelect}
            onOpenChange={(keys) => handleOpenChange(keys.map(String))}
            style={{
              backgroundColor: mergedSidebarBg,
              borderInlineEnd: 'none',
            }}
            {...menuProps}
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
            size="small"
            className={styles.footerToggle}
            onClick={handleToggle}
            aria-label={mergedCollapsed ? '展开侧栏' : '收起侧栏'}
            icon={mergedCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            dataTestid={createTestId(dataTestid ?? 'side-bar', 'toggle')}
          />
        )}
      </div>
    </aside>
  );
};
