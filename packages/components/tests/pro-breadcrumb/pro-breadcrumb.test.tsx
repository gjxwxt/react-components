import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProBreadCrumb } from '../../src/pro-breadcrumb';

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
});
