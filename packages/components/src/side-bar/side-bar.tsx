import React from 'react';
import { ConfigProvider, Menu } from 'antd';
import type { MenuProps, ThemeConfig } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/react-utils';
import { useLocale } from '../locale/useLocale.js';
import { useStyles } from './style/index.js';

const SIDE_BAR_RUNTIME_VARIABLES: Record<`--${string}`, string> = {
  '--cvicse-sidebar-bg': 'var(--cvicse-theme-sidebar-bg, var(--cvicse-color-primary, #1171ff))',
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

const extractCssVariables = (
  style?: React.CSSProperties,
): Record<`--${string}`, string | number> => {
  if (!style) return {};

  const cssVariableEntries = Object.entries(style).filter(
    ([key, value]) => key.startsWith('--') && value !== undefined && value !== null,
  );

  return Object.fromEntries(cssVariableEntries) as Record<`--${string}`, string | number>;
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
  headerRender?: ((params: { collapsed: boolean }) => React.ReactNode) | false;
  /** 是否展示顶部区域；未显式传入时会根据 title/icon/headerRender 自动判断 */
  showHeader?: boolean;
  /** 自定义底部区域（通常为折叠触发器）渲染逻辑 */
  footerRender?: (params: { collapsed: boolean; toggle: () => void }) => React.ReactNode;
  /** 侧边栏展开时的宽度，默认 220px */
  width?: number;
  /** 侧边栏折叠收起时的宽度，默认 64px (按 antd 标准) */
  collapsedWidth?: number;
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
  showHeader,
  footerRender,
  width = 220,
  collapsedWidth,
  style,
  dataTestid,
  ['data-testid']: explicitDataTestid,
  className,
}) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('SideBar');
  const shouldShowHeaderByInput =
    Boolean(title) || Boolean(icon) || typeof headerRender === 'function';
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
  const mergedSelectedKeys = [isSelectedControlled ? selectedKey : innerSelectedKey].filter(
    Boolean,
  );
  const mergedOpenKeys = isOpenControlled ? openKeys : innerOpenKeys;
  const popupThemeClassName = popupThemeIdRef.current;
  const headerTestId = createTestId(dataTestid ?? 'side-bar', 'header');
  const titleTestId = createTestId(dataTestid ?? 'side-bar', 'title');
  const menuTestId = createTestId(dataTestid ?? 'side-bar', 'menu');
  const footerTestId = createTestId(dataTestid ?? 'side-bar', 'footer');
  const toggleTestId = createTestId(createTestId(dataTestid ?? 'side-bar', 'toggle'), 'button');
  // antd Menu 折叠态内部宽度为 80px，加上 1.6px 边框 = 81.6
  const mergedCollapsedWidth = collapsedWidth ?? 81.6;
  const customCssVariables = React.useMemo(() => extractCssVariables(style), [style]);
  const popupThemeVariables = React.useMemo(
    () => ({
      ...SIDE_BAR_RUNTIME_VARIABLES,
      ...customCssVariables,
    }),
    [customCssVariables],
  );

  const popupThemeStyleText = React.useMemo(
    () => `
      .${popupThemeClassName} {
        ${Object.entries(popupThemeVariables)
          .map(([key, value]) => `${key}: ${String(value)};`)
          .join('\n')}
      }
    `,
    [popupThemeClassName, popupThemeVariables],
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
      data-collapsed={mergedCollapsed ? 'true' : 'false'}
      style={
        {
          ...SIDE_BAR_RUNTIME_VARIABLES,
          ...(style ?? {}),
          width: mergedCollapsed ? mergedCollapsedWidth : width,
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
              {icon ? <span className={styles.headerIcon}>{icon}</span> : null}
              {mergedTitle ? (
                <h4
                  className={cx(styles.title, mergedCollapsed && styles.titleCollapsed)}
                  aria-hidden={mergedCollapsed}
                  data-testid={titleTestId}
                >
                  {mergedTitle}
                </h4>
              ) : null}
            </div>
          )}
        </div>
      ) : null}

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
          <button
            type="button"
            className={styles.footerToggle}
            onClick={handleToggle}
            aria-label={mergedCollapsed ? '展开侧栏' : '收起侧栏'}
            data-testid={toggleTestId}
          >
            {mergedCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>
        )}
      </div>
    </aside>
  );
};
