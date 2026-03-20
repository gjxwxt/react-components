import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { ProConfigProvider } from '../../pro-config-provider';
import { DynamicForm } from '..';

describe('DynamicForm', () => {
  afterEach(cleanup);

  it('renders rows from defaultValue', () => {
    render(
      <DynamicForm
        dataTestid="dynamic-form"
        defaultValue={[
          { name: '任务A', owner: '陈舟' },
          { name: '任务B', owner: '李晴' },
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

  it('supports readonly mode and field-level readonly value rendering', () => {
    const { container } = render(
      <DynamicForm
        readonly
        defaultValue={[{ name: '只读任务A', owner: '陈舟' }]}
        fields={[
          { name: 'name', label: '任务名称', type: 'input' },
          { name: 'owner', label: '负责人', type: 'input' },
        ]}
      />,
    );

    expect(screen.getByText('只读任务A')).toBeInTheDocument();
    expect(screen.getByText('陈舟')).toBeInTheDocument();
    expect(container.querySelectorAll('input').length).toBe(0);
    expect(screen.queryByTestId('dynamic-form-add-row-button--button')).not.toBeInTheDocument();
  });

  it('supports component registry from ProConfigProvider', async () => {
    const onSubmit = vi.fn();
    const RegistryInput: React.FC<{ value?: string; onChange?: (value: string) => void; ['data-testid']?: string }> = ({
      value,
      onChange,
      'data-testid': dataTestId,
    }) => (
      <input
        data-testid={dataTestId}
        value={value ?? ''}
        onChange={(event) => onChange?.(event.target.value)}
      />
    );

    render(
      <ProConfigProvider componentRegistry={{ 'custom-field': RegistryInput }}>
        <DynamicForm
          fields={[{ name: 'customName', label: '注册字段', type: 'custom-field', componentProps: { 'data-testid': 'registry-input' } }]}
          onSubmit={onSubmit}
        />
      </ProConfigProvider>,
    );

    fireEvent.change(screen.getByTestId('registry-input'), { target: { value: '注册值' } });
    fireEvent.click(screen.getByTestId('dynamic-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith([{ customName: '注册值' }], expect.any(Object));
    });
  });

  it('supports row-level dependencies linkage and hidden', async () => {
    render(
      <DynamicForm
        defaultValue={[{ mode: 'simple', template: 'basic' }]}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
            optionsMap: {
              simple: [{ label: '基础模板', value: 'basic' }],
              advanced: [{ label: '流程模板', value: 'flow' }],
            },
          },
          {
            source: 'mode',
            target: 'advancedConfig',
            hidden: {
              simple: true,
              advanced: false,
            },
          },
        ]}
        fields={[
          {
            name: 'mode',
            label: '模式',
            type: 'select',
            options: [
              { label: '简单模式', value: 'simple' },
              { label: '高级模式', value: 'advanced' },
            ],
          },
          { name: 'template', label: '模板', type: 'select' },
          { name: 'advancedConfig', label: '高级配置', type: 'input', placeholder: '仅高级模式显示' },
        ]}
      />,
    );

    expect(screen.queryByPlaceholderText('仅高级模式显示')).not.toBeInTheDocument();
    fireEvent.mouseDown(screen.getAllByRole('combobox')[0]);
    fireEvent.click(screen.getByText('高级模式'));

    await waitFor(() => {
      expect(screen.getByPlaceholderText('仅高级模式显示')).toBeInTheDocument();
    });
  });

  it('supports ref methods and columns/colSpan layout', async () => {
    const ref = React.createRef<import('..').DynamicFormRef>();

    render(
      <DynamicForm
        ref={ref}
        columns={3}
        fields={[
          { name: 'name', label: '任务名称', type: 'input', colSpan: 2 },
          { name: 'owner', label: '负责人', type: 'input' },
        ]}
      />,
    );

    ref.current?.setValues([{ name: '任务X', owner: '王维' }]);
    expect(ref.current?.getValues()[0]?.name).toBe('任务X');
    await expect(ref.current?.validate()).resolves.toEqual(
      expect.arrayContaining([expect.objectContaining({ name: '任务X' })]),
    );

    const nameItem = screen.getByText('任务名称').closest('.ant-form-item');
    expect(nameItem).toHaveStyle({ gridColumn: 'span 2' });
  });
});
