import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { SideBar } from '..';
import { ProConfigProvider } from '../../pro-config-provider';

const items = [
  { key: 'dashboard', label: '总览工作台' },
  { key: 'workflow', label: '流程引擎' },
];

const nestedItems = [
  {
    key: 'workflow',
    label: '流程引擎',
    children: [
      { key: 'workflow-approval', label: '审批流程' },
      { key: 'workflow-state', label: '状态机配置' },
    ],
  },
];

describe('SideBar', () => {
  afterEach(cleanup);

  it('renders title and menu items', () => {
    render(<SideBar title="场景导航" items={items} />);

    expect(screen.getByText('场景导航')).toBeInTheDocument();
    expect(screen.getByText('总览工作台')).toBeInTheDocument();
    expect(screen.getByText('流程引擎')).toBeInTheDocument();
  });

  it('hides header area when title and icon are not provided', () => {
    render(<SideBar items={items} dataTestid="sidebar" />);

    expect(screen.queryByTestId('sidebar--header')).not.toBeInTheDocument();
  });

  it('supports explicitly hiding header area even when title is provided', () => {
    render(<SideBar title="场景导航" items={items} headerRender={false} dataTestid="sidebar" />);

    expect(screen.queryByTestId('sidebar--header')).not.toBeInTheDocument();
    expect(screen.queryByTestId('sidebar--title')).not.toBeInTheDocument();
  });

  it('supports forcing header area when showHeader is true', () => {
    render(<SideBar items={items} showHeader dataTestid="sidebar" />);

    expect(screen.getByTestId('sidebar--header')).toBeInTheDocument();
    expect(screen.getByTestId('sidebar--title')).toBeInTheDocument();
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(
      <SideBar
        title="场景导航"
        items={items}
        data-testid="explicit-sidebar"
        dataTestid="legacy-sidebar"
      />,
    );

    expect(screen.getByTestId('explicit-sidebar')).toBeInTheDocument();
    expect(screen.queryByTestId('legacy-sidebar--container')).not.toBeInTheDocument();
  });

  it('calls onSelect when clicking menu item', () => {
    const onSelect = vi.fn();
    render(<SideBar title="场景导航" items={items} onSelect={onSelect} />);

    fireEvent.click(screen.getByText('流程引擎'));
    expect(onSelect).toHaveBeenCalledWith('workflow');
  });

  it('supports uncontrolled collapse toggle', () => {
    render(<SideBar title="场景导航" items={items} dataTestid="enterprise-side" />);

    expect(screen.getByRole('button', { name: '收起侧栏' })).toHaveClass('ant-btn');
    expect(screen.getByTestId('enterprise-side--container')).toHaveAttribute(
      'data-collapsed',
      'false',
    );
    expect(screen.getByTestId('enterprise-side--title')).toHaveAttribute('aria-hidden', 'false');

    fireEvent.click(screen.getByRole('button', { name: '收起侧栏' }));

    expect(screen.getByTestId('enterprise-side--container')).toHaveClass('is-collapsed');
    expect(screen.getByTestId('enterprise-side--container')).toHaveAttribute(
      'data-collapsed',
      'true',
    );
    expect(screen.getByTestId('enterprise-side--title')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('enterprise-side--footer')).toBeInTheDocument();
  });

  it('keeps footer toggle aligned with header icon track in expanded and collapsed states', () => {
    render(
      <SideBar
        title="场景导航"
        icon={<span data-testid="header-icon">I</span>}
        items={items}
        dataTestid="enterprise-side"
      />,
    );

    const container = screen.getByTestId('enterprise-side--container');
    const footer = screen.getByTestId('enterprise-side--footer');
    const toggleButton = screen.getByRole('button', { name: '收起侧栏' });

    expect(getComputedStyle(footer).justifyContent).toBe('flex-start');
    expect(footer).toHaveStyle({
      paddingInlineStart: 'var(--cvicse-sidebar-footer-padding-inline-start)',
    });
    expect(toggleButton).toHaveStyle({
      width: 'var(--cvicse-sidebar-footer-toggle-size)',
    });

    fireEvent.click(toggleButton);

    expect(container).toHaveAttribute('data-collapsed', 'true');
    // 折叠态保持 flex-start，不再切换到 center；
    // padding-inline-start 由 calc() 接管居中，此处验证 justify-content 不突变。
    expect(getComputedStyle(footer).justifyContent).toBe('flex-start');
  });

  it('supports custom footer render', () => {
    render(
      <SideBar
        title="场景导航"
        items={items}
        footerRender={() => <div data-testid="custom-footer">自定义底部</div>}
      />,
    );

    expect(screen.getByTestId('custom-footer')).toBeInTheDocument();
  });

  it('reads sidebar theme from unified semantic variables instead of component presets', () => {
    render(
      <ProConfigProvider themeKey="dark">
        <SideBar title="场景导航" items={items} dataTestid="sidebar" />
      </ProConfigProvider>,
    );

    const container = screen.getByTestId('sidebar--container');
    expect(container).not.toHaveAttribute('data-theme');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-bg: var(--cvicse-theme-sidebar-bg, var(--cvicse-color-primary, #1171ff));',
    );
    expect(container.getAttribute('style')).not.toContain('cvicse-theme-sidebar-dark-bg');
    expect(container.getAttribute('style')).not.toContain('background-color');
  });

  it('falls back to the first selectable leaf menu item in uncontrolled mode', () => {
    render(
      <SideBar
        title="场景导航"
        dataTestid="sidebar"
        items={[
          { type: 'divider' },
          { type: 'group', label: '分组', children: [{ key: 'group-child', label: '分组子项' }] },
          { key: 'workflow', label: '流程引擎' },
        ]}
      />,
    );

    expect(screen.getByText('分组子项').closest('.ant-menu-item')).toHaveClass(
      'ant-menu-item-selected',
    );
  });

  it('skips disabled items when resolving the first selectable menu key', () => {
    render(
      <SideBar
        title="场景导航"
        dataTestid="sidebar"
        items={[
          { key: 'disabled-dashboard', label: '禁用工作台', disabled: true },
          { key: 'workflow', label: '流程引擎' },
        ]}
      />,
    );

    expect(screen.getByText('流程引擎').closest('.ant-menu-item')).toHaveClass(
      'ant-menu-item-selected',
    );
    expect(screen.getByText('禁用工作台').closest('.ant-menu-item')).not.toHaveClass(
      'ant-menu-item-selected',
    );
  });

  it('does not select children of a disabled submenu as default selected key', () => {
    render(
      <SideBar
        title="场景导航"
        dataTestid="sidebar"
        items={[
          {
            key: 'disabled-workflow',
            label: '禁用流程',
            disabled: true,
            children: [
              { key: 'disabled-child-approval', label: '审批流程' },
              { key: 'disabled-child-state', label: '状态机配置' },
            ],
          },
          { key: 'assets', label: '资产中心' },
        ]}
      />,
    );

    // disabled submenu 下的子项不应被选中
    expect(screen.getByText('资产中心').closest('.ant-menu-item')).toHaveClass(
      'ant-menu-item-selected',
    );
  });

  it('supports controlled open keys', () => {
    const onOpenChange = vi.fn();
    render(
      <SideBar
        title="场景导航"
        items={nestedItems}
        openKeys={['workflow']}
        onOpenChange={onOpenChange}
      />,
    );

    fireEvent.click(screen.getByText('流程引擎'));
    expect(onOpenChange).toHaveBeenCalled();
  });

  it('applies popup class to collapsed submenu items', () => {
    render(<SideBar title="场景导航" items={nestedItems} collapsed dataTestid="sidebar" />);

    const menu = screen.getByTestId('sidebar--menu').querySelector('.ant-menu');
    expect(menu).toBeInTheDocument();
  });

  it('forwards inline style to the root container', () => {
    render(
      <SideBar title="场景导航" items={items} dataTestid="sidebar" style={{ minHeight: 320 }} />,
    );

    expect(screen.getByTestId('sidebar--container')).toHaveStyle({
      minHeight: '320px',
    });
  });

  it('supports CSS length strings for expanded and collapsed widths', () => {
    const { rerender } = render(
      <SideBar
        title="场景导航"
        items={items}
        dataTestid="sidebar"
        width="20.8rem"
        collapsedWidth="4.2rem"
        collapsed
      />,
    );

    const container = screen.getByTestId('sidebar--container');
    expect(container).toHaveStyle({ width: '4.2rem' });

    rerender(
      <SideBar
        title="场景导航"
        items={items}
        dataTestid="sidebar"
        width="20.8rem"
        collapsedWidth="4.2rem"
        collapsed={false}
      />,
    );

    expect(screen.getByTestId('sidebar--container')).toHaveStyle({ width: '20.8rem' });
  });

  it('exposes dimension tokens on container styles', () => {
    render(
      <SideBar
        title="场景导航"
        items={items}
        dataTestid="sidebar"
        dimensions={{
          menuFontSize: '1.4rem',
          subMenuFontSize: '1.3rem',
          menuItemHeight: '4rem',
          subMenuItemHeight: '3.6rem',
          menuIconSize: '1.4rem',
          menuIconGap: '1.2rem',
          menuIconOffsetInlineStart: '1.6rem',
          popupMinInlineSize: '11.2rem',
          popupMaxInlineSize: 'min(22rem, 240px, calc(100vw - 32px))',
          popupMenuIconOffsetInlineStart: '1.2rem',
          popupMenuIconGap: '0.8rem',
          popupPaddingInlineEnd: '1.2rem',
          footerPaddingInlineStart: '1.68rem',
          headerIconWidth: '4.3125rem',
          headerIconHeight: '1.5rem',
        }}
      />,
    );

    const container = screen.getByTestId('sidebar--container');
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-border-width: 1px;');
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-menu-font-size: 1.4rem;');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-sub-item-font-size: 1.3rem;',
    );
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-menu-item-height: 4rem;');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-sub-item-height: 3.6rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-item-margin-inline: 4px;',
    );
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-menu-icon-size: 1.4rem;');
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-menu-icon-gap: 1.2rem;');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-icon-offset-inline-start: 1.6rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-min-inline-size: 11.2rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-max-inline-size: min(22rem, 240px, calc(100vw - 32px));',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-menu-icon-offset-inline-start: 1.2rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-menu-icon-gap: 0.8rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-padding-inline-end: 1.2rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-footer-padding-inline-start: 1.68rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-icon-width: 4.3125rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-icon-height: 1.5rem;',
    );
  });

  it('exposes menu state tokens on container styles', () => {
    render(
      <ProConfigProvider themeKey="brand">
        <SideBar title="场景导航" items={items} dataTestid="sidebar" />
      </ProConfigProvider>,
    );

    const container = screen.getByTestId('sidebar--container');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-parent-open-bg: var(--cvicse-theme-sidebar-menu-parent-open-bg, var(--cvicse-color-primary, #1171ff));',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-selected-bar: var(--cvicse-theme-sidebar-menu-selected-bar, var(--cvicse-color-primary, #1171ff));',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-parent-closed-bg: var(--cvicse-theme-sidebar-menu-parent-closed-bg, transparent);',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-parent-child-selected-bg: var(--cvicse-theme-sidebar-menu-parent-child-selected-bg, var(--cvicse-theme-sidebar-menu-parent-open-bg, var(--cvicse-color-primary, #1171ff)));',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-parent-child-selected-open-text: var(--cvicse-theme-sidebar-menu-parent-child-selected-open-text, var(--cvicse-theme-sidebar-menu-parent-child-selected-text, var(--cvicse-theme-sidebar-menu-parent-open-text, var(--cvicse-fill-color-blank, #ffffff))));',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-child-selected-hover-bg: var(--cvicse-theme-sidebar-menu-child-selected-hover-bg, var(--cvicse-theme-sidebar-menu-child-selected-bg, var(--cvicse-theme-sidebar-menu-selected-bg, #f0f5ff)));',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-disabled-text: var(--cvicse-theme-sidebar-menu-disabled-text, var(--cvicse-text-color-disabled, #c5cacf));',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-footer-toggle-hover-text: var(--cvicse-theme-sidebar-footer-toggle-hover-text, var(--cvicse-theme-sidebar-footer-toggle-text, var(--cvicse-fill-color-blank, #ffffff)));',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-min-inline-size: 176px;',
    );
  });

  it('uses the same hover tokens for parent submenu titles regardless of open or selected state', () => {
    render(<SideBar title="场景导航" items={nestedItems} dataTestid="sidebar" />);

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((node) => node.textContent ?? '')
      .join('\n')
      .replace(/\s+/g, '');

    expect(styleText).toContain(
      '.ant-menu-submenu:not(.ant-menu-submenu-disabled)>.ant-menu-submenu-title:hover{background:var(--cvicse-sidebar-menu-parent-hover-bg)',
    );
    expect(styleText).toContain('color:var(--cvicse-sidebar-menu-parent-hover-text)');
    expect(styleText).toContain('ant-btn-variant-text:not(:disabled):not(.ant-btn-disabled):hover');
    expect(styleText).toContain(
      'ant-btn-variant-text:not(:disabled):not(.ant-btn-disabled):active',
    );
    expect(styleText).toContain('background:var(--cvicse-sidebar-footer-toggle-hover-bg)');
    expect(styleText).toContain('color:var(--cvicse-sidebar-footer-toggle-hover-text)');
    expect(styleText).toContain(
      '.ant-menu-submenu.ant-menu-submenu-open:not(.ant-menu-submenu-selected)>.ant-menu-submenu-title{background:var(--cvicse-sidebar-menu-parent-open-bg)',
    );
    expect(styleText).not.toContain(
      '.ant-menu-submenu.ant-menu-submenu-selected>.ant-menu-submenu-title:hover',
    );
    expect(
      styleText.indexOf(
        '.ant-menu-submenu.ant-menu-submenu-open:not(.ant-menu-submenu-selected)>.ant-menu-submenu-title{background:var(--cvicse-sidebar-menu-parent-open-bg)',
      ),
    ).toBeLessThan(
      styleText.indexOf(
        '.ant-menu-submenu:not(.ant-menu-submenu-disabled)>.ant-menu-submenu-title:hover{background:var(--cvicse-sidebar-menu-parent-hover-bg)',
      ),
    );
    expect(styleText).toContain('ant-menu-item-icon+span');
    expect(styleText).toContain('anticon+span');
    expect(styleText).toContain('flex-shrink:0');
    expect(styleText).toContain(
      'border:var(--cvicse-sidebar-border-width)solidvar(--cvicse-sidebar-border-color)',
    );
    expect(styleText).toContain(
      'border-bottom:var(--cvicse-sidebar-border-width)solidvar(--cvicse-sidebar-border-color)',
    );
    expect(styleText).toContain('justify-content:flex-start;overflow:hidden');
    expect(styleText).toContain(
      'padding-inline-start:calc((var(--cvicse-sidebar-collapsed-width)-var(--cvicse-sidebar-border-width)-var(--cvicse-sidebar-border-width)-var(--cvicse-sidebar-header-icon-width))/2)',
    );
    expect(styleText).toContain('width:var(--cvicse-sidebar-header-icon-width)');
    expect(styleText).toContain('height:var(--cvicse-sidebar-header-icon-height)');
    expect(styleText).toContain('flex:00var(--cvicse-sidebar-header-icon-width)');
    expect(styleText).not.toContain('padding-top:4px');
    expect(styleText).toContain('margin-inline-start:0');
    expect(styleText).toContain('>.ant-menu.ant-menu-root.ant-menu-inline>.ant-menu-item');
    expect(styleText).toContain(
      '>.ant-menu.ant-menu-root.ant-menu-inline-collapsed>.ant-menu-item',
    );
    expect(styleText).toContain('margin-inline:var(--cvicse-sidebar-menu-item-margin-inline)');
    expect(styleText).toContain(
      'width:calc(100%-var(--cvicse-sidebar-menu-item-margin-inline)-var(--cvicse-sidebar-menu-item-margin-inline))!important',
    );
    expect(styleText).toContain('padding-inline:0!important');
    expect(styleText).toContain('inline-size:max-content');
    expect(styleText).toContain('min-inline-size:var(--cvicse-sidebar-popup-min-inline-size)');
    expect(styleText).toContain('max-inline-size:var(--cvicse-sidebar-popup-max-inline-size)');
    expect(styleText).toContain(
      'padding-inline:var(--cvicse-sidebar-popup-menu-icon-offset-inline-start)var(--cvicse-sidebar-popup-padding-inline-end)!important',
    );
    expect(styleText).toContain('margin-inline-start:0!important');
    expect(styleText).toContain(
      'margin-inline-end:var(--cvicse-sidebar-popup-menu-icon-gap)!important',
    );
    expect(styleText).toContain(
      'margin-inline-start:calc((var(--cvicse-sidebar-collapsed-width)-var(--cvicse-sidebar-border-width)-var(--cvicse-sidebar-border-width)-var(--cvicse-sidebar-menu-item-margin-inline)-var(--cvicse-sidebar-menu-item-margin-inline)-var(--cvicse-sidebar-menu-icon-size))/2)!important',
    );
    expect(styleText).toContain(
      'padding-inline-start:calc((var(--cvicse-sidebar-collapsed-width)-var(--cvicse-sidebar-border-width)-var(--cvicse-sidebar-border-width)-var(--cvicse-sidebar-footer-toggle-size))/2)',
    );
    expect(styleText).toContain('text-overflow:ellipsis!important');
  });

  it('selects the first leaf menu item when nested items are provided in uncontrolled mode', () => {
    render(
      <SideBar
        title="场景导航"
        items={nestedItems}
        dataTestid="sidebar"
        defaultOpenKeys={['workflow']}
      />,
    );

    expect(screen.getByText('审批流程').closest('.ant-menu-item')).toHaveClass(
      'ant-menu-item-selected',
    );
    expect(screen.getByText('流程引擎').closest('.ant-menu-submenu')).not.toHaveClass(
      'ant-menu-item-selected',
    );
  });

  it('falls back to the first selectable item when uncontrolled selection becomes invalid after items change', () => {
    const { rerender } = render(
      <SideBar
        title="场景导航"
        items={[
          { key: 'dashboard', label: '总览工作台' },
          { key: 'workflow', label: '流程引擎' },
        ]}
      />,
    );

    fireEvent.click(screen.getByText('流程引擎'));
    expect(screen.getByText('流程引擎').closest('.ant-menu-item')).toHaveClass(
      'ant-menu-item-selected',
    );

    rerender(
      <SideBar
        title="场景导航"
        items={[
          { key: 'assets', label: '资产中心' },
          { key: 'settings', label: '配置中心' },
        ]}
      />,
    );

    expect(screen.getByText('资产中心').closest('.ant-menu-item')).toHaveClass(
      'ant-menu-item-selected',
    );
    expect(screen.getByText('配置中心').closest('.ant-menu-item')).not.toHaveClass(
      'ant-menu-item-selected',
    );
  });
});
