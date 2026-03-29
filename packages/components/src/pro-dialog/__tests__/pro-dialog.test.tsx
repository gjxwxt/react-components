import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProDialog } from '..';

describe('ProDialog', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders dialog content when visible', () => {
    render(
      <ProDialog dialogVisible appendToBody={false} title="Confirm">
        Body Content
      </ProDialog>,
    );

    expect(screen.getByText('Confirm')).toBeInTheDocument();
    expect(screen.getByText('Body Content')).toBeInTheDocument();
  });

  it('does not render a placeholder title when title is omitted', () => {
    render(
      <ProDialog dialogVisible appendToBody={false}>
        Body
      </ProDialog>,
    );

    expect(screen.queryByText('title')).toBeNull();
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('hides footer buttons when showFootButton is false', () => {
    render(
      <ProDialog dialogVisible appendToBody={false} showFootButton={false}>
        Body
      </ProDialog>,
    );

    expect(screen.queryByTestId('pro-dialog--submit-button')).toBeNull();
    expect(screen.queryByTestId('pro-dialog--cancel-button')).toBeNull();
  });

  it('clamps maxHeight and emits submit/cancel callbacks', () => {
    const onSubmit = vi.fn();
    const onCancel = vi.fn();

    render(
      <ProDialog
        dialogVisible
        appendToBody={false}
        maxHeight={800}
        onSubmit={onSubmit}
        onCancel={onCancel}
      >
        Body
      </ProDialog>,
    );

    const body = screen.getByTestId('pro-dialog--body');
    expect(body).toHaveStyle({ maxHeight: '500px' });
    expect(body.className).not.toContain('pro-dialog-body');

    fireEvent.click(screen.getByTestId('pro-dialog--submit-button'));
    fireEvent.click(screen.getByTestId('pro-dialog--cancel-button'));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('generates test ids from dataTestid', () => {
    render(
      <ProDialog dialogVisible appendToBody={false} dataTestid="user-dialog">
        Body
      </ProDialog>,
    );

    expect(screen.getByTestId('user-dialog--dialog')).toBeInTheDocument();
    expect(screen.getByTestId('user-dialog--body')).toBeInTheDocument();
  });

  it('lets cancel button fall back to onClose and supports explicit data-testid', () => {
    const onClose = vi.fn();
    render(
      <ProDialog dialogVisible appendToBody={false} onClose={onClose} data-testid="explicit-dialog">
        Body
      </ProDialog>,
    );

    fireEvent.click(screen.getByTestId('pro-dialog--cancel-button'));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('explicit-dialog')).toBeInTheDocument();
  });

  it('applies default responsive width with max width when width is not provided', () => {
    const { container } = render(
      <ProDialog dialogVisible appendToBody={false} title="Width Guard">
        Body
      </ProDialog>,
    );

    const modal = container.querySelector('.ant-modal');
    expect(modal).not.toBeNull();
    expect(modal).toHaveStyle({ maxWidth: '720px' });
  });

  it('respects string maxHeight values without coercing them to pixels', () => {
    render(
      <ProDialog dialogVisible appendToBody={false} maxHeight="50vh">
        Body
      </ProDialog>,
    );

    expect(screen.getByTestId('pro-dialog--body')).toHaveStyle({ maxHeight: '50vh' });
  });
});

