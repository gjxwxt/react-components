import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { SideBar } from '..';

const items = [
  { key: 'dashboard', label: '总览工作台' },
  { key: 'workflow', label: '流程引擎' },
];

describe('SideBar', () => {
  afterEach(cleanup);

  it('renders title and menu items', () => {
    render(<SideBar title="场景导航" items={items} />);

    expect(screen.getByText('场景导航')).toBeInTheDocument();
    expect(screen.getByText('总览工作台')).toBeInTheDocument();
    expect(screen.getByText('流程引擎')).toBeInTheDocument();
  });

  it('calls onSelect when clicking menu item', () => {
    const onSelect = vi.fn();
    render(<SideBar title="场景导航" items={items} onSelect={onSelect} />);

    fireEvent.click(screen.getByText('流程引擎'));
    expect(onSelect).toHaveBeenCalledWith('workflow');
  });

  it('supports uncontrolled collapse toggle', () => {
    render(<SideBar title="场景导航" items={items} dataTestid="enterprise-side" />);

    expect(screen.getByTestId('enterprise-side--container')).toHaveAttribute('data-collapsed', 'false');
    expect(screen.getByTestId('enterprise-side--title')).toHaveAttribute('aria-hidden', 'false');

    fireEvent.click(screen.getByRole('button', { name: '收起侧栏' }));

    expect(screen.getByTestId('enterprise-side--container')).toHaveClass('is-collapsed');
    expect(screen.getByTestId('enterprise-side--container')).toHaveAttribute('data-collapsed', 'true');
    expect(screen.getByTestId('enterprise-side--title')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('enterprise-side--footer')).toBeInTheDocument();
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

  it('supports built-in theme presets', () => {
    render(<SideBar title="场景导航" items={items} theme="dark" dataTestid="sidebar" />);

    expect(screen.getByTestId('sidebar--container')).toHaveAttribute('data-theme', 'dark');
    expect(screen.getByTestId('sidebar--container')).toHaveStyle({
      backgroundColor: 'rgb(23, 31, 45)',
    });
  });

  it('exposes menu state tokens on container styles', () => {
    render(<SideBar title="场景导航" items={items} theme="default" dataTestid="sidebar" />);

    expect(screen.getByTestId('sidebar--container')).toHaveStyle({
      '--cvicse-sidebar-menu-parent-open-bg': '#237cff',
      '--cvicse-sidebar-menu-selected-bar': '#237cff',
    });
  });
});
