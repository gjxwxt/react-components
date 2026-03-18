import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { SvgIcon } from '../../src/svg-icon';

describe('SvgIcon', () => {
  afterEach(cleanup);

  it('renders icon classes and style', () => {
    render(<SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 18 }} />);

    const icon = screen.getByTestId('svg-icon--icon');
    expect(icon).toHaveClass('c-iconfont');
    expect(icon).toHaveClass('c-iconfont-home');
    expect(icon).toHaveStyle({ fontSize: '18px' });
  });
});

