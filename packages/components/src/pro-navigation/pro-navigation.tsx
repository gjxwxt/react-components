import React, { useMemo } from 'react';
import { Menu } from 'antd';
import {
  AlertOutlined,
  AppstoreOutlined,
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
import { ProButton } from '../pro-button';
import { useStyles } from './style';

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

export interface ProNavigationProps {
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
  /** 右侧功能按钮的显示隐藏配置 */
  buttonConfig?: ProNavigationActionConfig;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 附加的 CSS 类名 */
  className?: string;
  /** 头部背景色 */
  headerBgColor?: string;
}

function toMenuItems(data: ProNavigationMenuItem[]): MenuProps['items'] {
  return data.map((item) => ({
    key: item.url,
    label: item.title,
    icon: item.icon,
    disabled: item.disabled,
    children: item.children?.length ? toMenuItems(item.children) : undefined,
  }));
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
  buttonConfig,
  dataTestid,
  className,
  headerBgColor,
}) => {
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-navigation';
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

  const selectedKeys = useMemo(() => {
    const mergedActiveKey = isActiveControlled ? activeKey : innerActiveKey;
    return mergedActiveKey ? [mergedActiveKey] : undefined;
  }, [activeKey, innerActiveKey, isActiveControlled]);
  const items = useMemo(() => toMenuItems(data), [data]);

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

  const toggleFullScreen = () => {
    if (onFullScreen) {
      onFullScreen();
      return;
    }
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      return;
    }
    document.exitFullscreen?.();
  };

  return (
    <div
      className={cx(styles.root, className)}
      data-testid={createTestId(scope, 'navigation')}
      style={{ '--cvicse-pro-navigation-bg': headerBgColor } as React.CSSProperties}
    >
      <div className={styles.menuSection} data-testid={createTestId(scope, 'menu-section')}>
        <Menu
          mode="horizontal"
          selectedKeys={selectedKeys}
          onSelect={handleMenuSelect}
          items={items}
        />
      </div>
      <div className={styles.actions} data-testid={createTestId(scope, 'actions')}>
        {config.showAlertButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onAlert}
            dataTestid={createTestId(scope, 'action-alert')}
          >
            <AlertOutlined />
          </ProButton>
        )}
        {config.showHouseButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onHouse}
            dataTestid={createTestId(scope, 'action-house')}
          >
            <HomeOutlined />
          </ProButton>
        )}
        {config.showSearchButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onSearch}
            dataTestid={createTestId(scope, 'action-search')}
          >
            <SearchOutlined />
          </ProButton>
        )}
        {config.showBellButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onBell}
            dataTestid={createTestId(scope, 'action-bell')}
          >
            <BellOutlined />
          </ProButton>
        )}
        {config.showRefreshButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onRefresh}
            dataTestid={createTestId(scope, 'action-refresh')}
          >
            <ReloadOutlined />
          </ProButton>
        )}
        {config.showFullButton && (
          <ProButton
            type="text"
            size="small"
            onClick={toggleFullScreen}
            dataTestid={createTestId(scope, 'action-full-screen')}
          >
            <FullscreenOutlined />
          </ProButton>
        )}
        {config.showDivider && (
          <span className={styles.divider} data-testid={createTestId(scope, 'divider')}>
            |
          </span>
        )}
        {config.showUserInfo && (
          <ProButton
            type="text"
            size="small"
            onClick={onUserInfo}
            dataTestid={createTestId(scope, 'action-user-info')}
          >
            <UserOutlined /> <span className={styles.userName}>{userName}</span>
          </ProButton>
        )}
        {config.showSwitchButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onSwitch}
            dataTestid={createTestId(scope, 'action-switch')}
          >
            <AppstoreOutlined />
          </ProButton>
        )}
        {config.showLogoutButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onLogout}
            dataTestid={createTestId(scope, 'action-logout')}
          >
            <LogoutOutlined />
          </ProButton>
        )}
      </div>
    </div>
  );
};
