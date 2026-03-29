import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { HeaderTags } from '..';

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
});


