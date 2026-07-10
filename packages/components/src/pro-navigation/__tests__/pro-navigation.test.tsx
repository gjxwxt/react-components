import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

const menuPropsSpy = vi.hoisted(() => vi.fn());

vi.mock('antd', async () => {
  const ReactModule = await vi.importActual<typeof import('react')>('react');
  const actual = await vi.importActual<typeof import('antd')>('antd');
  type AntdMenuProps = React.ComponentProps<typeof actual.Menu>;
  type AntdMenuRef = React.ElementRef<typeof actual.Menu>;
  const Menu = ReactModule.forwardRef<AntdMenuRef, AntdMenuProps>((props, ref) => {
    menuPropsSpy(props);
    return ReactModule.createElement(actual.Menu, { ...props, ref });
  });

  Menu.displayName = 'AntdMenuSpy';

  return {
    ...actual,
    Menu,
  };
});

import { ProNavigation } from '..';
import { ProConfigProvider } from '../../pro-config-provider/index.js';

describe('ProNavigation', () => {
  afterEach(() => {
    cleanup();
    menuPropsSpy.mockClear();
  });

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
        actions={[
          {
            key: 'alert',
            type: 'alert',
            onClick: onAlert,
          },
        ]}
      />,
    );

    const alertButton = screen.getByTestId('pro-navigation-action-alert--button');
    expect(alertButton).toHaveClass('ant-btn');
    fireEvent.click(alertButton);
    expect(onAlert).toHaveBeenCalledTimes(1);
  });

  it('does not invoke legacy top-level callbacks for action type mapping', () => {
    const onAlert = vi.fn();
    render(
      <ProNavigation
        actions={[
          {
            key: 'alert',
            type: 'alert',
          },
        ]}
        {...({ onAlert } as unknown as Record<string, unknown>)}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-navigation-action-alert--button'));
    expect(onAlert).not.toHaveBeenCalled();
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
        actions={[
          { key: 'switch', type: 'switch', onClick: onSwitch },
          { key: 'logout', type: 'logout', onClick: onLogout },
        ]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-navigation-action-switch--button'));
    fireEvent.click(screen.getByTestId('pro-navigation-action-logout--button'));

    expect(onSwitch).toHaveBeenCalledTimes(1);
    expect(onLogout).toHaveBeenCalledTimes(1);
  });

  it('supports custom actions config and callbacks', () => {
    const onExport = vi.fn();
    render(
      <ProNavigation
        actions={[
          {
            key: 'export',
            label: '导出',
            onClick: onExport,
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-navigation-action-export--button'));
    expect(onExport).toHaveBeenCalledTimes(1);
  });

  it('supports user dropdown menu', async () => {
    const onUserMenuClick = vi.fn();
    render(
      <ProNavigation
        user={{
          name: '管理员',
          menuItems: [
            { key: 'change-password', label: '修改密码' },
            { key: 'logout', label: '退出登录' },
          ],
          onMenuClick: onUserMenuClick,
        }}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-navigation-user-trigger--button'));
    fireEvent.click(await screen.findByTestId('pro-navigation-user-menu-item-logout'));

    expect(onUserMenuClick).toHaveBeenCalledWith('logout');
  });

  it('supports theme options and emits onThemeChange', async () => {
    const onThemeChange = vi.fn();
    render(
      <ProNavigation
        themeOptions={[
          { key: 'light', label: '浅色' },
          { key: 'dark', label: '深色' },
        ]}
        onThemeChange={onThemeChange}
        actions={[
          {
            key: 'theme',
            type: 'theme',
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-navigation-action-theme--button'));
    fireEvent.click(await screen.findByTestId('pro-navigation-theme-option-dark'));

    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });

  it('supports left content and menu-free mode', () => {
    render(
      <ProNavigation
        leftContent={<span>系统标识</span>}
        showMenu={false}
        actions={[
          {
            key: 'search',
            type: 'search',
          },
        ]}
      />,
    );

    expect(screen.getByTestId('pro-navigation--logo-section')).toBeInTheDocument();
    expect(screen.getByTestId('pro-navigation--menu-spacer')).toBeInTheDocument();
    expect(screen.queryByTestId('pro-navigation--menu-section')).not.toBeInTheDocument();
  });

  it('injects popup semantic variable scope for submenu overlays', () => {
    render(
      <ProNavigation
        data={[
          {
            title: '资产中心',
            url: '/assets',
            children: [
              { title: '资源总览', url: '/assets/overview' },
              { title: '实例列表', url: '/assets/list' },
            ],
          },
        ]}
      />,
    );

    const root = screen.getByTestId('pro-navigation--navigation');
    const popupStyleTag = root.querySelector('style');
    expect(popupStyleTag).toBeInTheDocument();
    expect(popupStyleTag?.textContent).toContain('.cvicse-pro-navigation-popup-');
    expect(popupStyleTag?.textContent).toContain(
      '--cvicse-pro-navigation-menu-selected-text: var(--cvicse-theme-navigation-menu-selected-text, var(--cvicse-theme-navigation-active-text, var(--cvicse-color-primary, #1171ff)));',
    );
  });

  it('passes popup theme class to the overflowed menu panel', () => {
    render(
      <ProNavigation
        data={Array.from({ length: 12 }, (_, index) => ({
          title: `导航 ${index + 1}`,
          url: `/nav-${index + 1}`,
        }))}
      />,
    );

    const horizontalMenuCall = menuPropsSpy.mock.calls.find(
      ([props]) => props.mode === 'horizontal',
    )?.[0];

    expect(horizontalMenuCall?.overflowedIndicatorPopupClassName).toContain(
      'cvicse-pro-navigation-popup-',
    );
  });

  it('exposes navigation semantic css variables on root', () => {
    render(<ProNavigation dataTestid="pro-navigation" />);

    const root = screen.getByTestId('pro-navigation--navigation');
    expect(root.getAttribute('style')).toContain(
      '--cvicse-pro-navigation-text: var(--cvicse-theme-navigation-text, var(--cvicse-text-color-primary, #33383d));',
    );
    expect(root.getAttribute('style')).toContain(
      '--cvicse-pro-navigation-menu-hover-bg: var(--cvicse-theme-navigation-menu-hover-bg, transparent);',
    );
    expect(root.getAttribute('style')).toContain(
      '--cvicse-pro-navigation-menu-selected-bg: var(--cvicse-theme-navigation-menu-selected-bg, transparent);',
    );
    expect(root.getAttribute('style')).toContain(
      '--cvicse-pro-navigation-menu-hover-text: var(--cvicse-theme-navigation-menu-hover-text, var(--cvicse-pro-navigation-menu-selected-text));',
    );
    expect(root.getAttribute('style')).toContain(
      '--cvicse-pro-navigation-action-hover-text: var(--cvicse-theme-navigation-action-hover-text, var(--cvicse-pro-navigation-menu-selected-text));',
    );
    expect(root.getAttribute('style')).toContain(
      '--cvicse-pro-navigation-action-hover-bg: var(--cvicse-theme-navigation-action-hover-bg, transparent);',
    );
    expect(root.getAttribute('style')).toContain(
      '--cvicse-pro-navigation-divider: var(--cvicse-theme-navigation-divider, var(--cvicse-border-color, #d4dce7));',
    );
  });

  it('uses 56px header height, bottom shadow and selected indicator color token', () => {
    render(
      <ProNavigation
        dataTestid="pro-navigation"
        data={[
          { title: '首页', url: '/home' },
          { title: '资产中心', url: '/assets' },
        ]}
        activeKey="/assets"
      />,
    );

    const root = screen.getByTestId('pro-navigation--navigation');
    const computedStyle = getComputedStyle(root);

    expect(computedStyle.boxShadow).not.toBe('none');
    expect(Array.from(document.querySelectorAll('style')).some((node) => {
      const text = (node.textContent ?? '').replace(/\s+/g, '');
      return text.includes('min-height:var(--cvicse-pro-navigation-min-height,56px)');
    })).toBe(true);
    expect(root.getAttribute('style')).toContain(
      '--cvicse-pro-navigation-menu-selected-indicator: var(--cvicse-theme-navigation-menu-selected-indicator, var(--cvicse-pro-navigation-menu-selected-text));',
    );

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((node) => node.textContent ?? '')
      .join('\n')
      .replace(/\s+/g, '');
    expect(styleText).toContain(
      'border-bottom-color:var(--cvicse-pro-navigation-menu-selected-indicator,var(--cvicse-pro-navigation-menu-selected-text))',
    );
  });

  it('applies adaptive-rem navigation variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProNavigation
          data={[
            { title: '首页', url: '/home' },
            { title: '资产中心', url: '/assets' },
          ]}
          actions={[{ key: 'refresh', type: 'refresh' }]}
          user={{ name: '管理员' }}
        />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-navigation-min-height: 5.6rem;');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-navigation-font-size: var(--cvicse-font-size-md);',
    );

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((node) => node.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('var(--cvicse-pro-navigation-min-height');
    expect(styleText).toContain('var(--cvicse-pro-navigation-font-size');
  });

  it('uses built-in fullscreen toggle and still runs action onClick', () => {
    const requestFullscreen = vi.fn().mockResolvedValue(undefined);
    const actionOnClick = vi.fn();

    Object.defineProperty(document, 'fullscreenElement', {
      configurable: true,
      value: null,
    });
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      value: requestFullscreen,
    });

    render(
      <ProNavigation
        actions={[
          {
            key: 'full',
            type: 'fullScreen',
            onClick: actionOnClick,
          },
        ]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-navigation-action-full--button'));

    expect(requestFullscreen).toHaveBeenCalledTimes(1);
    expect(actionOnClick).toHaveBeenCalledTimes(1);
  });

  it('falls back gracefully when fullscreen api access throws', () => {
    const actionOnClick = vi.fn();
    const onFullScreen = vi.fn();
    const originalDescriptor = Object.getOwnPropertyDescriptor(
      document.documentElement,
      'requestFullscreen',
    );

    Object.defineProperty(document, 'fullscreenElement', {
      configurable: true,
      value: null,
    });
    Object.defineProperty(document.documentElement, 'requestFullscreen', {
      configurable: true,
      get() {
        throw new Error('unsupported');
      },
    });

    try {
      render(
        <ProNavigation
          onFullScreen={onFullScreen}
          actions={[
            {
              key: 'full',
              type: 'fullScreen',
              onClick: actionOnClick,
            },
          ]}
        />,
      );

      expect(() =>
        fireEvent.click(screen.getByTestId('pro-navigation-action-full--button')),
      ).not.toThrow();
      expect(onFullScreen).toHaveBeenCalledTimes(1);
      expect(actionOnClick).toHaveBeenCalledTimes(1);
    } finally {
      if (originalDescriptor) {
        Object.defineProperty(document.documentElement, 'requestFullscreen', originalDescriptor);
      } else {
        Reflect.deleteProperty(document.documentElement, 'requestFullscreen');
      }
    }
  });
});
