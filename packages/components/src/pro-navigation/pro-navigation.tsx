import React, { useMemo } from 'react';
import { Dropdown, Menu } from 'antd';
import {
  AlertOutlined,
  AppstoreOutlined,
  BgColorsOutlined,
  BellOutlined,
  FullscreenOutlined,
  HomeOutlined,
  LogoutOutlined,
  ReloadOutlined,
  SearchOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useLocale } from '../locale/useLocale.js';
import { ProButton } from '../pro-button/index.js';
import { toggleFullscreenSafe } from '../shared/runtime.js';
import { useStyles } from './style/index.js';

export interface ProNavigationMenuItem {
  /** 菜单项标题 */
  title: string;
  /** 菜单项路由路径（唯一标识） */
  url: string;
  /** 菜单项图标 */
  icon?: React.ReactNode;
  /** 是否禁用 */
  disabled?: boolean;
  /** 子菜单项 */
  children?: ProNavigationMenuItem[];
}

export type ProNavigationThemeKey = 'light' | 'dark' | 'brand' | (string & {});

export interface ProNavigationThemeOption {
  /** 主题唯一标识 */
  key: ProNavigationThemeKey;
  /** 主题展示名称 */
  label: React.ReactNode;
  /** 主题项图标 */
  icon?: React.ReactNode;
  /** 是否禁用该主题项 */
  disabled?: boolean;
}

export interface ProNavigationUserMenuItem {
  /** 菜单项唯一标识 */
  key: string;
  /** 菜单项展示内容 */
  label: React.ReactNode;
  /** 菜单项图标 */
  icon?: React.ReactNode;
  /** 是否禁用 */
  disabled?: boolean;
  /** 危险态菜单项 */
  danger?: boolean;
  /** 菜单项点击回调 */
  onClick?: () => void;
}

export interface ProNavigationUserConfig {
  /** 用户名称 */
  name?: string;
  /** 用户触发区图标 */
  icon?: React.ReactNode;
  /** 用户菜单项 */
  menuItems?: ProNavigationUserMenuItem[];
  /** 点击触发区回调（无菜单时） */
  onClick?: () => void;
  /** 点击菜单项回调 */
  onMenuClick?: (key: string) => void;
}

export type ProNavigationActionType =
  | 'alert'
  | 'house'
  | 'search'
  | 'bell'
  | 'refresh'
  | 'fullScreen'
  | 'switch'
  | 'logout'
  | 'theme'
  | 'divider'
  | 'custom';

export interface ProNavigationActionItem {
  /** 动作唯一标识 */
  key: string;
  /** 动作类型 */
  type?: ProNavigationActionType;
  /** 动作图标 */
  icon?: React.ReactNode;
  /** 动作文本 */
  label?: React.ReactNode;
  /** 是否禁用 */
  disabled?: boolean;
  /** 危险态按钮 */
  danger?: boolean;
  /** 点击动作回调 */
  onClick?: () => void;
}

export interface ProNavigationProps {
  /** 顶部左侧内容（如品牌图标、系统 Logo） */
  leftContent?: React.ReactNode;
  /** 是否展示顶部菜单区，默认 true */
  showMenu?: boolean;
  /** 导航菜单数据配置 */
  data?: ProNavigationMenuItem[];
  /** 默认选中的菜单项（非受控模式） */
  defaultActiveKey?: string;
  /** 当前选中的菜单项（受控模式） */
  activeKey?: string;
  /** 菜单项被点击时的回调 */
  onSelect?: MenuProps['onSelect'];
  /** 点击“全屏”按钮回调 */
  onFullScreen?: () => void;
  /** 顶部动作区配置（推荐） */
  actions?: ProNavigationActionItem[];
  /** 用户区配置（推荐） */
  user?: ProNavigationUserConfig;
  /** 可切换主题选项 */
  themeOptions?: ProNavigationThemeOption[];
  /** 当前激活主题 key */
  currentThemeKey?: ProNavigationThemeKey;
  /** 主题切换回调，由外层 ProConfigProvider 处理主题落地 */
  onThemeChange?: (themeKey: ProNavigationThemeKey) => void;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 附加的 CSS 类名 */
  className?: string;
  /** 右侧扩展区域（用于挂载自定义下拉等） */
  rightExtra?: React.ReactNode;
  /** 头部背景色 */
  headerBgColor?: string;
}

function toMenuItems(
  data: ProNavigationMenuItem[],
  popupClassName: string,
): NonNullable<MenuProps['items']> {
  return data.map((item) => {
    if (item.children?.length) {
      return {
        key: item.url,
        label: item.title,
        icon: item.icon,
        disabled: item.disabled,
        popupClassName,
        children: toMenuItems(item.children, popupClassName),
      };
    }

    return {
      key: item.url,
      label: item.title,
      icon: item.icon,
      disabled: item.disabled,
    };
  });
}

function getFirstNavigationKey(data: ProNavigationMenuItem[]): string {
  for (const item of data) {
    if (item.disabled) {
      continue;
    }

    if (item.children?.length) {
      const childKey = getFirstNavigationKey(item.children);
      if (childKey) {
        return childKey;
      }
    }

    return item.url;
  }

  return '';
}

function hasNavigationKey(data: ProNavigationMenuItem[], targetKey: string): boolean {
  for (const item of data) {
    if (item.disabled) {
      continue;
    }

    if (item.url === targetKey) {
      return true;
    }

    if (item.children?.length && hasNavigationKey(item.children, targetKey)) {
      return true;
    }
  }

  return false;
}

export const ProNavigation: React.FC<ProNavigationProps> = ({
  leftContent,
  showMenu = true,
  data = [],
  defaultActiveKey,
  activeKey,
  onSelect,
  onFullScreen,
  actions,
  user,
  themeOptions,
  currentThemeKey,
  onThemeChange,
  dataTestid,
  className,
  rightExtra,
  headerBgColor,
}) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('ProNavigation');
  const scope = dataTestid ?? 'pro-navigation';
  const popupThemeClassNameRef = React.useRef(
    `cvicse-pro-navigation-popup-${Math.random().toString(36).slice(2, 10)}`,
  );
  const isActiveControlled = activeKey !== undefined;
  const [innerActiveKey, setInnerActiveKey] = React.useState(defaultActiveKey);
  const firstNavigationKey = useMemo(() => getFirstNavigationKey(data), [data]);
  const defaultThemeOptions = useMemo<ProNavigationThemeOption[]>(
    () => [
      { key: 'light', label: locale.lightThemeLabel },
      { key: 'dark', label: locale.darkThemeLabel },
      { key: 'brand', label: locale.brandThemeLabel },
    ],
    [locale],
  );
  const mergedThemeOptions = themeOptions?.length ? themeOptions : defaultThemeOptions;
  const mergedActions = useMemo(() => actions ?? [], [actions]);
  const mergedUser = useMemo<ProNavigationUserConfig | undefined>(() => {
    return user;
  }, [user]);

  const popupThemeClassName = popupThemeClassNameRef.current;
  const popupClassName = useMemo(
    () => cx(styles.menuPopup, popupThemeClassName),
    [cx, popupThemeClassName, styles.menuPopup],
  );
  const selectedKeys = useMemo(() => {
    const mergedActiveKey = isActiveControlled ? activeKey : innerActiveKey;
    return mergedActiveKey ? [mergedActiveKey] : undefined;
  }, [activeKey, innerActiveKey, isActiveControlled]);
  const items = useMemo<NonNullable<MenuProps['items']>>(
    () => toMenuItems(data, popupClassName),
    [data, popupClassName],
  );
  const popupThemeStyleText = useMemo(
    () => `
      .${popupThemeClassName} {
        --cvicse-pro-navigation-bg: ${
          headerBgColor ??
          'var(--cvicse-theme-navigation-bg, var(--cvicse-fill-color-blank, #ffffff))'
        };
        --cvicse-pro-navigation-menu-text: var(--cvicse-theme-navigation-menu-text, var(--cvicse-theme-navigation-text, var(--cvicse-text-color-primary, #33383d)));
        --cvicse-pro-navigation-menu-hover-text: var(--cvicse-theme-navigation-menu-hover-text, var(--cvicse-pro-navigation-menu-text));
        --cvicse-pro-navigation-menu-hover-bg: var(--cvicse-theme-navigation-menu-hover-bg, transparent);
        --cvicse-pro-navigation-menu-selected-text: var(--cvicse-theme-navigation-menu-selected-text, var(--cvicse-theme-navigation-active-text, var(--cvicse-color-primary, #1171ff)));
        --cvicse-pro-navigation-menu-selected-bg: var(--cvicse-theme-navigation-menu-selected-bg, transparent);
        --cvicse-pro-navigation-menu-selected-indicator: var(--cvicse-theme-navigation-menu-selected-indicator, var(--cvicse-pro-navigation-menu-selected-text));
        --cvicse-pro-navigation-menu-disabled-text: var(--cvicse-theme-navigation-menu-disabled-text, var(--cvicse-text-color-disabled, #c5cacf));
        --cvicse-pro-navigation-menu-disabled-bg: var(--cvicse-theme-navigation-menu-disabled-bg, transparent);
        --cvicse-pro-navigation-menu-popup-hover-text: var(--cvicse-theme-navigation-menu-popup-hover-text, var(--cvicse-pro-navigation-menu-hover-text));
        --cvicse-pro-navigation-menu-popup-hover-bg: var(--cvicse-theme-navigation-menu-popup-hover-bg, var(--cvicse-pro-navigation-menu-hover-bg));
        --cvicse-pro-navigation-menu-popup-selected-text: var(--cvicse-theme-navigation-menu-popup-selected-text, var(--cvicse-pro-navigation-menu-selected-text));
        --cvicse-pro-navigation-menu-popup-selected-bg: var(--cvicse-theme-navigation-menu-popup-selected-bg, var(--cvicse-pro-navigation-menu-selected-bg));
        --cvicse-pro-navigation-menu-popup-disabled-text: var(--cvicse-theme-navigation-menu-popup-disabled-text, var(--cvicse-pro-navigation-menu-disabled-text));
        --cvicse-pro-navigation-menu-popup-disabled-bg: var(--cvicse-theme-navigation-menu-popup-disabled-bg, var(--cvicse-pro-navigation-menu-disabled-bg));
      }
    `,
    [headerBgColor, popupThemeClassName],
  );
  const shouldRenderMenu = showMenu && items.length > 0;

  const handleMenuSelect = React.useCallback<NonNullable<MenuProps['onSelect']>>(
    (info) => {
      if (!isActiveControlled) {
        setInnerActiveKey(String(info.key));
      }
      onSelect?.(info);
    },
    [isActiveControlled, onSelect],
  );

  React.useEffect(() => {
    if (isActiveControlled) {
      return;
    }

    if (innerActiveKey && hasNavigationKey(data, innerActiveKey)) {
      return;
    }

    if (innerActiveKey === firstNavigationKey) {
      return;
    }

    setInnerActiveKey(firstNavigationKey || undefined);
  }, [data, firstNavigationKey, innerActiveKey, isActiveControlled]);

  const toggleFullScreen = React.useCallback(() => {
    void toggleFullscreenSafe();
    onFullScreen?.();
  }, [onFullScreen]);

  const handleActionClick = React.useCallback(
    (action: ProNavigationActionItem) => {
      if (action.type === 'fullScreen') {
        toggleFullScreen();
        action.onClick?.();
        return;
      }

      action.onClick?.();
    },
    [toggleFullScreen],
  );

  const actionIconMap = React.useMemo<Record<string, React.ReactNode>>(
    () => ({
      alert: <AlertOutlined />,
      house: <HomeOutlined />,
      search: <SearchOutlined />,
      bell: <BellOutlined />,
      refresh: <ReloadOutlined />,
      fullScreen: <FullscreenOutlined />,
      switch: <AppstoreOutlined />,
      logout: <LogoutOutlined />,
      theme: <BgColorsOutlined />,
    }),
    [],
  );
  const userMenuItems = useMemo<NonNullable<MenuProps['items']>>(
    () =>
      (mergedUser?.menuItems ?? []).map((item) => ({
        key: item.key,
        icon: item.icon,
        danger: item.danger,
        disabled: item.disabled,
        label: <span data-testid={`${scope}-user-menu-item-${item.key}`}>{item.label}</span>,
      })),
    [mergedUser?.menuItems, scope],
  );
  const userMenuItemMap = useMemo(
    () => new Map((mergedUser?.menuItems ?? []).map((item) => [item.key, item])),
    [mergedUser?.menuItems],
  );
  const themeOptionMap = useMemo(
    () => new Map(mergedThemeOptions.map((item) => [String(item.key), item])),
    [mergedThemeOptions],
  );
  const themeMenuItems = useMemo<MenuProps['items']>(
    () =>
      mergedThemeOptions.map((item) => ({
        key: String(item.key),
        icon: item.icon,
        disabled: item.disabled,
        label: <span data-testid={`${scope}-theme-option-${item.key}`}>{item.label}</span>,
      })),
    [mergedThemeOptions, scope],
  );
  const userNameNode = mergedUser?.name ? (
    <span className={styles.userName}>{mergedUser.name}</span>
  ) : null;

  return (
    <div
      className={cx(styles.root, className)}
      data-testid={createTestId(scope, 'navigation')}
      style={
        {
          '--cvicse-pro-navigation-bg':
            headerBgColor ??
            'var(--cvicse-theme-navigation-bg, var(--cvicse-fill-color-blank, #ffffff))',
          '--cvicse-pro-navigation-text':
            'var(--cvicse-theme-navigation-text, var(--cvicse-text-color-primary, #33383d))',
          '--cvicse-pro-navigation-icon':
            'var(--cvicse-theme-navigation-icon, var(--cvicse-pro-navigation-text))',
          '--cvicse-pro-navigation-divider':
            'var(--cvicse-theme-navigation-divider, var(--cvicse-border-color, #d4dce7))',
          '--cvicse-pro-navigation-active-text':
            'var(--cvicse-theme-navigation-active-text, var(--cvicse-color-primary, #1171ff))',
          '--cvicse-pro-navigation-menu-text':
            'var(--cvicse-theme-navigation-menu-text, var(--cvicse-theme-navigation-text, var(--cvicse-text-color-primary, #33383d)))',
          '--cvicse-pro-navigation-menu-hover-text':
            'var(--cvicse-theme-navigation-menu-hover-text, var(--cvicse-pro-navigation-menu-text))',
          '--cvicse-pro-navigation-menu-hover-bg':
            'var(--cvicse-theme-navigation-menu-hover-bg, transparent)',
          '--cvicse-pro-navigation-menu-selected-text':
            'var(--cvicse-theme-navigation-menu-selected-text, var(--cvicse-theme-navigation-active-text, var(--cvicse-color-primary, #1171ff)))',
          '--cvicse-pro-navigation-menu-selected-bg':
            'var(--cvicse-theme-navigation-menu-selected-bg, transparent)',
          '--cvicse-pro-navigation-menu-selected-indicator':
            'var(--cvicse-theme-navigation-menu-selected-indicator, var(--cvicse-pro-navigation-menu-selected-text))',
          '--cvicse-pro-navigation-menu-disabled-text':
            'var(--cvicse-theme-navigation-menu-disabled-text, var(--cvicse-text-color-disabled, #c5cacf))',
          '--cvicse-pro-navigation-menu-disabled-bg':
            'var(--cvicse-theme-navigation-menu-disabled-bg, transparent)',
          '--cvicse-pro-navigation-action-text':
            'var(--cvicse-theme-navigation-action-text, var(--cvicse-theme-navigation-icon, var(--cvicse-text-color-regular, #64696e)))',
          '--cvicse-pro-navigation-action-hover-text':
            'var(--cvicse-theme-navigation-action-hover-text, var(--cvicse-pro-navigation-action-text))',
          '--cvicse-pro-navigation-action-hover-bg':
            'var(--cvicse-theme-navigation-action-hover-bg, var(--cvicse-fill-color-extra-light, #f0f7ff))',
          '--cvicse-pro-navigation-action-active-text':
            'var(--cvicse-theme-navigation-action-active-text, var(--cvicse-pro-navigation-action-hover-text))',
          '--cvicse-pro-navigation-action-active-bg':
            'var(--cvicse-theme-navigation-action-active-bg, var(--cvicse-pro-navigation-action-hover-bg))',
          '--cvicse-pro-navigation-action-disabled-text':
            'var(--cvicse-theme-navigation-action-disabled-text, var(--cvicse-text-color-disabled, #c5cacf))',
          '--cvicse-pro-navigation-action-disabled-bg':
            'var(--cvicse-theme-navigation-action-disabled-bg, transparent)',
        } as React.CSSProperties
      }
    >
      <style>{popupThemeStyleText}</style>
      {leftContent ? (
        <div className={styles.leftContent} data-testid={createTestId(scope, 'logo-section')}>
          {leftContent}
        </div>
      ) : null}
      {shouldRenderMenu ? (
        <div className={styles.menuSection} data-testid={createTestId(scope, 'menu-section')}>
          <Menu
            mode="horizontal"
            selectedKeys={selectedKeys}
            onSelect={handleMenuSelect}
            items={items}
            overflowedIndicatorPopupClassName={popupClassName}
          />
        </div>
      ) : (
        <div className={styles.menuSpacer} data-testid={createTestId(scope, 'menu-spacer')} />
      )}
      <div className={styles.actions} data-testid={createTestId(scope, 'actions')}>
        {mergedActions.map((action) => {
          const actionType = action.type ?? 'custom';
          const actionKey = `action-${action.key}`;

          if (actionType === 'divider') {
            return (
              <span
                key={action.key}
                className={styles.divider}
                data-testid={createTestId(scope, 'divider')}
              >
                |
              </span>
            );
          }

          if (actionType === 'theme') {
            return (
              <Dropdown
                key={action.key}
                trigger={['click']}
                menu={{
                  items: themeMenuItems,
                  selectedKeys: currentThemeKey ? [String(currentThemeKey)] : undefined,
                  onClick: ({ key }) => {
                    const target = themeOptionMap.get(String(key));
                    if (!target || target.disabled) {
                      return;
                    }
                    onThemeChange?.(target.key);
                  },
                }}
              >
                <ProButton
                  type="text"
                  size="small"
                  disabled={action.disabled}
                  danger={action.danger}
                  dataTestid={createTestId(scope, actionKey)}
                >
                  {action.icon ?? actionIconMap.theme}
                  {action.label}
                </ProButton>
              </Dropdown>
            );
          }

          const actionIcon = action.icon ?? actionIconMap[actionType];
          const actionLabel = action.label ?? (!actionIcon ? action.key : null);

          return (
            <ProButton
              key={action.key}
              type="text"
              size="small"
              disabled={action.disabled}
              danger={action.danger}
              onClick={() => handleActionClick(action)}
              dataTestid={createTestId(scope, actionKey)}
            >
              {actionIcon}
              {actionLabel}
            </ProButton>
          );
        })}
        {rightExtra}
        {mergedUser && userMenuItems.length > 0 ? (
          <Dropdown
            trigger={['click']}
            menu={{
              items: userMenuItems,
              onClick: ({ key }) => {
                const target = userMenuItemMap.get(String(key));
                target?.onClick?.();
                mergedUser.onMenuClick?.(String(key));
              },
            }}
          >
            <ProButton type="text" size="small" dataTestid={createTestId(scope, 'user-trigger')}>
              {mergedUser.icon ?? <UserOutlined />}
              {userNameNode}
            </ProButton>
          </Dropdown>
        ) : null}
        {mergedUser && userMenuItems.length === 0 ? (
          <ProButton
            type="text"
            size="small"
            onClick={mergedUser.onClick}
            dataTestid={createTestId(scope, 'user-trigger')}
          >
            {mergedUser.icon ?? <UserOutlined />}
            {userNameNode}
          </ProButton>
        ) : null}
      </div>
    </div>
  );
};
