import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProButton } from '..';
import { ProConfigProvider } from '../../pro-config-provider';

describe('ProButton', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders button text', () => {
    render(<ProButton>Submit</ProButton>);
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  it('passes antd props through', () => {
    render(
      <ProButton type="primary" disabled>
        Submit
      </ProButton>,
    );

    const button = screen.getByRole('button', { name: 'Submit' });
    expect(button).toBeDisabled();
    expect(button.className).toContain('ant-btn-primary');
    expect(button.className).toContain('cvicse-pro-button');
  });

  it('consumes scoped size token variables', () => {
    render(<ProButton>Submit</ProButton>);

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('--cvicse-pro-button-height-md');
    expect(styleText).toContain('--cvicse-pro-button-padding-inline-md');
    expect(styleText).toContain('--cvicse-pro-button-icon-gap');
  });

  it('uses local style class when dashed is true', () => {
    const { rerender } = render(<ProButton>Submit</ProButton>);
    const normalButton = screen.getByRole('button', { name: 'Submit' });
    const normalClassName = normalButton.className;

    rerender(<ProButton dashed>Submit</ProButton>);

    const dashedButton = screen.getByRole('button', { name: 'Submit' });
    expect(dashedButton.className).not.toContain('is-dashed');
    expect(dashedButton.className).not.toBe(normalClassName);
  });

  it('does not inject dashed border as inline style', () => {
    render(
      <ProButton dashed style={{ color: 'rgb(255, 0, 0)' }}>
        Submit
      </ProButton>,
    );

    const button = screen.getByRole('button', { name: 'Submit' });
    const inlineStyle = button.getAttribute('style') ?? '';

    expect(button).toHaveStyle({ color: 'rgb(255, 0, 0)' });
    expect(inlineStyle).not.toContain('border-style');
  });

  it('generates test id from dataTestid', () => {
    render(<ProButton dataTestid="order-list">Submit</ProButton>);
    expect(screen.getByTestId('order-list--button')).toBeInTheDocument();
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(
      <ProButton dataTestid="legacy-id" data-testid="explicit-id">
        Submit
      </ProButton>,
    );
    expect(screen.getByTestId('explicit-id')).toBeInTheDocument();
  });

  it('emits click through onClick', () => {
    const onClick = vi.fn();
    render(<ProButton onClick={onClick}>Submit</ProButton>);

    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('applies adaptive-rem button variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProButton icon={<span aria-hidden="true">+</span>}>Submit</ProButton>
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-action-height-md: 3.2rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-action-padding-inline-md: 1.5rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-button-height-md: var(--cvicse-action-height-md);');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-button-padding-inline-md: var(--cvicse-action-padding-inline-md);',
    );
    expect(themeStyle?.textContent).toContain('--cvicse-pro-button-icon-gap: var(--cvicse-action-icon-gap);');
  });
});
