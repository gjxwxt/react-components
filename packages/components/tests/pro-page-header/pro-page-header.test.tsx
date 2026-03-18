import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProPageHeader } from '../../src/pro-page-header';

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

    fireEvent.click(screen.getByLabelText(/back/i));
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
