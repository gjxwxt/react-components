import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProDialog } from '..';
import { ProConfigProvider } from '../../pro-config-provider';

describe('ProDialog', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders dialog content when visible', () => {
    render(
      <ProDialog open appendToBody={false} title="Confirm">
        Body Content
      </ProDialog>,
    );

    expect(screen.getByText('Confirm')).toBeInTheDocument();
    expect(screen.getByText('Body Content')).toBeInTheDocument();
  });

  it('does not render a placeholder title when title is omitted', () => {
    render(
      <ProDialog open appendToBody={false}>
        Body
      </ProDialog>,
    );

    expect(screen.queryByText('title')).toBeNull();
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('hides footer buttons when showFootButton is false', () => {
    render(
      <ProDialog open appendToBody={false} showFootButton={false}>
        Body
      </ProDialog>,
    );

    expect(screen.queryByTestId('pro-dialog--submit-button')).toBeNull();
    expect(screen.queryByTestId('pro-dialog--cancel-button')).toBeNull();
  });

  it('renders cancel button before submit button in footer', () => {
    render(
      <ProDialog open appendToBody={false}>
        Body
      </ProDialog>,
    );

    const cancelButton = screen.getByTestId('pro-dialog--cancel-button');
    const submitButton = screen.getByTestId('pro-dialog--submit-button');
    const footerButtons = screen
      .getByTestId('pro-dialog--dialog')
      .querySelectorAll('.ant-modal-footer .ant-btn');

    expect(footerButtons[0]).toBe(cancelButton);
    expect(footerButtons[1]).toBe(submitButton);
  });
  it('clamps maxHeight and emits submit/cancel callbacks', () => {
    const onSubmit = vi.fn();
    const onCancel = vi.fn();

    render(
      <ProDialog open appendToBody={false} maxHeight={800} onSubmit={onSubmit} onCancel={onCancel}>
        Body
      </ProDialog>,
    );

    const body = screen.getByTestId('pro-dialog--body');
    expect(body).toHaveStyle({ maxHeight: '600px' });

    fireEvent.click(screen.getByTestId('pro-dialog--submit-button'));
    fireEvent.click(screen.getByTestId('pro-dialog--cancel-button'));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('uses the default maxHeight when maxHeight is omitted', () => {
    render(
      <ProDialog open appendToBody={false}>
        Body
      </ProDialog>,
    );

    expect(screen.getByTestId('pro-dialog--body').getAttribute('style')).toContain(
      'max-height: var(--cvicse-pro-dialog-body-max-height, 420px);',
    );
  });

  it('generates test ids from dataTestid', () => {
    render(
      <ProDialog open appendToBody={false} dataTestid="user-dialog">
        Body
      </ProDialog>,
    );

    expect(screen.getByTestId('user-dialog--dialog')).toBeInTheDocument();
    expect(screen.getByTestId('user-dialog--body')).toBeInTheDocument();
  });

  it('lets cancel button fall back to onClose and supports explicit data-testid', () => {
    const onClose = vi.fn();
    render(
      <ProDialog open appendToBody={false} onClose={onClose} data-testid="explicit-dialog">
        Body
      </ProDialog>,
    );

    fireEvent.click(screen.getByTestId('pro-dialog--cancel-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('explicit-dialog')).toBeInTheDocument();
  });

  it('applies tokenized default responsive width with max width when width is not provided', () => {
    const { container } = render(
      <ProDialog open appendToBody={false} title="Width Guard">
        Body
      </ProDialog>,
    );

    const modal = container.querySelector('.ant-modal');
    expect(modal).not.toBeNull();
    expect(modal).toHaveClass('cvicse-pro-dialog');
    expect(modal?.getAttribute('style')).toContain(
      'width: var(--cvicse-pro-dialog-width, calc(100vw - 32px));',
    );
    expect(modal?.getAttribute('style')).toContain(
      'max-width: var(--cvicse-pro-dialog-max-width, 720px);',
    );
  });

  it('keeps custom modal classes and consumes scoped size tokens', () => {
    const { container } = render(
      <ProDialog
        open
        appendToBody={false}
        title="Class Guard"
        className="custom-dialog"
        rootClassName="custom-root"
      >
        Body
      </ProDialog>,
    );

    const root = container.querySelector('.cvicse-pro-dialog-root');
    const modal = container.querySelector('.ant-modal');
    expect(root).toHaveClass('custom-root');
    expect(modal).toHaveClass('custom-dialog');

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('--cvicse-pro-dialog-top');
    expect(styleText).toContain('--cvicse-pro-dialog-close-button-size');
    expect(styleText).toContain('--cvicse-pro-dialog-close-icon-size');
  });

  it('respects string maxHeight values without coercing them to pixels', () => {
    render(
      <ProDialog open appendToBody={false} maxHeight="50vh">
        Body
      </ProDialog>,
    );

    expect(screen.getByTestId('pro-dialog--body')).toHaveStyle({ maxHeight: '50vh' });
  });

  it('shows loading while async submit is pending and clears it after resolve', async () => {
    let resolveSubmit!: () => void;
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve;
        }),
    );

    render(
      <ProDialog open appendToBody={false} onSubmit={onSubmit}>
        Body
      </ProDialog>,
    );

    const submitButton = screen.getByTestId('pro-dialog--submit-button');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
      expect(submitButton).toHaveClass('ant-btn-loading');
    });

    resolveSubmit();

    await waitFor(() => {
      expect(submitButton).not.toHaveClass('ant-btn-loading');
    });
  });

  it('supports custom close icon and custom button text', () => {
    render(
      <ProDialog
        open
        appendToBody={false}
        okText="确认提交"
        cancelText="稍后再说"
        closeIcon={<span>close-me</span>}
      >
        Body
      </ProDialog>,
    );

    expect(screen.getByText('确认提交')).toBeInTheDocument();
    expect(screen.getByText('稍后再说')).toBeInTheDocument();
    expect(screen.getByText('close-me')).toBeInTheDocument();
  });

  it('applies adaptive-rem dialog variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProDialog open appendToBody={false} showFootButton={false} title="Preset Dialog">
          Body
        </ProDialog>
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-dialog-padding-bottom: var(--cvicse-surface-padding-lg);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-dialog-content-padding-inline: var(--cvicse-surface-padding-lg);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-dialog-border-radius: var(--cvicse-control-border-radius-lg);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-dialog-close-offset: var(--cvicse-surface-padding-sm);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-dialog-close-border-radius: var(--cvicse-control-border-radius-sm);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-dialog-footer-margin-top: var(--cvicse-surface-padding-sm);',
    );
  });

  it('ignores legacy dialogVisible prop when injected at runtime', () => {
    render(
      <ProDialog appendToBody={false} {...({ dialogVisible: true } as Record<string, unknown>)} />,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
