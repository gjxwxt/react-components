import React from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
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
    expect(toggleButton).toHaveStyle({
      width: 'var(--cvicse-sidebar-footer-toggle-size, 24px)',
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

  it('auto expands ancestor submenu when default selected key points to a child item', () => {
    render(
      <SideBar
        title="场景导航"
        items={nestedItems}
        defaultSelectedKey="workflow-approval"
        dataTestid="sidebar"
      />,
    );

    expect(screen.getByText('流程引擎').closest('.ant-menu-submenu')).toHaveClass(
      'ant-menu-submenu-open',
    );
    expect(screen.getByText('审批流程').closest('.ant-menu-item')).toHaveClass(
      'ant-menu-item-selected',
    );
  });

  it('requests controlled open keys sync when selected child route changes the active branch', () => {
    const onOpenChange = vi.fn();

    render(
      <SideBar
        title="场景导航"
        items={nestedItems}
        selectedKey="workflow-approval"
        openKeys={[]}
        onOpenChange={onOpenChange}
      />,
    );

    expect(onOpenChange).toHaveBeenCalledWith(['workflow']);
  });

  it('does not force reopen the selected parent submenu after the user manually closes it', () => {
    const ControlledExample = () => {
      const [openKeys, setOpenKeys] = React.useState<string[]>([]);

      return (
        <SideBar
          title="场景导航"
          items={nestedItems}
          selectedKey="workflow-approval"
          openKeys={openKeys}
          onOpenChange={setOpenKeys}
          dataTestid="sidebar"
        />
      );
    };

    render(<ControlledExample />);

    const submenu = screen.getByText('流程引擎').closest('.ant-menu-submenu');
    expect(submenu).toHaveClass('ant-menu-submenu-open');

    fireEvent.click(screen.getByText('流程引擎'));
    expect(submenu).not.toHaveClass('ant-menu-submenu-open');
  });

  it('renders submenu arrows with the SideBar SVG chevron by default', () => {
    render(
      <SideBar
        title="场景导航"
        items={nestedItems}
        dataTestid="sidebar"
        defaultOpenKeys={['workflow']}
      />,
    );

    const arrow = screen
      .getByText('流程引擎')
      .closest('.ant-menu-submenu-title')
      ?.querySelector('.cvicse-side-bar-submenu-arrow');

    expect(arrow).toHaveClass('ant-menu-submenu-arrow');
    expect(arrow).toHaveClass('is-open');
    expect(arrow?.querySelector('svg.cvicse-side-bar-submenu-arrow-icon')).toBeInTheDocument();
    expect(arrow?.querySelector('path')?.getAttribute('d')).toBe('M2 3.25L5 6.25L8 3.25');
  });

  it('allows menuProps.expandIcon to override the default SVG chevron', () => {
    const { rerender } = render(
      <SideBar
        title="场景导航"
        items={nestedItems}
        dataTestid="sidebar"
        menuProps={{ expandIcon: () => <span data-testid="custom-expand-icon">+</span> }}
      />,
    );

    expect(screen.getByTestId('custom-expand-icon')).toBeInTheDocument();
    expect(
      screen
        .getByText('流程引擎')
        .closest('.ant-menu-submenu-title')
        ?.querySelector('.cvicse-side-bar-submenu-arrow-icon'),
    ).not.toBeInTheDocument();

    rerender(
      <SideBar
        title="场景导航"
        items={nestedItems}
        dataTestid="sidebar"
        menuProps={{ expandIcon: null }}
      />,
    );

    expect(screen.queryByTestId('custom-expand-icon')).not.toBeInTheDocument();
    expect(
      screen
        .getByText('流程引擎')
        .closest('.ant-menu-submenu-title')
        ?.querySelector('.cvicse-side-bar-submenu-arrow-icon'),
    ).not.toBeInTheDocument();
  });

  it('disables antd px inlineIndent for inline submenu items', () => {
    render(
      <SideBar
        title="场景导航"
        items={nestedItems}
        dataTestid="sidebar"
        defaultOpenKeys={['workflow']}
      />,
    );

    const childItem = screen.getByText('审批流程').closest('.ant-menu-item');
    expect(childItem?.getAttribute('style')).toContain('padding-left: 0px;');
    expect(childItem?.getAttribute('style')).not.toContain('padding-left: 48px;');
  });

  it('applies popup class to collapsed submenu items', () => {
    render(<SideBar title="场景导航" items={nestedItems} collapsed dataTestid="sidebar" />);

    const menu = screen.getByTestId('sidebar--menu').querySelector('.ant-menu');
    expect(menu).toBeInTheDocument();
  });

  it('keeps collapsed submenu popup state internal instead of writing external open keys', () => {
    vi.useFakeTimers();
    const onOpenChange = vi.fn();

    render(
      <SideBar
        title="场景导航"
        items={nestedItems}
        collapsed
        openKeys={[]}
        onOpenChange={onOpenChange}
        dataTestid="sidebar"
      />,
    );

    const submenuTitle = screen
      .getByTestId('sidebar--menu')
      .querySelector('.ant-menu-submenu-title');
    fireEvent.mouseEnter(submenuTitle!);

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('forwards inline style to the root container', () => {
    render(
      <SideBar title="场景导航" items={items} dataTestid="sidebar" style={{ minHeight: 320 }} />,
    );

    expect(screen.getByTestId('sidebar--container')).toHaveStyle({
      minHeight: '320px',
    });
  });

  it('does not inline default size tokens when no explicit width or dimensions are provided', () => {
    render(<SideBar title="场景导航" items={items} dataTestid="sidebar" />);

    const container = screen.getByTestId('sidebar--container');
    const inlineStyle = container.getAttribute('style') ?? '';

    expect(inlineStyle).not.toContain('--cvicse-sidebar-width:');
    expect(inlineStyle).not.toContain('--cvicse-sidebar-collapsed-width:');
    expect(inlineStyle).not.toContain('--cvicse-sidebar-border-radius:');
    expect(inlineStyle).not.toContain('--cvicse-sidebar-menu-font-size:');
    expect(inlineStyle).not.toContain('--cvicse-sidebar-menu-item-border-radius:');
    expect(inlineStyle).not.toContain('--cvicse-sidebar-popup-min-inline-size:');
    expect(inlineStyle).not.toContain('--cvicse-sidebar-popup-border-radius:');
    expect(inlineStyle).not.toContain('--cvicse-sidebar-footer-padding-inline-start:');
    expect(inlineStyle).not.toContain('--cvicse-sidebar-footer-toggle-border-radius:');
  });

  it('supports CSS length strings for expanded and collapsed widths via explicit size tokens', () => {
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
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-width: 20.8rem;');
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-collapsed-width: 4.2rem;');
    expect(container).toHaveAttribute('data-collapsed', 'true');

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

    expect(screen.getByTestId('sidebar--container')).toHaveAttribute('data-collapsed', 'false');
  });

  it('only inlines explicitly provided dimensions and keeps number-to-px semantics', () => {
    render(
      <SideBar
        title="场景导航"
        items={items}
        dataTestid="sidebar"
        width={220}
        collapsedWidth={82}
        dimensions={{
          headerPaddingBlock: '0.8rem',
          headerPaddingInlineStart: '1rem',
          headerPaddingInlineEnd: '1rem',
          headerCollapsedPaddingInlineEnd: '0.8rem',
          headerContentGap: '0.8rem',
          borderRadius: '0.8rem',
          menuPaddingBlock: '0.8rem',
          menuFontSize: 14,
          subMenuFontSize: '1.3rem',
          menuItemHeight: '4rem',
          subMenuItemHeight: '3.6rem',
          menuItemBorderRadius: '0.8rem',
          menuIconSize: '1.4rem',
          menuIconGap: '1.2rem',
          menuIconOffsetInlineStart: '1.6rem',
          popupMinInlineSize: '11.2rem',
          popupMaxInlineSize: 'min(22rem, 240px, calc(100vw - 32px))',
          popupBorderRadius: '0.8rem',
          popupMenuItemBorderRadius: '0.8rem',
          popupPaddingBlock: '0rem',
          popupPaddingInline: '0rem',
          popupMenuIconOffsetInlineStart: '1.2rem',
          popupMenuIconGap: '0.8rem',
          popupPaddingInlineEnd: '1.2rem',
          collapsedTooltipFontSize: '1.4rem',
          collapsedTooltipLineHeight: '2rem',
          collapsedTooltipPaddingBlock: '0.6rem',
          collapsedTooltipPaddingInline: '0.8rem',
          collapsedTooltipMaxInlineSize: '24rem',
          submenuArrowInlineEnd: '1.6rem',
          submenuArrowWidth: '1rem',
          submenuArrowLineWidth: '0.6rem',
          submenuArrowLineHeight: '0.15rem',
          footerPaddingInlineStart: '1.68rem',
          footerToggleBorderRadius: '0.4rem',
          headerIconWidth: '4.3125rem',
          headerIconHeight: '1.5rem',
        }}
      />,
    );

    const container = screen.getByTestId('sidebar--container');
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-border-width: 1px;');
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-width: 220px;');
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-collapsed-width: 82px;');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-padding-block: 0.8rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-padding-inline-start: 1rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-padding-inline-end: 1rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-collapsed-padding-inline-end: 0.8rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-content-gap: 0.8rem;',
    );
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-border-radius: 0.8rem;');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-padding-block: 0.8rem;',
    );
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-menu-font-size: 14px;');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-sub-item-font-size: 1.3rem;',
    );
    expect(container.getAttribute('style')).toContain('--cvicse-sidebar-menu-item-height: 4rem;');
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-sub-item-height: 3.6rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-menu-item-border-radius: 0.8rem;',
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
      '--cvicse-sidebar-popup-border-radius: 0.8rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-menu-item-border-radius: 0.8rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-padding-block: 0rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-popup-padding-inline: 0rem;',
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
      '--cvicse-sidebar-collapsed-tooltip-font-size: 1.4rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-collapsed-tooltip-line-height: 2rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-collapsed-tooltip-padding-block: 0.6rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-collapsed-tooltip-padding-inline: 0.8rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-collapsed-tooltip-max-inline-size: 24rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-submenu-arrow-inline-end: 1.6rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-submenu-arrow-width: 1rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-submenu-arrow-line-width: 0.6rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-submenu-arrow-line-height: 0.15rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-footer-padding-inline-start: 1.68rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-footer-toggle-border-radius: 0.4rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-icon-width: 4.3125rem;',
    );
    expect(container.getAttribute('style')).toContain(
      '--cvicse-sidebar-header-icon-height: 1.5rem;',
    );
    expect(container.getAttribute('style')).not.toContain('--cvicse-sidebar-footer-min-height:');
    expect(container.getAttribute('style')).not.toContain('--cvicse-sidebar-submenu-indent:');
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
    expect(styleText).toContain('width:var(--cvicse-sidebar-width,220px)');
    expect(styleText).toContain(
      'border:var(--cvicse-sidebar-border-width,1px)solidvar(--cvicse-sidebar-border-color)',
    );
    expect(styleText).toContain('border-radius:var(--cvicse-sidebar-border-radius,8px)');
    expect(styleText).toContain('width:var(--cvicse-sidebar-collapsed-width,81.6px)');
    expect(styleText).toContain(
      'border-bottom:var(--cvicse-sidebar-border-width,1px)solidvar(--cvicse-sidebar-border-color)',
    );
    expect(styleText).toContain('padding-block:var(--cvicse-sidebar-header-padding-block,8px)');
    expect(styleText).toContain(
      'padding-inline-start:var(--cvicse-sidebar-header-padding-inline-start,10px)',
    );
    expect(styleText).toContain(
      'padding-inline-end:var(--cvicse-sidebar-header-padding-inline-end,10px)',
    );
    expect(styleText).toContain('justify-content:flex-start;overflow:hidden');
    expect(styleText).toContain(
      'padding-inline-start:calc((var(--cvicse-sidebar-collapsed-width,81.6px)-var(--cvicse-sidebar-border-width,1px)-var(--cvicse-sidebar-border-width,1px)-var(--cvicse-sidebar-collapsed-icon-width,var(--cvicse-sidebar-header-icon-width,20px)))/2)',
    );
    expect(styleText).toContain(
      'padding-inline-end:var(--cvicse-sidebar-header-collapsed-padding-inline-end,8px)',
    );
    expect(styleText).toContain('gap:var(--cvicse-sidebar-header-content-gap,8px)');
    expect(styleText).toContain('width:var(--cvicse-sidebar-header-icon-width,20px)');
    expect(styleText).toContain('height:var(--cvicse-sidebar-header-icon-height,20px)');
    expect(styleText).toContain('flex:00var(--cvicse-sidebar-header-icon-width,20px)');
    expect(styleText).not.toContain('padding-top:4px');
    expect(styleText).toContain('padding:var(--cvicse-sidebar-menu-padding-block,8px)0');
    expect(styleText).toContain('margin-inline-start:0');
    expect(styleText).toContain('border-radius:var(--cvicse-sidebar-menu-item-border-radius,8px)');
    expect(styleText).toContain('>.ant-menu.ant-menu-root.ant-menu-inline>.ant-menu-item');
    expect(styleText).toContain(
      '>.ant-menu.ant-menu-root.ant-menu-inline-collapsed>.ant-menu-item',
    );
    expect(styleText).toContain('min-height:var(--cvicse-sidebar-menu-item-height,40px)!important');
    expect(styleText).toContain('.ant-menu-inline.ant-menu-sub.ant-menu-item');
    expect(styleText).toContain('.ant-menu-inline.ant-menu-sub.ant-menu-submenu-title');
    expect(styleText).toContain(
      'padding-inline-start:var(--cvicse-sidebar-submenu-indent,32px)!important',
    );
    expect(styleText).toContain(
      'margin-inline-start:max(0px,calc(var(--cvicse-sidebar-menu-icon-offset-inline-start,16px)+var(--cvicse-sidebar-menu-icon-size,16px)+var(--cvicse-sidebar-menu-icon-gap,12px)-var(--cvicse-sidebar-submenu-indent,32px)))!important',
    );
    expect(styleText).toContain(
      'inset-inline-end:var(--cvicse-sidebar-submenu-arrow-inline-end,16px)',
    );
    expect(styleText).toContain('width:var(--cvicse-sidebar-submenu-arrow-width,10px)');
    expect(styleText).toContain('.ant-menu-submenu-arrow.cvicse-side-bar-submenu-arrow{');
    expect(styleText).toContain('display:inline-flex');
    expect(styleText).toContain('height:var(--cvicse-sidebar-submenu-arrow-width,10px)');
    expect(styleText).toContain('transform:translateY(-50%)!important');
    expect(styleText).toContain('.ant-menu-submenu-arrow.cvicse-side-bar-submenu-arrow::before');
    expect(styleText).toContain('content:none!important');
    expect(styleText).toContain(
      '.cvicse-side-bar-submenu-arrow-icon{display:block;width:var(--cvicse-sidebar-submenu-arrow-line-width,6px);height:var(--cvicse-sidebar-submenu-arrow-line-width,6px)',
    );
    expect(styleText).toContain(
      '.cvicse-side-bar-submenu-arrow.is-open.cvicse-side-bar-submenu-arrow-icon',
    );
    expect(styleText).toContain('stroke-width:var(--cvicse-sidebar-submenu-arrow-stroke-width,2)');
    expect(styleText).toContain(
      '.ant-menu-sub.ant-menu-inline.ant-menu-item>.ant-menu-item-icon+.ant-menu-title-content',
    );
    expect(styleText).toContain('margin-inline:var(--cvicse-sidebar-menu-item-margin-inline,4px)');
    expect(styleText).toContain('margin-block:var(--cvicse-sidebar-menu-item-margin-block,4px)');
    expect(styleText).toContain(
      'width:calc(100%-var(--cvicse-sidebar-menu-item-margin-inline,4px)-var(--cvicse-sidebar-menu-item-margin-inline,4px))!important',
    );
    expect(styleText).toContain('height:var(--cvicse-sidebar-menu-item-height,40px)!important');
    expect(styleText).toContain(
      'line-height:var(--cvicse-sidebar-menu-item-height,40px)!important',
    );
    expect(styleText).toContain('padding-inline:0!important');
    expect(styleText).toContain('inline-size:max-content');
    expect(styleText).toContain(
      'min-inline-size:var(--cvicse-sidebar-popup-min-inline-size,176px)',
    );
    expect(styleText).toContain(
      'max-inline-size:var(--cvicse-sidebar-popup-max-inline-size,min(22rem,240px,calc(100vw-32px)))',
    );
    expect(styleText).toContain(
      'border-radius:var(--cvicse-sidebar-popup-border-radius,8px)!important',
    );
    expect(styleText).toContain(
      'border-radius:var(--cvicse-sidebar-popup-menu-item-border-radius,var(--cvicse-sidebar-menu-item-border-radius,8px))!important',
    );
    expect(styleText).toContain(
      'padding:var(--cvicse-sidebar-popup-padding-block,0px)var(--cvicse-sidebar-popup-padding-inline,0px)!important',
    );
    expect(styleText).toContain(
      'padding-inline:var(--cvicse-sidebar-popup-menu-icon-offset-inline-start,12px)var(--cvicse-sidebar-popup-padding-inline-end,12px)!important',
    );
    expect(styleText).toContain('cvicse-side-bar-collapsed-tooltip');
    expect(styleText).toContain(
      'max-width:var(--cvicse-sidebar-collapsed-tooltip-max-inline-size,240px)!important',
    );
    expect(styleText).toContain(
      'font-size:var(--cvicse-sidebar-collapsed-tooltip-font-size,var(--cvicse-sidebar-menu-font-size,14px))!important',
    );
    expect(styleText).toContain(
      'line-height:var(--cvicse-sidebar-collapsed-tooltip-line-height,20px)!important',
    );
    expect(styleText).toContain(
      'padding:var(--cvicse-sidebar-collapsed-tooltip-padding-block,6px)var(--cvicse-sidebar-collapsed-tooltip-padding-inline,8px)!important',
    );
    expect(styleText).toContain('margin-inline-start:0!important');
    expect(styleText).toContain(
      'margin-inline-end:var(--cvicse-sidebar-popup-menu-icon-gap,8px)!important',
    );
    expect(styleText).toContain('height:var(--cvicse-sidebar-menu-sub-item-height,36px)!important');
    expect(styleText).toContain(
      'line-height:var(--cvicse-sidebar-menu-sub-item-height,36px)!important',
    );
    expect(styleText).toContain('ant-menu-item-iconsvg');
    expect(styleText).toContain('width:100%');
    expect(styleText).toContain('height:100%');
    expect(styleText).toContain(
      'margin-inline-start:calc((var(--cvicse-sidebar-collapsed-width,81.6px)-var(--cvicse-sidebar-border-width,1px)-var(--cvicse-sidebar-border-width,1px)-var(--cvicse-sidebar-menu-item-margin-inline,4px)-var(--cvicse-sidebar-menu-item-margin-inline,4px)-var(--cvicse-sidebar-menu-icon-size,16px))/2)!important',
    );
    expect(styleText).not.toContain(
      'margin-inline-start:calc((100%-var(--cvicse-sidebar-menu-icon-size,16px))/2)!important',
    );
    expect(styleText).toContain(
      'font-size:var(--cvicse-sidebar-menu-icon-font-size,14px)!important',
    );
    expect(styleText).toContain('line-height:1!important');
    expect(styleText).toContain('height:0!important');
    expect(styleText).toContain('max-height:0!important');
    expect(styleText).toContain('line-height:0!important');
    expect(styleText).toContain('pointer-events:none!important');
    expect(styleText).toContain(
      'padding-inline-start:calc((var(--cvicse-sidebar-collapsed-width,81.6px)-var(--cvicse-sidebar-border-width,1px)-var(--cvicse-sidebar-border-width,1px)-var(--cvicse-sidebar-footer-toggle-size,24px))/2)',
    );
    expect(styleText).toContain('font-size:var(--cvicse-sidebar-menu-icon-font-size,14px)');
    expect(styleText).toContain(
      'border-radius:var(--cvicse-sidebar-footer-toggle-border-radius,4px)',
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

describe('SideBar — collapsedIcon and headerContentRender', () => {
  afterEach(cleanup);

  it('renders icon in expanded state', () => {
    render(
      <SideBar
        items={items}
        icon={<img src="logo.png" alt="expanded" data-testid="icon-expanded" />}
        collapsedIcon={<img src="logo-small.png" alt="collapsed" data-testid="icon-collapsed" />}
      />,
    );
    expect(screen.getByTestId('icon-expanded')).toBeInTheDocument();
    expect(screen.queryByTestId('icon-collapsed')).not.toBeInTheDocument();
  });

  it('renders collapsedIcon in collapsed state', () => {
    render(
      <SideBar
        items={items}
        icon={<img src="logo.png" alt="expanded" data-testid="icon-expanded" />}
        collapsedIcon={<img src="logo-small.png" alt="collapsed" data-testid="icon-collapsed" />}
        collapsed
      />,
    );
    expect(screen.getByTestId('icon-collapsed')).toBeInTheDocument();
    expect(screen.queryByTestId('icon-expanded')).not.toBeInTheDocument();
  });

  it('falls back to icon when collapsedIcon is not provided in collapsed state', () => {
    render(
      <SideBar
        items={items}
        icon={<img src="logo.png" alt="logo" data-testid="icon-only" />}
        collapsed
      />,
    );
    // icon is reused in collapsed state — the same testid should be present
    expect(screen.getByTestId('icon-only')).toBeInTheDocument();
  });

  it('renders headerContentRender instead of title', () => {
    render(
      <SideBar
        items={items}
        icon={<span />}
        headerContentRender={() => <span data-testid="custom-content">自定义内容</span>}
        title="不应渲染"
      />,
    );
    expect(screen.getByTestId('custom-content')).toBeInTheDocument();
    expect(screen.queryByText('不应渲染')).not.toBeInTheDocument();
  });

  it('passes collapsed state to headerContentRender', () => {
    const { rerender } = render(
      <SideBar
        items={items}
        headerContentRender={({ collapsed }) => (
          <span data-testid="content-state">{collapsed ? 'collapsed' : 'expanded'}</span>
        )}
      />,
    );
    expect(screen.getByTestId('content-state')).toHaveTextContent('expanded');

    rerender(
      <SideBar
        items={items}
        collapsed
        headerContentRender={({ collapsed }) => (
          <span data-testid="content-state">{collapsed ? 'collapsed' : 'expanded'}</span>
        )}
      />,
    );
    expect(screen.getByTestId('content-state')).toHaveTextContent('collapsed');
  });

  it('does not show header when neither icon nor collapsedIcon nor title nor headerContentRender is provided', () => {
    render(<SideBar items={items} />);
    expect(screen.queryByTestId('side-bar--header')).not.toBeInTheDocument();
  });

  it('shows header when only collapsedIcon is provided', () => {
    render(<SideBar items={items} collapsedIcon={<img src="logo-small.png" alt="collapsed" />} />);
    expect(screen.getByTestId('side-bar--header')).toBeInTheDocument();
  });

  it('emits --cvicse-sidebar-collapsed-icon-width inline when collapsedIconWidth is set', () => {
    const { container } = render(
      <SideBar
        items={items}
        icon={<span />}
        dimensions={{ collapsedIconWidth: '4.2rem', collapsedIconHeight: '4rem' }}
      />,
    );
    const root = container.querySelector('.cvicse-side-bar') as HTMLElement;
    expect(root.style.getPropertyValue('--cvicse-sidebar-collapsed-icon-width')).toBe('4.2rem');
    expect(root.style.getPropertyValue('--cvicse-sidebar-collapsed-icon-height')).toBe('4rem');
  });

  it('does NOT emit --cvicse-sidebar-collapsed-icon-width inline when not set (relies on token fallback)', () => {
    const { container } = render(<SideBar items={items} icon={<span />} />);
    const root = container.querySelector('.cvicse-side-bar') as HTMLElement;
    expect(root.style.getPropertyValue('--cvicse-sidebar-collapsed-icon-width')).toBe('');
  });

  it('converts numeric collapsedIconWidth to px string', () => {
    const { container } = render(
      <SideBar
        items={items}
        icon={<span />}
        dimensions={{ collapsedIconWidth: 42, collapsedIconHeight: 40 }}
      />,
    );
    const root = container.querySelector('.cvicse-side-bar') as HTMLElement;
    expect(root.style.getPropertyValue('--cvicse-sidebar-collapsed-icon-width')).toBe('42px');
    expect(root.style.getPropertyValue('--cvicse-sidebar-collapsed-icon-height')).toBe('40px');
  });
});
