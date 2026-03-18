import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProDescription } from '../../src/pro-description';

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

describe('ProDescription', () => {
  afterEach(cleanup);

  it('renders value by prop and default fallback', () => {
    render(
      <ProDescription
        data={{ name: 'CVICSE' }}
        schema={[
          { label: '名称', prop: 'name' },
          { label: '描述', prop: 'desc', default: '-' },
        ]}
      />,
    );

    expect(screen.getByText('CVICSE')).toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();
  });

  it('supports custom render item', () => {
    render(
      <ProDescription
        data={{ status: 'running' }}
        schema={[
          {
            label: '状态',
            prop: 'status',
            render: (value) => <span data-testid="status-render">{String(value).toUpperCase()}</span>,
          },
        ]}
      />,
    );

    expect(screen.getByTestId('status-render')).toHaveTextContent('RUNNING');
  });
});
