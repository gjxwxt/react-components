import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProEmpty } from '..';

describe('ProEmpty', () => {
  afterEach(cleanup);

  it('uses brand illustration by default', () => {
    render(<ProEmpty description="暂无数据" />);
    expect(screen.getByTestId('pro-empty--empty')).toBeInTheDocument();
    expect(screen.getByTestId('pro-empty--illustration-svg')).toBeInTheDocument();
    expect(screen.getByText('暂无数据')).toBeInTheDocument();
  });

  it('supports falling back to antd simple illustration', () => {
    render(<ProEmpty description="暂无数据" simpleImage />);
    expect(screen.getByTestId('pro-empty--empty')).toBeInTheDocument();
    expect(screen.queryByTestId('pro-empty--illustration-svg')).not.toBeInTheDocument();
  });

  it('supports explicit data-testid', () => {
    render(<ProEmpty description="暂无数据" data-testid="custom-empty" />);
    expect(screen.getByTestId('custom-empty')).toBeInTheDocument();
  });
});
