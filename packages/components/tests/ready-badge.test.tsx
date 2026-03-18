import React from 'react';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ReadyBadge } from '../src';

describe('ReadyBadge', () => {
  it('renders the default ready text', () => {
    render(<ReadyBadge />);

    expect(screen.getByText('Components package ready')).toBeInTheDocument();
  });

  it('renders a custom label when provided', () => {
    render(<ReadyBadge label="Shared core connected" />);

    expect(screen.getByText('Shared core connected')).toBeInTheDocument();
  });
});
