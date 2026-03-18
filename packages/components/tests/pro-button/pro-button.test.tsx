import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ProButton } from '../../src/pro-button';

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
  });

  it('adds dashed class when dashed is true', () => {
    render(<ProButton dashed>Submit</ProButton>);
    expect(screen.getByRole('button', { name: 'Submit' }).className).toContain('is-dashed');
  });

  it('applies dashed border style without relying on global css', () => {
    render(<ProButton dashed>Submit</ProButton>);
    expect(screen.getByRole('button', { name: 'Submit' })).toHaveStyle({ borderStyle: 'dashed' });
  });

  it('generates test id from dataTestid', () => {
    render(<ProButton dataTestid="order-list">Submit</ProButton>);
    expect(screen.getByTestId('order-list--button')).toBeInTheDocument();
  });

  it('emits click through onClick', () => {
    const onClick = vi.fn();
    render(<ProButton onClick={onClick}>Submit</ProButton>);

    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
