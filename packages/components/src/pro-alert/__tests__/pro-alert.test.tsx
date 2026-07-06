import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProAlert } from '..';
import { ProConfigProvider } from '../../pro-config-provider';

describe('ProAlert', () => {
  afterEach(cleanup);

  it('renders and emits close callback', () => {
    const onClose = vi.fn();
    render(<ProAlert message="提示" closable onClose={onClose} />);

    expect(screen.getByTestId('pro-alert--root')).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText(/close/i));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(<ProAlert message="提示" dataTestid="legacy-alert" data-testid="explicit-alert" />);
    expect(screen.getByTestId('explicit-alert')).toBeInTheDocument();
  });

  it('adds scoped root class and consumes size token variables', () => {
    render(<ProAlert message="提示" className="custom-alert" />);

    const alert = screen.getByTestId('pro-alert--alert');
    expect(alert).toHaveClass('cvicse-pro-alert');
    expect(alert).toHaveClass('custom-alert');

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('--cvicse-pro-alert-padding-block');
    expect(styleText).toContain('--cvicse-pro-alert-font-size');
  });

  it('applies adaptive-rem alert variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProAlert message="提示" showIcon />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-alert-padding-block: 0.8rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-alert-padding-inline: 1.2rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-alert-font-size: 1.4rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-alert-icon-size: 1.6rem;');
  });
});
