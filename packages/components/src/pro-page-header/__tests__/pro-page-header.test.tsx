import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProPageHeader } from '..';

describe('ProPageHeader', () => {
  afterEach(cleanup);

  it('renders title and subtitle', () => {
    render(<ProPageHeader title="资产中心" subTitle="总览页面" />);

    expect(screen.getByText('资产中心')).toBeInTheDocument();
    expect(screen.getByText('总览页面')).toBeInTheDocument();
  });

  it('calls back handler', () => {
    const onBack = vi.fn();
    render(<ProPageHeader title="资产中心" onBack={onBack} />);

    const backButton = screen.getByLabelText('返回');
    expect(backButton).toHaveClass('ant-btn');
    fireEvent.click(backButton);
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('supports extra area and explicit data-testid', () => {
    render(<ProPageHeader title="资产中心" extra={<span>操作区</span>} data-testid="asset-header" />);

    expect(screen.getByTestId('asset-header')).toBeInTheDocument();
    expect(screen.getByTestId('pro-page-header--extra')).toHaveTextContent('操作区');
  });

  it('forwards className and style to the root container', () => {
    render(<ProPageHeader title="资产中心" className="custom-page-header" style={{ marginBottom: 24 }} />);

    expect(screen.getByTestId('pro-page-header--page-header')).toHaveClass('custom-page-header');
    expect(screen.getByTestId('pro-page-header--page-header')).toHaveStyle({
      marginBottom: '24px',
    });
  });
});

