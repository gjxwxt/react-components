import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProBreadCrumb } from '..';

describe('ProBreadCrumb', () => {
  afterEach(cleanup);

  it('renders breadcrumb items', () => {
    render(
      <ProBreadCrumb
        data={[
          { path: '/', name: '首页' },
          { path: '/detail', name: '详情' },
        ]}
      />,
    );

    expect(screen.getByText('首页')).toBeInTheDocument();
    expect(screen.getByText('详情')).toBeInTheDocument();
  });

  it('renders intermediate items as links and supports click handlers', () => {
    const onHomeClick = vi.fn();
    render(
      <ProBreadCrumb
        data={[
          { path: '/', name: '首页', onClick: onHomeClick },
          { path: '/detail', name: '详情' },
        ]}
      />,
    );

    const home = screen.getByText('首页');
    expect(home.tagName).toBe('A');
    fireEvent.click(home);
    expect(onHomeClick).toHaveBeenCalledTimes(1);

    const detail = screen.getByText('详情');
    expect(detail.tagName).toBe('SPAN');
  });

  it('supports explicit data-testid and root container styling props', () => {
    render(
      <ProBreadCrumb
        data-testid="explicit-breadcrumb"
        className="custom-breadcrumb"
        style={{ marginBottom: 16 }}
        data={[
          { path: '/', name: '首页' },
          { path: '/detail', name: '详情' },
        ]}
      />,
    );

    const breadcrumb = screen.getByTestId('explicit-breadcrumb');
    expect(breadcrumb).toBeInTheDocument();
    expect(breadcrumb.parentElement).toHaveClass('custom-breadcrumb');
    expect(breadcrumb.parentElement).toHaveStyle({ marginBottom: '16px' });
  });

  it('supports item-level className, style, and maxWidth', () => {
    const { container } = render(
      <ProBreadCrumb
        data={[
          {
            path: '/',
            name: '首页',
            className: 'home-item',
            style: { fontWeight: 'bold' },
          },
          {
            path: '/long',
            name: '长文本',
            maxWidth: 100,
          },
        ]}
      />,
    );

    const home = container.querySelector('.home-item');
    expect(home).toBeInTheDocument();
    expect(home).toHaveStyle({ fontWeight: 'bold' });

    // ProEllipsis container has a data-testid pro-ellipsis--text
    const ellipsisContainer = screen.getByTestId('pro-ellipsis--text');
    expect(ellipsisContainer).toHaveStyle({ width: '100px' });
  });
});
