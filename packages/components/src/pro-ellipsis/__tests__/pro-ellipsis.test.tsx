import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProEllipsis } from '..';

describe('ProEllipsis', () => {
  afterEach(cleanup);

  it('renders text and tooltip title', () => {
    render(
      <ProEllipsis title="完整文本" width="120px" className="custom-ellipsis" style={{ color: 'rgb(255, 0, 0)' }}>
        这是一段很长的文案
      </ProEllipsis>,
    );

    const text = screen.getByTestId('pro-ellipsis--text');
    expect(text).toBeInTheDocument();
    expect(text).not.toHaveAttribute('title');
    expect(text).toHaveClass('custom-ellipsis');
    expect(text).toHaveStyle({ color: 'rgb(255, 0, 0)' });
    expect(text).toHaveStyle({ whiteSpace: 'nowrap' });
    expect(text).toHaveStyle({ overflowWrap: 'break-word' });
  });

  it('enables tooltip only when text is actually ellipsized', () => {
    render(
      <ProEllipsis title="完整文本" width="120px">
        这是一段很长的文案
      </ProEllipsis>,
    );

    const text = screen.getByTestId('pro-ellipsis--text');

    Object.defineProperty(text, 'scrollWidth', { configurable: true, value: 200 });
    Object.defineProperty(text, 'clientWidth', { configurable: true, value: 120 });
    fireEvent.mouseEnter(text);
    expect(text).toHaveAttribute('data-ellipsis', 'true');

    Object.defineProperty(text, 'scrollWidth', { configurable: true, value: 100 });
    Object.defineProperty(text, 'clientWidth', { configurable: true, value: 120 });
    Object.defineProperty(text, 'scrollHeight', { configurable: true, value: 20 });
    Object.defineProperty(text, 'clientHeight', { configurable: true, value: 20 });
    fireEvent.mouseEnter(text);
    expect(text).not.toHaveAttribute('data-ellipsis');
  });

  it('keeps explicit falsey title values instead of falling back to children', () => {
    render(<ProEllipsis title={false}>原始文本</ProEllipsis>);

    const text = screen.getByTestId('pro-ellipsis--text');
    Object.defineProperty(text, 'scrollWidth', { configurable: true, value: 200 });
    Object.defineProperty(text, 'clientWidth', { configurable: true, value: 120 });
    fireEvent.mouseEnter(text);

    expect(text).toHaveAttribute('data-ellipsis', 'true');
    expect(text).toHaveStyle({ whiteSpace: 'nowrap' });
  });

  it('uses multi-line ellipsis styles when lineClamp is greater than one', () => {
    render(
      <ProEllipsis lineClamp={2} width="160px">
        这是一段需要多行展示的很长文案
      </ProEllipsis>,
    );

    const text = screen.getByTestId('pro-ellipsis--text');
    expect(text).toHaveStyle({ display: '-webkit-box' });
    expect((text as HTMLDivElement).style.webkitLineClamp).toBe('2');
  });

  it('clamps invalid lineClamp values to a single line', () => {
    render(
      <ProEllipsis lineClamp={0} width="160px">
        这是一段需要被兜底成单行的文案
      </ProEllipsis>,
    );

    const text = screen.getByTestId('pro-ellipsis--text');
    expect(text).toHaveStyle({ whiteSpace: 'nowrap' });
  });
});


