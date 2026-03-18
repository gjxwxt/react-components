import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProEllipsis } from '../../src/pro-ellipsis';

describe('ProEllipsis', () => {
  afterEach(cleanup);

  it('renders text and tooltip title', () => {
    render(
      <ProEllipsis title="完整文本" width="120px">
        这是一段很长的文案
      </ProEllipsis>,
    );

    const text = screen.getByTestId('pro-ellipsis--text');
    expect(text).toBeInTheDocument();
    expect(text).toHaveAttribute('title', '完整文本');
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
    expect(text).toHaveAttribute('data-ellipsis', 'false');
  });
});

