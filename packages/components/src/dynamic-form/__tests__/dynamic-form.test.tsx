import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { DynamicForm } from '..';

describe('DynamicForm', () => {
  afterEach(cleanup);

  it('renders rows from defaultValue', () => {
    render(
      <DynamicForm
        dataTestid="dynamic-form"
        defaultValue={[
          { name: '任务A', owner: '陈舟' },
          { name: '任务B', owner: '李欣' },
        ]}
        fields={[
          { name: 'name', label: '任务名称', type: 'input' },
          { name: 'owner', label: '负责人', type: 'input' },
        ]}
      />,
    );

    expect(screen.getByDisplayValue('任务A')).toBeInTheDocument();
    expect(screen.getByDisplayValue('任务B')).toBeInTheDocument();
    expect(screen.getByTestId('dynamic-form--row-0')).toBeInTheDocument();
    expect(screen.getByTestId('dynamic-form--row-1')).toBeInTheDocument();
  });

  it('supports add and remove row', async () => {
    const onChange = vi.fn();

    render(
      <DynamicForm
        dataTestid="dynamic-form"
        defaultValue={[{ name: '任务A' }]}
        fields={[{ name: 'name', label: '任务名称', type: 'input' }]}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByTestId('dynamic-form-add-row-button--button'));
    expect(screen.getByTestId('dynamic-form--row-1')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('dynamic-form-remove-row-0-button--button'));

    await waitFor(() => {
      expect(screen.queryByDisplayValue('任务A')).not.toBeInTheDocument();
      expect(onChange).toHaveBeenCalled();
    });
  });

  it('supports controlled mode', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <DynamicForm
        value={[{ name: '受控任务A' }]}
        fields={[{ name: 'name', label: '任务名称', type: 'input' }]}
        onChange={onChange}
      />,
    );

    expect(screen.getByDisplayValue('受控任务A')).toBeInTheDocument();

    rerender(
      <DynamicForm
        value={[{ name: '受控任务B' }]}
        fields={[{ name: 'name', label: '任务名称', type: 'input' }]}
        onChange={onChange}
      />,
    );

    expect(screen.getByDisplayValue('受控任务B')).toBeInTheDocument();
  });

  it('supports submit with validation', async () => {
    const onSubmit = vi.fn();

    render(
      <DynamicForm
        fields={[
          {
            name: 'name',
            label: '任务名称',
            type: 'input',
            formItemProps: { rules: [{ required: true, message: '请输入任务名称' }] },
          },
        ]}
        onSubmit={onSubmit}
      />,
    );

    fireEvent.click(screen.getByTestId('dynamic-form-submit-button--button'));
    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
      expect(screen.getByText('请输入任务名称')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByRole('textbox'), { target: { value: '流程改造任务' } });
    fireEvent.click(screen.getByTestId('dynamic-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith([{ name: '流程改造任务' }], expect.any(Object));
    });
  });
});
