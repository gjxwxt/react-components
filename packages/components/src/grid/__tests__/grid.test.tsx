import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import '../../__tests__/setup';

import { Grid } from '..';

describe('Grid', () => {
  afterEach(cleanup);

  it('renders children', () => {
    render(
      <Grid>
        <div>item-a</div>
        <div>item-b</div>
      </Grid>,
    );

    expect(screen.getByText('item-a')).toBeInTheDocument();
    expect(screen.getByText('item-b')).toBeInTheDocument();
  });

  it('supports fixed columns and gap', () => {
    render(
      <Grid columns={3} gap={16} data-testid="demo-grid">
        <div>item</div>
      </Grid>,
    );
    const root = screen.getByTestId('demo-grid');
    expect(root).toHaveStyle({ display: 'grid' });
    expect(root).toHaveStyle({ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' });
    expect(root).toHaveStyle({ gap: '16px' });
  });

  it('supports auto-fit layout by minColumnWidth', () => {
    render(
      <Grid minColumnWidth={240} data-testid="auto-grid">
        <div>item</div>
      </Grid>,
    );
    expect(screen.getByTestId('auto-grid')).toHaveStyle({
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    });
  });

  it('supports rowGap and columnGap overrides', () => {
    render(
      <Grid gap={12} rowGap={20} columnGap="24px" data-testid="axis-grid">
        <div>item</div>
      </Grid>,
    );

    expect(screen.getByTestId('axis-grid')).toHaveStyle({
      gap: '12px',
      rowGap: '20px',
      columnGap: '24px',
    });
  });
});
