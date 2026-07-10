import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { ProConfigProvider } from '../../pro-config-provider/index.js';
import { DynamicForm } from '..';

describe('DynamicForm', () => {
  afterEach(cleanup);

  const getRowCount = (container: HTMLElement) =>
    container.querySelectorAll('[data-testid^="dynamic-form--row-"]').length;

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

  it('clamps rows to minRows and maxRows across initial value and ref setValues', async () => {
    const ref = React.createRef<import('..').DynamicFormRef>();
    const { container } = render(
      <DynamicForm
        ref={ref}
        dataTestid="dynamic-form"
        defaultValue={[{ name: '任务A' }]}
        minRows={2}
        maxRows={2}
        fields={[{ name: 'name', label: '任务名称', type: 'input' }]}
      />,
    );

    expect(getRowCount(container)).toBe(2);

    ref.current?.setValues([{ name: '只剩一行' }]);
    await waitFor(() => {
      expect(getRowCount(container)).toBe(2);
      expect(screen.getByDisplayValue('只剩一行')).toBeInTheDocument();
    });

    ref.current?.setValues([{ name: '任务B' }, { name: '任务C' }, { name: '任务D' }]);

    await waitFor(() => {
      expect(getRowCount(container)).toBe(2);
      expect(screen.getByDisplayValue('任务B')).toBeInTheDocument();
      expect(screen.getByDisplayValue('任务C')).toBeInTheDocument();
      expect(screen.queryByDisplayValue('任务D')).not.toBeInTheDocument();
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
    });
    expect(
      await screen.findByText(
        '请输入任务名称',
        { selector: '.ant-form-item-explain-error' },
        { timeout: 3000 },
      ),
    ).toBeInTheDocument();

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

  it('supports additional built-in field types for row editing', () => {
    const { container } = render(
      <DynamicForm
        defaultValue={[{ owner: 'chenzhou', tags: ['ops'], agreement: true }]}
        fields={[
          {
            name: 'owner',
            label: '负责人',
            type: 'autoComplete',
            options: [{ label: '陈舟', value: 'chenzhou' }],
            placeholder: '请选择负责人',
          },
          {
            name: 'tags',
            label: '标签',
            type: 'multiSelect',
            options: [{ label: '运维', value: 'ops' }],
          },
          {
            name: 'agreement',
            label: '同意协议',
            type: 'checkbox',
            placeholder: '同意协议',
          },
        ]}
      />,
    );

    expect(screen.getByDisplayValue('chenzhou')).toBeInTheDocument();
    expect(container.querySelector('.ant-select-multiple')).toBeInTheDocument();
    expect(screen.getAllByText('同意协议').length).toBeGreaterThan(0);
  });

  it('disables add and remove actions at min/max boundaries', () => {
    render(
      <DynamicForm
        defaultValue={[{ name: '任务A' }, { name: '任务B' }]}
        maxRows={2}
        fields={[{ name: 'name', label: '任务名称', type: 'input' }]}
      />,
    );

    expect(screen.getByTestId('dynamic-form-add-row-button--button')).toBeDisabled();
  });

  it('disables remove action when minRows keeps a single row', () => {
    render(
      <DynamicForm
        defaultValue={[{ name: '任务A' }]}
        minRows={1}
        fields={[{ name: 'name', label: '任务名称', type: 'input' }]}
      />,
    );

    expect(screen.getByTestId('dynamic-form-remove-row-0-button--button')).toBeDisabled();
  });

  it('supports component registry from ProConfigProvider', async () => {
    const onSubmit = vi.fn();
    const RegistryInput: React.FC<{
      value?: string;
      onChange?: (value: string) => void;
      ['data-testid']?: string;
    }> = ({ value, onChange, 'data-testid': dataTestId }) => (
      <input
        data-testid={dataTestId}
        value={value ?? ''}
        onChange={(event) => onChange?.(event.target.value)}
      />
    );

    render(
      <ProConfigProvider componentRegistry={{ 'custom-field': RegistryInput }}>
        <DynamicForm
          fields={[
            {
              name: 'customName',
              label: '注册字段',
              type: 'custom-field',
              componentProps: { 'data-testid': 'registry-input' },
            },
          ]}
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
          {
            name: 'advancedConfig',
            label: '高级配置',
            type: 'input',
            placeholder: '仅高级模式显示',
          },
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

  it('does not clear dependency target by default when only optionsMap is configured', async () => {
    const onSubmit = vi.fn();

    render(
      <DynamicForm
        defaultValue={[{ mode: 'advanced', template: 'flow' }]}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
            optionsMap: {
              simple: [{ label: '基础模板', value: 'basic' }],
              advanced: [{ label: '流程模板', value: 'flow' }],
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
        ]}
        onSubmit={onSubmit}
      />,
    );

    fireEvent.mouseDown(screen.getAllByRole('combobox')[0]);
    fireEvent.click(screen.getByText('简单模式'));
    fireEvent.click(screen.getByTestId('dynamic-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        [{ mode: 'simple', template: 'flow' }],
        expect.any(Object),
      );
    });
  });

  it('keeps remaining row dependency values when removing an earlier row', async () => {
    const onSubmit = vi.fn();

    render(
      <DynamicForm
        defaultValue={[
          { mode: 'simple', template: 'basic' },
          { mode: 'advanced', template: 'flow' },
        ]}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
            optionsMap: {
              simple: [{ label: '基础模板', value: 'basic' }],
              advanced: [{ label: '流程模板', value: 'flow' }],
            },
            resetOnSourceChange: true,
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
        ]}
        onSubmit={onSubmit}
      />,
    );

    fireEvent.click(screen.getByTestId('dynamic-form-remove-row-0-button--button'));
    fireEvent.click(screen.getByTestId('dynamic-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        [{ mode: 'advanced', template: 'flow' }],
        expect.any(Object),
      );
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

  it('supports custom listName with nested field paths and formItemProps passthrough', async () => {
    const ref = React.createRef<import('..').DynamicFormRef>();
    const onSubmit = vi.fn();

    render(
      <DynamicForm
        ref={ref}
        listName={['service', 'hosts']}
        defaultValue={[{ endpoint: { host: 'api.internal' }, tls: { enabled: true } }]}
        fields={[
          {
            name: ['endpoint', 'host'],
            label: '主机',
            type: 'input',
            placeholder: '请输入主机',
            formItemProps: { extra: '主机说明' },
          },
          {
            name: ['tls', 'enabled'],
            label: '启用 TLS',
            type: 'switch',
          },
        ]}
        onSubmit={onSubmit}
      />,
    );

    expect(screen.getByDisplayValue('api.internal')).toBeInTheDocument();
    expect(screen.getByText('主机说明')).toBeInTheDocument();
    expect(ref.current?.getValues()).toEqual([
      { endpoint: { host: 'api.internal' }, tls: { enabled: true } },
    ]);

    fireEvent.click(screen.getByTestId('dynamic-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        [{ endpoint: { host: 'api.internal' }, tls: { enabled: true } }],
        expect.any(Object),
      );
    });
  });

  it('renders complex row layouts with field registry and submit flow', async () => {
    const onSubmit = vi.fn();

    render(
      <DynamicForm
        columns={3}
        defaultValue={[
          { name: '流程审批任务', owner: '陈舟', priority: 'P1' },
          { name: '数据清理任务', owner: '李欣', priority: 'P2' },
        ]}
        fields={[
          { name: 'name', label: '任务名称', type: 'input', colSpan: 2, placeholder: '任务名称' },
          { name: 'owner', label: '负责人', type: 'input', placeholder: '负责人' },
          {
            name: 'priority',
            label: '优先级',
            type: 'select',
            options: [
              { label: 'P0', value: 'P0' },
              { label: 'P1', value: 'P1' },
              { label: 'P2', value: 'P2' },
            ],
          },
        ]}
        onSubmit={onSubmit}
      />,
    );

    expect(screen.getByDisplayValue('流程审批任务')).toBeInTheDocument();
    expect(screen.getByDisplayValue('数据清理任务')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('dynamic-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        [
          { name: '流程审批任务', owner: '陈舟', priority: 'P1' },
          { name: '数据清理任务', owner: '李欣', priority: 'P2' },
        ],
        expect.any(Object),
      );
    });
  });

  it('consumes scoped size token variables for layout and field controls', () => {
    render(
      <DynamicForm
        readonly
        defaultValue={[{ name: '只读任务A' }]}
        fields={[{ name: 'name', label: '任务名称', type: 'input' }]}
      />,
    );

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((styleElement) => styleElement.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('var(--cvicse-dynamic-form-gap');
    expect(styleText).toContain('var(--cvicse-dynamic-form-row-padding-inline');
    expect(styleText).toContain('var(--cvicse-dynamic-form-readonly-min-height');
    expect(styleText).toContain('var(--cvicse-control-height-md');
  });

  it('applies adaptive-rem dynamic-form variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <DynamicForm
          defaultValue={[{ name: '流程审批任务', owner: '陈舟' }]}
          fields={[
            { name: 'name', label: '任务名称', type: 'input' },
            { name: 'owner', label: '负责人', type: 'input' },
          ]}
        />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-dynamic-form-row-padding-inline: var(--cvicse-surface-padding-md);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-dynamic-form-readonly-min-height: var(--cvicse-field-readonly-min-height);',
    );
  });
});
