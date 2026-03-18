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

function renderMenuNode(item: ProNavigationMenuItem): React.ReactNode {
  if (item.children?.length) {
    return (
      <Menu.SubMenu key={item.url} title={item.title} disabled={item.disabled}>
        {item.children.map((child) => renderMenuNode(child))}
      </Menu.SubMenu>
    );
  }
  return (
    <Menu.Item key={item.url} disabled={item.disabled}>
      {item.title}
    </Menu.Item>
  );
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
        <Menu mode="horizontal" selectedKeys={selectedKeys} onSelect={onSelect}>
          {data.map((item) => renderMenuNode(item))}
        </Menu>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} data-testid={createTestId(scope, 'actions')}>
        {config.showAlertButton && (
          <button type="button" onClick={onAlert} data-testid={createTestId(scope, 'action-alert')}>
            <AlertOutlined />
          </button>
        )}
        {config.showHouseButton && (
          <button type="button" onClick={onHouse} data-testid={createTestId(scope, 'action-house')}>
            <HomeOutlined />
          </button>
        )}
        {config.showSearchButton && (
          <button type="button" onClick={onSearch} data-testid={createTestId(scope, 'action-search')}>
            <SearchOutlined />
          </button>
        )}
        {config.showBellButton && (
          <button type="button" onClick={onBell} data-testid={createTestId(scope, 'action-bell')}>
            <BellOutlined />
          </button>
        )}
        {config.showRefreshButton && (
          <button type="button" onClick={onRefresh} data-testid={createTestId(scope, 'action-refresh')}>
            <ReloadOutlined />
          </button>
        )}
        {config.showFullButton && (
          <button type="button" onClick={toggleFullScreen} data-testid={createTestId(scope, 'action-full-screen')}>
            <FullscreenOutlined />
          </button>
        )}
        {config.showDivider && <span data-testid={createTestId(scope, 'divider')}>|</span>}
        {config.showUserInfo && (
          <button type="button" onClick={onUserInfo} data-testid={createTestId(scope, 'action-user-info')}>
            <UserOutlined /> <span style={{ marginLeft: 6 }}>{userName}</span>
          </button>
        )}
        {config.showSwitchButton && (
          <button type="button" onClick={onLogout} data-testid={createTestId(scope, 'action-logout')}>
            <LogoutOutlined />
          </button>
        )}
      </div>
    </div>
  );
};

