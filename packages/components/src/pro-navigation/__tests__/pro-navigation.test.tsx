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

    const alertButton = screen.getByTestId('pro-navigation--action-alert');
    expect(alertButton).toHaveClass('ant-btn');
    fireEvent.click(alertButton);
    expect(onAlert).toHaveBeenCalledTimes(1);
  });
});


