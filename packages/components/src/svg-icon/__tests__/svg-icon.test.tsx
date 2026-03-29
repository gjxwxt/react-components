import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { SvgIcon } from '..';

describe('SvgIcon', () => {
  afterEach(cleanup);

  it('renders icon classes and style', () => {
    render(<SvgIcon name="home" prefix="c-iconfont" className="extra-icon" iconStyle={{ fontSize: 18 }} />);

    const icon = screen.getByTestId('svg-icon--icon');
    expect(icon.tagName).toBe('SPAN');
    expect(icon).toHaveClass('c-iconfont');
    expect(icon).toHaveClass('c-iconfont-home');
    expect(icon).toHaveClass('extra-icon');
    expect(icon).toHaveStyle({ fontSize: '18px' });
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('supports accessible icon labels when the icon is not decorative', () => {
    render(<SvgIcon name="warning" ariaLabel="告警图标" />);

    const icon = screen.getByLabelText('告警图标');
    expect(icon).toHaveAttribute('role', 'img');
    expect(icon).not.toHaveAttribute('aria-hidden');
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(<SvgIcon name="home" data-testid="explicit-icon" dataTestid="legacy-icon" />);

    expect(screen.getByTestId('explicit-icon')).toBeInTheDocument();
    expect(screen.queryByTestId('legacy-icon--icon')).not.toBeInTheDocument();
  });
});


