import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';

import { ProSteps } from '..';

describe('ProSteps', () => {
  afterEach(cleanup);

  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: () => ({
        matches: false,
        media: '',
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }),
    });
  }

  it('renders step titles', () => {
    render(
      <ProSteps
        current={1}
        steps={[{ title: '开始' }, { title: '进行中' }, { title: '完成' }]}
      />,
    );

    expect(screen.getByText('开始')).toBeInTheDocument();
    expect(screen.getByText('进行中')).toBeInTheDocument();
    expect(screen.getByText('完成')).toBeInTheDocument();
  });

  it('uses local status class for horizontal mode and keeps external className', () => {
    const { rerender } = render(
      <ProSteps
        className="custom-steps"
        steps={[{ title: '开始' }, { title: '进行中' }, { title: '完成' }]}
      />,
    );
    const normal = screen.getByTestId('pro-steps--steps');
    const normalClassName = normal.className;

    rerender(
      <ProSteps
        className="custom-steps"
        isHorizontal
        steps={[{ title: '开始' }, { title: '进行中' }, { title: '完成' }]}
      />,
    );
    const horizontal = screen.getByTestId('pro-steps--steps');
    expect(horizontal.className).toContain('custom-steps');
    expect(horizontal.className).not.toContain('ishorizontal');
    expect(horizontal.className).not.toBe(normalClassName);
  });
});

