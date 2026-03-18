import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProConfigProvider } from '..';

describe('ProConfigProvider', () => {
  afterEach(cleanup);

  it('renders children', () => {
    render(
      <ProConfigProvider>
        <div>provider-content</div>
      </ProConfigProvider>,
    );

    expect(screen.getByText('provider-content')).toBeInTheDocument();
  });
});


