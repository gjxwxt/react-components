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

export interface ProNavigationActionConfig {
  /** 是否显示查看告警按钮 */
  showAlertButton?: boolean;
  /** 是否显示退出登录按钮 */
  showLogoutButton?: boolean;
  /** 是否显示返回工作台/首页按钮 */
  showHouseButton?: boolean;
  /** 是否显示全局搜索按钮 */
  showSearchButton?: boolean;
  /** 是否显示消息通知按钮 */
  showBellButton?: boolean;
  /** 是否显示页面刷新按钮 */
  showRefreshButton?: boolean;
  /** 是否显示全屏切换按钮 */
  showFullButton?: boolean;
  /** 是否显示头像旁的分割线 */
  showDivider?: boolean;
  /** 是否显示用户头像区 */
  showUserInfo?: boolean;
  /** 是否显示租户/系统切换按钮 */
  showSwitchButton?: boolean;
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
  /** 登录用户姓名 */
  userName?: string;
  /** 默认选中的菜单项（非受控模式） */
  defaultActiveKey?: string;
  /** 当前选中的菜单项（受控模式） */
  activeKey?: string;
  /** 菜单项被点击时的回调 */
  onSelect?: MenuProps['onSelect'];
  /** 点击“告警”按钮回调 */
  onAlert?: () => void;
  /** 点击“退出登录”按钮回调 */
  onLogout?: () => void;
  /** 点击“系统/租户切换”按钮回调 */
  onSwitch?: () => void;
  /** 点击“首页/工作台”按钮回调 */
  onHouse?: () => void;
  /** 点击“搜索”按钮回调 */
  onSearch?: () => void;
  /** 点击“消息”按钮回调 */
  onBell?: () => void;
  /** 点击“刷新”按钮回调 */
  onRefresh?: () => void;
  /** 点击“全屏”按钮回调 */
  onFullScreen?: () => void;
  /** 点击“头像区”回调 */
  onUserInfo?: () => void;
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
  /** 右侧功能按钮的显示隐藏配置 */
  buttonConfig?: ProNavigationActionConfig;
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

function toLegacyActions(config: Required<ProNavigationActionConfig>): ProNavigationActionItem[] {
  const actions: ProNavigationActionItem[] = [];

  if (config.showAlertButton) {
    actions.push({ key: 'alert', type: 'alert' });
  }
  if (config.showHouseButton) {
    actions.push({ key: 'house', type: 'house' });
  }
  if (config.showSearchButton) {
    actions.push({ key: 'search', type: 'search' });
  }
  if (config.showBellButton) {
    actions.push({ key: 'bell', type: 'bell' });
  }
  if (config.showRefreshButton) {
    actions.push({ key: 'refresh', type: 'refresh' });
  }
  if (config.showFullButton) {
    actions.push({ key: 'full-screen', type: 'fullScreen' });
  }
  if (config.showDivider) {
    actions.push({ key: 'divider', type: 'divider' });
  }
  if (config.showSwitchButton) {
    actions.push({ key: 'switch', type: 'switch' });
  }
  if (config.showLogoutButton) {
    actions.push({ key: 'logout', type: 'logout' });
  }

  return actions;
}

export const ProNavigation: React.FC<ProNavigationProps> = ({
  leftContent,
  showMenu = true,
  data = [],
  userName = '',
  defaultActiveKey,
  activeKey,
  onSelect,
  onAlert,
  onLogout,
  onSwitch,
  onHouse,
  onSearch,
  onBell,
  onRefresh,
  onFullScreen,
  onUserInfo,
  actions,
  user,
  themeOptions,
  currentThemeKey,
  onThemeChange,
  buttonConfig,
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
  const config: Required<ProNavigationActionConfig> = {
    showAlertButton: false,
    showLogoutButton: false,
    showHouseButton: false,
    showSearchButton: false,
    showBellButton: false,
    showRefreshButton: false,
    showFullButton: false,
    showDivider: false,
    showUserInfo: true,
    showSwitchButton: true,
    ...buttonConfig,
  };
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
  const isLegacyMode = actions === undefined;
  const mergedActions = useMemo(() => actions ?? toLegacyActions(config), [actions, config]);
  const mergedUser = useMemo<ProNavigationUserConfig | undefined>(() => {
    if (user) {
      return { ...user, name: user.name ?? userName };
    }

    if (isLegacyMode && config.showUserInfo) {
      return {
        name: userName,
        onClick: onUserInfo,
      };
    }

    return undefined;
  }, [config.showUserInfo, isLegacyMode, onUserInfo, user, userName]);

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
        --cvicse-pro-navigation-menu-disabled-text: var(--cvicse-theme-navigation-menu-disabled-text, var(--cvicse-text-color-disabled, #c5cacf));
        --cvicse-pro-navigation-menu-disabled-bg: var(--cvicse-theme-navigation-menu-disabled-bg, transparent);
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
    const requestFullscreen = document.documentElement.requestFullscreen?.bind(
      document.documentElement,
    );
    if (!document.fullscreenElement) {
      requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.();
    }
    onFullScreen?.();
  }, [onFullScreen]);

  const handleActionClick = React.useCallback(
    (action: ProNavigationActionItem) => {
      if (action.type === 'fullScreen') {
        toggleFullScreen();
        action.onClick?.();
        return;
      }

      if (action.onClick) {
        action.onClick();
        return;
      }

      switch (action.type) {
        case 'alert':
          onAlert?.();
          return;
        case 'house':
          onHouse?.();
          return;
        case 'search':
          onSearch?.();
          return;
        case 'bell':
          onBell?.();
          return;
        case 'refresh':
          onRefresh?.();
          return;
        case 'switch':
          onSwitch?.();
          return;
        case 'logout':
          onLogout?.();
          return;
        default:
      }
    },
    [onAlert, onBell, onHouse, onLogout, onRefresh, onSearch, onSwitch, toggleFullScreen],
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
