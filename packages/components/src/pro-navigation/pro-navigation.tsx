import React, { useMemo } from 'react';
import { Menu } from 'antd';
import {
  AlertOutlined,
  BellOutlined,
  FullscreenOutlined,
  HomeOutlined,
  LogoutOutlined,
  ReloadOutlined,
  SearchOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

export interface ProNavigationMenuItem {
  title: string;
  url: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  children?: ProNavigationMenuItem[];
}

export interface ProNavigationActionConfig {
  showAlertButton?: boolean;
  showLogoutButton?: boolean;
  showHouseButton?: boolean;
  showSearchButton?: boolean;
  showBellButton?: boolean;
  showRefreshButton?: boolean;
  showFullButton?: boolean;
  showDivider?: boolean;
  showUserInfo?: boolean;
  showSwitchButton?: boolean;
}

export interface ProNavigationProps {
  data?: ProNavigationMenuItem[];
  userName?: string;
  defaultActive?: string;
  activeKey?: string;
  onSelect?: MenuProps['onSelect'];
  onAlert?: () => void;
  onLogout?: () => void;
  onHouse?: () => void;
  onSearch?: () => void;
  onBell?: () => void;
  onRefresh?: () => void;
  onFullScreen?: () => void;
  onUserInfo?: () => void;
  buttonConfig?: ProNavigationActionConfig;
  dataTestid?: string;
  className?: string;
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

export const ProNavigation: React.FC<ProNavigationProps> = ({
  data = [],
  userName = '',
  defaultActive,
  activeKey,
  onSelect,
  onAlert,
  onLogout,
  onHouse,
  onSearch,
  onBell,
  onRefresh,
  onFullScreen,
  onUserInfo,
  buttonConfig,
  dataTestid,
  className,
}) => {
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-navigation';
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

  const selectedKeys = useMemo(() => {
    const mergedActiveKey = activeKey ?? defaultActive;
    return mergedActiveKey ? [mergedActiveKey] : undefined;
  }, [activeKey, defaultActive]);
  const items = useMemo(() => toMenuItems(data), [data]);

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
    <div className={cx(styles.root, className)} data-testid={createTestId(scope, 'navigation')}>
      <div className={styles.menuSection} data-testid={createTestId(scope, 'menu-section')}>
        <Menu mode="horizontal" selectedKeys={selectedKeys} onSelect={onSelect} items={items} />
      </div>
      <div className={styles.actions} data-testid={createTestId(scope, 'actions')}>
        {config.showAlertButton && (
          <ProButton type="text" size="small" onClick={onAlert} data-testid={createTestId(scope, 'action-alert')}>
            <AlertOutlined />
          </ProButton>
        )}
        {config.showHouseButton && (
          <ProButton type="text" size="small" onClick={onHouse} data-testid={createTestId(scope, 'action-house')}>
            <HomeOutlined />
          </ProButton>
        )}
        {config.showSearchButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onSearch}
            data-testid={createTestId(scope, 'action-search')}
          >
            <SearchOutlined />
          </ProButton>
        )}
        {config.showBellButton && (
          <ProButton type="text" size="small" onClick={onBell} data-testid={createTestId(scope, 'action-bell')}>
            <BellOutlined />
          </ProButton>
        )}
        {config.showRefreshButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onRefresh}
            data-testid={createTestId(scope, 'action-refresh')}
          >
            <ReloadOutlined />
          </ProButton>
        )}
        {config.showFullButton && (
          <ProButton
            type="text"
            size="small"
            onClick={toggleFullScreen}
            data-testid={createTestId(scope, 'action-full-screen')}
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
            data-testid={createTestId(scope, 'action-user-info')}
          >
            <UserOutlined /> <span className={styles.userName}>{userName}</span>
          </ProButton>
        )}
        {config.showSwitchButton && (
          <ProButton type="text" size="small" onClick={onLogout} data-testid={createTestId(scope, 'action-logout')}>
            <LogoutOutlined />
          </ProButton>
        )}
      </div>
    </div>
  );
};
