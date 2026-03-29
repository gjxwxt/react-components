import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ProNavigation } from '..';

describe('ProNavigation', () => {
  afterEach(cleanup);

  it('renders menu items', () => {
    render(
      <ProNavigation
        data={[
          { title: '首页', url: '/home' },
          { title: '资产中心', url: '/assets' },
        ]}
      />,
    );

    expect(screen.getByText('首页')).toBeInTheDocument();
    expect(screen.getByText('资产中心')).toBeInTheDocument();
  });

  it('calls action callback', () => {
    const onAlert = vi.fn();
    render(
      <ProNavigation
        onAlert={onAlert}
        buttonConfig={{
          showAlertButton: true,
          showDivider: false,
          showUserInfo: false,
          showSwitchButton: false,
        }}
      />,
    );

    const alertButton = screen.getByTestId('pro-navigation-action-alert--button');
    expect(alertButton).toHaveClass('ant-btn');
    fireEvent.click(alertButton);
    expect(onAlert).toHaveBeenCalledTimes(1);
  });

  it('supports controlled active menu key', () => {
    const { rerender } = render(
      <ProNavigation
        activeKey="/home"
        data={[
          { title: '首页', url: '/home' },
          { title: '资产中心', url: '/assets' },
        ]}
      />,
    );

    expect(screen.getByText('首页').closest('li')).toHaveClass('ant-menu-item-selected');
    expect(screen.getByText('资产中心').closest('li')).not.toHaveClass('ant-menu-item-selected');

    rerender(
      <ProNavigation
        activeKey="/assets"
        data={[
          { title: '首页', url: '/home' },
          { title: '资产中心', url: '/assets' },
        ]}
      />,
    );

    expect(screen.getByText('首页').closest('li')).not.toHaveClass('ant-menu-item-selected');
    expect(screen.getByText('资产中心').closest('li')).toHaveClass('ant-menu-item-selected');
  });

  it('updates selected menu item in uncontrolled mode after click', () => {
    render(
      <ProNavigation
        defaultActiveKey="/home"
        data={[
          { title: '首页', url: '/home' },
          { title: '资产中心', url: '/assets' },
        ]}
      />,
    );

    fireEvent.click(screen.getByText('资产中心'));

    expect(screen.getByText('首页').closest('li')).not.toHaveClass('ant-menu-item-selected');
    expect(screen.getByText('资产中心').closest('li')).toHaveClass('ant-menu-item-selected');
  });

  it('falls back to the first menu item when uncontrolled active key becomes invalid after data changes', () => {
    const { rerender } = render(
      <ProNavigation
        defaultActiveKey="/assets"
        data={[
          { title: '首页', url: '/home' },
          { title: '资产中心', url: '/assets' },
        ]}
      />,
    );

    expect(screen.getByText('资产中心').closest('li')).toHaveClass('ant-menu-item-selected');

    rerender(
      <ProNavigation
        defaultActiveKey="/assets"
        data={[
          { title: '工作台', url: '/dashboard' },
          { title: '配置中心', url: '/settings' },
        ]}
      />,
    );

    expect(screen.getByText('工作台').closest('li')).toHaveClass('ant-menu-item-selected');
    expect(screen.getByText('配置中心').closest('li')).not.toHaveClass('ant-menu-item-selected');
  });

  it('separates switch and logout actions', () => {
    const onSwitch = vi.fn();
    const onLogout = vi.fn();

    render(
      <ProNavigation
        onSwitch={onSwitch}
        onLogout={onLogout}
        buttonConfig={{
          showUserInfo: false,
          showSwitchButton: true,
          showLogoutButton: true,
        }}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-navigation-action-switch--button'));
    fireEvent.click(screen.getByTestId('pro-navigation-action-logout--button'));

    expect(onSwitch).toHaveBeenCalledTimes(1);
    expect(onLogout).toHaveBeenCalledTimes(1);
  });
});
