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
}) => {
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

  const selectedKeys = useMemo(() => (defaultActive ? [defaultActive] : undefined), [defaultActive]);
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
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }} data-testid={createTestId(scope, 'navigation')}>
      <div style={{ flex: 1 }} data-testid={createTestId(scope, 'menu-section')}>
        <Menu mode="horizontal" selectedKeys={selectedKeys} onSelect={onSelect} items={items} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} data-testid={createTestId(scope, 'actions')}>
        {config.showAlertButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onAlert}
            data-testid={createTestId(scope, 'action-alert')}
          >
            <AlertOutlined />
          </ProButton>
        )}
        {config.showHouseButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onHouse}
            data-testid={createTestId(scope, 'action-house')}
          >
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
          <ProButton
            type="text"
            size="small"
            onClick={onBell}
            data-testid={createTestId(scope, 'action-bell')}
          >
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
        {config.showDivider && <span data-testid={createTestId(scope, 'divider')}>|</span>}
        {config.showUserInfo && (
          <ProButton
            type="text"
            size="small"
            onClick={onUserInfo}
            data-testid={createTestId(scope, 'action-user-info')}
          >
            <UserOutlined /> <span style={{ marginLeft: 6 }}>{userName}</span>
          </ProButton>
        )}
        {config.showSwitchButton && (
          <ProButton
            type="text"
            size="small"
            onClick={onLogout}
            data-testid={createTestId(scope, 'action-logout')}
          >
            <LogoutOutlined />
          </ProButton>
        )}
      </div>
    </div>
  );
};
