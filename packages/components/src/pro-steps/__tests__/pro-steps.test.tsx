import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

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
        items={[{ title: '开始' }, { title: '进行中' }, { title: '完成' }]}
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
        items={[{ title: '开始' }, { title: '进行中' }, { title: '完成' }]}
      />,
    );
    const normal = screen.getByTestId('pro-steps');
    const normalClassName = normal.className;

    rerender(
      <ProSteps
        className="custom-steps"
        isHorizontal
        items={[{ title: '开始' }, { title: '进行中' }, { title: '完成' }]}
      />,
    );
    const horizontal = screen.getByTestId('pro-steps');
    expect(horizontal.className).toContain('custom-steps');
    expect(horizontal.className).not.toContain('ishorizontal');
    expect(horizontal.className).not.toBe(normalClassName);
  });

  it('supports vertical direction and explicit data-testid', () => {
    render(
      <ProSteps
        data-testid="asset-steps"
        direction="vertical"
        items={[{ title: '开始' }, { title: '进行中' }]}
      />,
    );

    const steps = screen.getByTestId('asset-steps');
    expect(steps.className).toContain('ant-steps-vertical');
  });

  it('warns when deprecated steps is used and when direction is overridden by isHorizontal', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    render(
      <ProSteps
        steps={[{ title: '开始' }, { title: '进行中' }]}
        items={[{ title: '开始' }, { title: '进行中' }]}
        isHorizontal
        direction="vertical"
      />,
    );

    expect(warnSpy).toHaveBeenCalledTimes(3);
    expect(warnSpy.mock.calls[0][0]).toContain('`steps`');
    expect(warnSpy.mock.calls[1][0]).toContain('`steps`');
    expect(warnSpy.mock.calls[2][0]).toContain('`direction`');

    warnSpy.mockRestore();
  });
});

