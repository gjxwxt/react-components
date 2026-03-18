import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ProSelect } from '..';

describe('ProSelect', () => {
  afterEach(cleanup);

  it('renders placeholder and options', () => {
    render(
      <ProSelect
        placeholder="请选择状态"
        options={[
          { label: '运行中', value: 'running' },
          { label: '已完成', value: 'done' },
        ]}
      />,
    );

    expect(screen.getByText('请选择状态')).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole('combobox'));
    expect(screen.getByText('运行中')).toBeInTheDocument();
    expect(screen.getByText('已完成')).toBeInTheDocument();
  });

  it('calls onChange when selecting option', () => {
    const onChange = vi.fn();
    render(
      <ProSelect
        onChange={onChange}
        options={[
          { label: '运行中', value: 'running' },
          { label: '已完成', value: 'done' },
        ]}
      />,
    );

    fireEvent.mouseDown(screen.getByRole('combobox'));
    fireEvent.click(screen.getByText('已完成'));
    expect(onChange).toHaveBeenCalled();
  });

  it('passes data-testid correctly', () => {
    render(<ProSelect dataTestid="my-custom-select" />);
    // Select renders a wrapper that receives the data-testid
    expect(screen.getByTestId('my-custom-select--select')).toBeInTheDocument();
  });

  it('keeps external className without hardcoded global class', () => {
    render(<ProSelect className="custom-pro-select" />);

    const root = screen.getByRole('combobox').closest('.ant-select');
    expect(root).not.toBeNull();
    expect(root?.className).toContain('custom-pro-select');
    expect(root?.className).not.toContain('cvicse-pro-select');
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(<ProSelect dataTestid="legacy-id" data-testid="explicit-id" />);
    expect(screen.getByTestId('explicit-id')).toBeInTheDocument();
  });
});

