import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { HeaderTags } from '..';
import { ProConfigProvider } from '../../pro-config-provider/index.js';

describe('HeaderTags', () => {
  afterEach(cleanup);

  const routes = [
    { path: '/home', title: '首页', affix: true },
    { path: '/assets', title: '资产中心' },
    { path: '/detail', title: '详情页' },
  ];

  it('renders tabs from routes', () => {
    render(<HeaderTags routes={routes} activePath="/assets" />);

    expect(screen.getByText('首页')).toBeInTheDocument();
    expect(screen.getByText('资产中心')).toBeInTheDocument();
    expect(screen.getByText('详情页')).toBeInTheDocument();
  });

  it('supports close command callback', () => {
    const onRoutesChange = vi.fn();
    render(<HeaderTags routes={routes} activePath="/assets" onRoutesChange={onRoutesChange} />);

    const moreTrigger = screen.getByTestId('header-tags-more-trigger--button');
    expect(moreTrigger).toHaveClass('ant-btn');
    fireEvent.click(moreTrigger);
    fireEvent.click(screen.getByTestId('header-tags--close-others'));

    expect(onRoutesChange).toHaveBeenCalledTimes(1);
    const nextRoutes = onRoutesChange.mock.calls[0][0];
    expect(nextRoutes).toHaveLength(2);
  });

  it('emits fallback tab click when current tab is closed by command', () => {
    const onTabClick = vi.fn();
    render(<HeaderTags routes={routes} activePath="/assets" onTabClick={onTabClick} />);

    fireEvent.click(screen.getByTestId('header-tags-more-trigger--button'));
    fireEvent.click(screen.getByTestId('header-tags--close-all'));

    expect(onTabClick).toHaveBeenCalledWith('/home');
  });

  it('prefers the adjacent previous tab when closing the active tab', () => {
    const onTabClick = vi.fn();
    const onRoutesChange = vi.fn();
    render(
      <HeaderTags
        routes={routes}
        activePath="/detail"
        onTabClick={onTabClick}
        onRoutesChange={onRoutesChange}
      />,
    );

    const closeButtons = document.querySelectorAll('.ant-tabs-tab-remove');
    fireEvent.click(closeButtons[1] as Element);

    expect(onRoutesChange).toHaveBeenCalledWith([
      { path: '/home', title: '首页', affix: true },
      { path: '/assets', title: '资产中心' },
    ]);
    expect(onTabClick).toHaveBeenCalledWith('/assets');
  });

  it('fires onCommand before onRoutesChange', () => {
    const events: string[] = [];
    render(
      <HeaderTags
        routes={routes}
        activePath="/assets"
        onCommand={() => events.push('command')}
        onRoutesChange={() => events.push('routes')}
      />,
    );

    fireEvent.click(screen.getByTestId('header-tags-more-trigger--button'));
    fireEvent.click(screen.getByTestId('header-tags--close-others'));

    expect(events).toEqual(['command', 'routes']);
  });

  it('supports uncontrolled mode with default routes', () => {
    render(<HeaderTags defaultRoutes={routes} defaultActivePath="/assets" />);

    fireEvent.click(screen.getByTestId('header-tags-more-trigger--button'));
    fireEvent.click(screen.getByTestId('header-tags--close-others'));

    expect(screen.queryByText('详情页')).not.toBeInTheDocument();
  });

  it('supports context menu on tabs', async () => {
    render(<HeaderTags routes={routes} activePath="/assets" />);

    const tabTitle = screen.getByText('资产中心');
    fireEvent.contextMenu(tabTitle);

    // In JSDOM with antd Dropdown, we wait for the menu to appear.
    const closeOthersLink = await screen.findByTestId('header-tags--close-others');
    expect(closeOthersLink).toBeInTheDocument();
  });

  it('closes context menu when clicking outside', async () => {
    render(
      <div>
        <HeaderTags routes={routes} activePath="/assets" />
        <button type="button">Outside</button>
      </div>,
    );

    fireEvent.contextMenu(screen.getByText('资产中心'));
    expect(await screen.findByTestId('header-tags--close-others')).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByText('Outside'));

    expect(screen.queryByTestId('header-tags--close-others')).not.toBeInTheDocument();
  });

  it('supports custom renderMore', () => {
    render(
      <HeaderTags
        routes={routes}
        activePath="/assets"
        renderMore={({ defaultNode }) => (
          <div data-testid="custom-more">
            Custom More
            {defaultNode}
          </div>
        )}
      />,
    );

    expect(screen.getByTestId('custom-more')).toBeInTheDocument();
    expect(screen.getByText('Custom More')).toBeInTheDocument();
    expect(screen.getByTestId('header-tags-more-trigger--button')).toBeInTheDocument();
  });

  it('supports icon as React node or component on routes', () => {
    const IconComponent = () => <span data-testid="component-icon">C</span>;
    render(
      <HeaderTags
        routes={[
          { path: '/node', title: '节点图标', icon: <span data-testid="node-icon">N</span> },
          { path: '/component', title: '组件图标', icon: IconComponent },
        ]}
        activePath="/node"
      />,
    );

    expect(screen.getByTestId('node-icon')).toBeInTheDocument();
    expect(screen.getByTestId('component-icon')).toBeInTheDocument();
  });

  it('applies max width style to long tab title', () => {
    render(
      <HeaderTags
        routes={[
          { path: '/normal', title: '普通页签' },
          { path: '/long', title: '这是一个非常非常非常长的页签标题用于验证最大宽度' },
        ]}
        tabMaxWidth={120}
        activePath="/normal"
      />,
    );

    expect(screen.getByTestId('header-tags--tab-title-1')).toHaveStyle({ maxWidth: '120px' });
  });

  it('uses token-driven default tab max width when tabMaxWidth is omitted', () => {
    render(
      <HeaderTags
        routes={[
          { path: '/normal', title: '普通页签' },
          { path: '/long', title: '这是一个非常非常非常长的页签标题用于验证默认最大宽度' },
        ]}
        activePath="/normal"
      />,
    );

    expect(screen.getByTestId('header-tags--tab-title-1')).toHaveStyle({
      maxWidth: 'var(--cvicse-header-tags-tab-max-width, 220px)',
    });
  });

  it('renders scroll operation buttons in buttons mode', () => {
    const manyRoutes = Array.from({ length: 12 }, (_, index) => ({
      path: `/route-${index}`,
      title: `页签 ${index + 1}`,
    }));

    render(<HeaderTags routes={manyRoutes} activePath="/route-1" overflowMode="buttons" />);

    expect(screen.getByTestId('header-tags-scroll-prev--button')).toBeInTheDocument();
    expect(screen.getByTestId('header-tags-scroll-next--button')).toBeInTheDocument();
  });

  it('falls back gracefully when requestAnimationFrame is unavailable in buttons mode', () => {
    const manyRoutes = Array.from({ length: 12 }, (_, index) => ({
      path: `/route-${index}`,
      title: `页签 ${index + 1}`,
    }));
    const originalRequestAnimationFrame = window.requestAnimationFrame;

    try {
      render(<HeaderTags routes={manyRoutes} activePath="/route-1" overflowMode="buttons" />);
      Object.defineProperty(window, 'requestAnimationFrame', {
        configurable: true,
        value: undefined,
      });

      expect(() =>
        fireEvent.click(screen.getByTestId('header-tags-scroll-next--button')),
      ).not.toThrow();
    } finally {
      Object.defineProperty(window, 'requestAnimationFrame', {
        configurable: true,
        value: originalRequestAnimationFrame,
      });
    }
  });

  it('skips context menu portal when document.body is unavailable', () => {
    const originalBody = document.body;

    try {
      render(<HeaderTags routes={routes} activePath="/assets" />);
      Object.defineProperty(document, 'body', {
        configurable: true,
        value: null,
      });

      expect(() => fireEvent.contextMenu(screen.getByText('资产中心'))).not.toThrow();
    } finally {
      Object.defineProperty(document, 'body', {
        configurable: true,
        value: originalBody,
      });
    }
  });

  it('does not expose deprecated close icon visibility markers on container', () => {
    render(<HeaderTags routes={routes} activePath="/assets" />);

    expect(screen.getByTestId('header-tags--container')).not.toHaveAttribute(
      'data-close-icon-visibility',
    );
  });

  it('uses hover-only close button reveal and title shift animation for closable tabs', () => {
    render(<HeaderTags routes={routes} activePath="/assets" />);

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((node) => node.textContent ?? '')
      .join('\n')
      .replace(/\s+/g, '');

    expect(styleText).toContain('.ant-tabs-tab.ant-tabs-tab-remove{');
    expect(styleText).toContain('opacity:0!important');
    expect(styleText).toContain('.ant-tabs-tab.ant-tabs-tab-with-remove:hover');
    expect(styleText).toContain(
      'padding-inline-end:var(--cvicse-header-tags-close-reveal-padding-inline-end',
    );
    expect(styleText).toContain('.ant-tabs-tab:hover.ant-tabs-tab-remove');
    expect(styleText).toContain('opacity:1!important');
    expect(styleText).toContain('cvicse-header-tags-tab-label-closable');
    expect(styleText).toContain('translateX(calc(var(--cvicse-header-tags-title-shift,10px)*-1))');
    expect(styleText).toContain('.ant-tabs-tab.ant-tabs-tab-active{background:#eaf3ff');
  });

  it('applies adaptive-rem header-tags variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <HeaderTags routes={routes} activePath="/assets" showCloseButtonAlways />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-header-tags-tab-max-width: 22rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-header-tags-title-shift: 1rem;');
  });
});
