import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Form, Input } from 'antd';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { ProConfigProvider } from '../../pro-config-provider/index.js';
import { ProForm, type ProFormRef } from '..';

describe('ProForm', () => {
  afterEach(cleanup);

  const CustomInput: React.FC<{
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    ['data-testid']?: string;
  }> = ({ value, onChange, placeholder, 'data-testid': dataTestId }) => {
    return (
      <input
        data-testid={dataTestId}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(event) => onChange?.(event.target.value)}
      />
    );
  };

  it('renders configured fields and supports tooltip label', () => {
    render(
      <ProForm
        fields={[
          {
            key: 'name',
            label: '任务名称',
            type: 'input',
            placeholder: '请输入任务名称',
            tooltip: '用于展示任务主标题',
          },
          {
            key: 'status',
            label: '状态',
            type: 'select',
            options: [{ label: '待执行', value: 'ready' }],
          },
        ]}
      />,
    );

    expect(screen.getByText('任务名称')).toBeInTheDocument();
    expect(screen.getByText('状态')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('请输入任务名称')).toBeInTheDocument();
  });

  it('uses horizontal layout by default', () => {
    const { container } = render(
      <ProForm fields={[{ key: 'name', label: '任务名称', type: 'input' }]} />,
    );

    expect(container.querySelector('form.ant-form-horizontal')).toBeInTheDocument();
  });

  it('maps labelPosition top to vertical layout', () => {
    const { container } = render(
      <ProForm labelPosition="top" fields={[{ key: 'name', label: '任务名称', type: 'input' }]} />,
    );

    expect(container.querySelector('form.ant-form-vertical')).toBeInTheDocument();
  });

  it('allows layout prop to override labelPosition mapping', () => {
    const { container } = render(
      <ProForm
        labelPosition="top"
        layout="horizontal"
        fields={[{ key: 'name', label: '任务名称', type: 'input' }]}
      />,
    );

    expect(container.querySelector('form.ant-form-horizontal')).toBeInTheDocument();
  });

  it('supports unified label width in horizontal layout', () => {
    const { container } = render(
      <ProForm
        labelWidth={180}
        showFootButton={false}
        fields={[
          { key: 'name', label: '姓名', type: 'input' },
          { key: 'idNo', label: '证件号码（身份证/护照）', type: 'input' },
        ]}
      />,
    );

    expect(screen.getByTestId('pro-form--container')).toHaveStyle({
      '--cvicse-pro-form-label-width': '180px',
      '--cvicse-pro-form-footer-offset': '180px',
    });
    expect(container.querySelectorAll('.cvicse-pro-form-item-fixed-label')).toHaveLength(2);
  });

  it('passes through string labelWidth values and mirrors footer offset token', () => {
    render(<ProForm labelWidth="14rem" fields={[{ key: 'name', label: '姓名', type: 'input' }]} />);

    expect(screen.getByTestId('pro-form--container')).toHaveStyle({
      '--cvicse-pro-form-label-width': '14rem',
      '--cvicse-pro-form-footer-offset': '14rem',
    });
    expect(screen.getByTestId('pro-form--footer')).toHaveClass('cvicse-pro-form-footer-offset');
  });

  it('supports unified label width for ProForm.Item children in horizontal layout', () => {
    const { container } = render(
      <ProForm labelWidth={180} showFootButton={false} fields={[]}>
        <ProForm.Item name="name" label="姓名">
          <Input />
        </ProForm.Item>
        <ProForm.Item name="idNo" label="证件号码（身份证/护照）">
          <Input />
        </ProForm.Item>
      </ProForm>,
    );

    expect(screen.getByTestId('pro-form--container')).toHaveStyle({
      '--cvicse-pro-form-label-width': '180px',
      '--cvicse-pro-form-footer-offset': '180px',
    });
    expect(container.querySelectorAll('.cvicse-pro-form-item-fixed-label')).toHaveLength(2);
  });

  it('does not force fixed label width for ProForm.Item children with explicit labelCol', () => {
    const { container } = render(
      <ProForm labelWidth={180} showFootButton={false} fields={[]}>
        <ProForm.Item name="name" label="姓名">
          <Input />
        </ProForm.Item>
        <ProForm.Item name="idNo" label="证件号码（身份证/护照）" labelCol={{ flex: '120px' }}>
          <Input />
        </ProForm.Item>
      </ProForm>,
    );

    expect(container.querySelectorAll('.cvicse-pro-form-item-fixed-label')).toHaveLength(1);
  });

  it('does not force fixed label width in non-horizontal layout', () => {
    const { container } = render(
      <ProForm
        layout="vertical"
        labelWidth={180}
        showFootButton={false}
        fields={[{ key: 'name', label: '任务名称', type: 'input' }]}
      />,
    );

    expect(
      Boolean(
        screen
          .getByTestId('pro-form--container')
          .getAttribute('style')
          ?.includes('--cvicse-pro-form-label-width'),
      ),
    ).toBe(false);
    expect(container.querySelector('.cvicse-pro-form-item-fixed-label')).not.toBeInTheDocument();
  });

  it('does not apply labelWidth and footer offset in inline layout', () => {
    const { container } = render(
      <ProForm
        layout="inline"
        labelWidth={180}
        fields={[{ key: 'keyword', label: '关键词', type: 'input' }]}
      />,
    );

    expect(
      Boolean(
        screen
          .getByTestId('pro-form--container')
          .getAttribute('style')
          ?.includes('--cvicse-pro-form-label-width'),
      ),
    ).toBe(false);
    expect(container.querySelector('.cvicse-pro-form-item-fixed-label')).not.toBeInTheDocument();
    expect(screen.getByTestId('pro-form--footer')).not.toHaveClass('cvicse-pro-form-footer-offset');
  });

  it('does not inject optional size variables when dimension props are omitted', () => {
    render(
      <ProForm
        showFootButton={false}
        columns={2}
        fields={[{ key: 'name', label: '姓名', type: 'input' }]}
      />,
    );

    const rootStyle = screen.getByTestId('pro-form--container').style;
    expect(rootStyle.getPropertyValue('--cvicse-pro-form-label-width')).toBe('');
    expect(rootStyle.getPropertyValue('--cvicse-pro-form-footer-offset')).toBe('');
    expect(rootStyle.getPropertyValue('--cvicse-pro-form-row-gap')).toBe('');
  });

  it('applies adaptive-rem ProForm variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProForm
          dataTestid="preset-pro-form"
          showFootButton={false}
          columns={2}
          fields={[{ key: 'name', label: '姓名', type: 'input' }]}
        />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-form-label-width: 14rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-space-sm: 0.8rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-space-lg: 1.6rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-surface-padding-lg: 2.4rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-form-row-gap: var(--cvicse-space-sm);');
    expect(themeStyle?.textContent).toContain('--cvicse-pro-form-column-gap: var(--cvicse-space-lg);');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-form-footer-button-gap: var(--cvicse-space-sm);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-form-item-margin-bottom: var(--cvicse-surface-padding-lg);',
    );
    expect(themeStyle?.textContent).toContain('--cvicse-field-readonly-min-height: 3.2rem;');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-form-readonly-min-height: var(--cvicse-field-readonly-min-height);',
    );
    expect(themeStyle?.textContent).toContain('--cvicse-picker-panel-cell-size: 2.4rem;');
    expect(themeStyle?.textContent).toContain('--cvicse-switch-height: 2.2rem;');

    const rootStyle = screen.getByTestId('preset-pro-form--container').style;
    expect(rootStyle.getPropertyValue('--cvicse-pro-form-label-width')).toBe('');
    expect(rootStyle.getPropertyValue('--cvicse-pro-form-row-gap')).toBe('');
  });

  it('uses CSS variables for component-owned ProForm layout styles', () => {
    render(
      <ProForm
        showFootButton={false}
        columns={2}
        readonly
        initialValues={{ name: '只读姓名' }}
        fields={[{ key: 'name', label: '姓名', type: 'input' }]}
      />,
    );

    const styleText = Array.from(document.querySelectorAll('style'))
      .map((styleElement) => styleElement.textContent ?? '')
      .join('\n');

    expect(styleText).toContain('var(--cvicse-pro-form-row-gap');
    expect(styleText).toContain('var(--cvicse-pro-form-column-gap');
    expect(styleText).toContain('var(--cvicse-pro-form-readonly-min-height');
    expect(styleText).toContain('var(--cvicse-pro-form-error-font-size');
    expect(styleText).toContain('var(--cvicse-pro-form-item-margin-bottom');
    expect(styleText).toContain('var(--cvicse-pro-select-height-md');
    expect(styleText).toContain('var(--cvicse-pro-select-padding-inline');
    expect(styleText).toContain('var(--cvicse-choice-size-md');
    expect(styleText).toContain('var(--cvicse-switch-height');
    expect(styleText).toContain('var(--cvicse-picker-panel-font-size');
  });

  it('exposes ProForm.List as a current-form-context compatible alias', async () => {
    const onSubmit = vi.fn();
    const ProFormCompat = ProForm as typeof ProForm & { List: typeof Form.List };

    render(
      <ProFormCompat onSubmit={onSubmit} fields={[]}>
        <ProFormCompat.List name="hosts" initialValue={['']}>
          {(fields) =>
            fields.map((field) => (
              <div key={field.key}>
                <Form.Item {...field} noStyle>
                  <Input placeholder="Host" />
                </Form.Item>
              </div>
            ))
          }
        </ProFormCompat.List>
      </ProFormCompat>,
    );

    fireEvent.change(screen.getByPlaceholderText('Host'), {
      target: { value: 'api.example.com' },
    });
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          hosts: ['api.example.com'],
        }),
        expect.any(Object),
      );
    });
  });

  it('exposes ProForm.Item as a current-form-context compatible alias', async () => {
    const onSubmit = vi.fn();
    const ProFormCompat = ProForm as typeof ProForm & {
      Item: React.FC<Record<string, unknown>>;
    };

    render(
      <ProFormCompat onSubmit={onSubmit} fields={[]}>
        <ProFormCompat.Item name="name" label="名称" rules={[{ required: true }]}>
          <Input placeholder="Name" />
        </ProFormCompat.Item>
      </ProFormCompat>,
    );

    fireEvent.change(screen.getByPlaceholderText('Name'), {
      target: { value: 'hello' },
    });
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'hello',
        }),
        expect.any(Object),
      );
    });
  });

  it('preserves Form.Item.useStatus on ProForm.Item alias', () => {
    expect((ProForm.Item as typeof Form.Item).useStatus).toBe(Form.Item.useStatus);
  });

  it('exposes ProForm.useForm as an antd-compatible alias', async () => {
    const onSubmit = vi.fn();
    const ProFormCompat = ProForm as typeof ProForm & { useForm: typeof Form.useForm };
    let externalForm: ReturnType<typeof Form.useForm>[0] | undefined;

    const TestComponent = () => {
      const [form] = ProFormCompat.useForm();
      externalForm = form;

      return (
        <ProFormCompat
          form={form}
          onSubmit={onSubmit}
          fields={[
            {
              name: 'name',
              label: '任务名称',
              type: 'input',
              placeholder: '请输入任务名称',
            },
          ]}
        />
      );
    };

    render(<TestComponent />);

    externalForm?.setFieldValue('name', '来自 ProForm.useForm');
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ name: '来自 ProForm.useForm' }),
        externalForm,
      );
    });
  });

  it('supports dependency hidden and options linkage', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        initialValues={{ mode: 'simple', template: 'basic' }}
        onSubmit={onSubmit}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
            optionsMap: {
              simple: [
                { label: '基础模板', value: 'basic' },
                { label: '审批模板', value: 'approval' },
              ],
              advanced: [
                { label: '流程编排模板', value: 'flow' },
                { label: '风控模板', value: 'risk' },
              ],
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
          { name: 'template', label: '模板', type: 'select', placeholder: '请选择模板' },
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

    fireEvent.mouseDown(screen.getAllByRole('combobox')[1]);
    fireEvent.click(screen.getByText('流程编排模板'));
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          mode: 'advanced',
          template: 'flow',
        }),
        expect.any(Object),
      );
    });

    fireEvent.mouseDown(screen.getAllByRole('combobox')[0]);
    fireEvent.click(screen.getByText('简单模式'));
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      const latestCall = onSubmit.mock.calls.at(-1)?.[0] as Record<string, unknown>;
      expect(latestCall.mode).toBe('simple');
      expect(latestCall.template).toBe('flow');
    });
  });

  it('clears dependency target only when resetOnSourceChange is enabled', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        initialValues={{ mode: 'advanced', template: 'flow' }}
        onSubmit={onSubmit}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
            resetOnSourceChange: true,
            optionsMap: {
              simple: [
                { label: '基础模板', value: 'basic' },
                { label: '审批模板', value: 'approval' },
              ],
              advanced: [
                { label: '流程编排模板', value: 'flow' },
                { label: '风控模板', value: 'risk' },
              ],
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
          { name: 'template', label: '模板', type: 'select', placeholder: '请选择模板' },
        ]}
      />,
    );

    fireEvent.mouseDown(screen.getAllByRole('combobox')[0]);
    fireEvent.click(screen.getByText('简单模式'));
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          mode: 'simple',
          template: undefined,
        }),
        expect.any(Object),
      );
    });
  });

  it('clears dependency target on the first source change when source starts undefined', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        initialValues={{ template: 'flow' }}
        onSubmit={onSubmit}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
            resetOnSourceChange: true,
            optionsMap: {
              simple: [
                { label: '基础模板', value: 'basic' },
                { label: '审批模板', value: 'approval' },
              ],
              advanced: [
                { label: '流程编排模板', value: 'flow' },
                { label: '风控模板', value: 'risk' },
              ],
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
          { name: 'template', label: '模板', type: 'select', placeholder: '请选择模板' },
        ]}
      />,
    );

    fireEvent.mouseDown(screen.getAllByRole('combobox')[0]);
    fireEvent.click(screen.getByText('简单模式'));
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          mode: 'simple',
          template: undefined,
        }),
        expect.any(Object),
      );
    });
  });

  it('supports ref methods for values and validation', async () => {
    const ref = React.createRef<ProFormRef>();

    render(
      <ProForm
        ref={ref}
        fields={[
          {
            name: 'name',
            label: '任务名称',
            type: 'input',
            placeholder: '请输入任务名称',
            formItemProps: { rules: [{ required: true, message: '任务名称必填' }] },
          },
        ]}
      />,
    );

    ref.current?.setValues({ name: '流程重构' });
    expect(ref.current?.getValues().name).toBe('流程重构');

    await expect(ref.current?.validate()).resolves.toEqual(
      expect.objectContaining({ name: '流程重构' }),
    );

    ref.current?.resetFields();
    await waitFor(() => {
      expect(ref.current?.getValues().name).toBeUndefined();
    });
  });

  it('supports using an externally provided antd form instance', async () => {
    const onSubmit = vi.fn();
    let externalForm: ReturnType<typeof Form.useForm>[0] | undefined;

    const TestComponent = () => {
      const [form] = Form.useForm();
      externalForm = form;

      return (
        <ProForm
          form={form}
          onSubmit={onSubmit}
          fields={[
            {
              name: 'name',
              label: '任务名称',
              type: 'input',
              placeholder: '请输入任务名称',
            },
          ]}
        />
      );
    };

    render(<TestComponent />);

    externalForm?.setFieldValue('name', '外部表单实例');
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ name: '外部表单实例' }),
        externalForm,
      );
    });
  });

  it('applies resetOnSourceChange when source is updated through ref.setValues', async () => {
    const ref = React.createRef<ProFormRef>();

    render(
      <ProForm
        ref={ref}
        initialValues={{ mode: 'advanced', template: 'flow' }}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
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
      />,
    );

    ref.current?.setValues({ mode: 'simple' });

    await waitFor(() => {
      expect(ref.current?.getValues()).toEqual(
        expect.objectContaining({
          mode: 'simple',
          template: undefined,
        }),
      );
    });
  });

  it('keeps explicit target values when ref.setValues updates source and target together', async () => {
    const ref = React.createRef<ProFormRef>();

    render(
      <ProForm
        ref={ref}
        initialValues={{ mode: 'advanced', template: 'flow' }}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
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
      />,
    );

    ref.current?.setValues({ mode: 'simple', template: 'basic' });

    await waitFor(() => {
      expect(ref.current?.getValues()).toEqual(
        expect.objectContaining({
          mode: 'simple',
          template: 'basic',
        }),
      );
    });
  });

  it('clears dependency source cache when ref.resetFields is called', async () => {
    const ref = React.createRef<ProFormRef>();

    render(
      <ProForm
        ref={ref}
        initialValues={{ template: 'flow' }}
        dependencies={[
          {
            source: 'mode',
            target: 'template',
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
      />,
    );

    ref.current?.setValues({ mode: 'simple' });

    await waitFor(() => {
      expect(ref.current?.getValues()).toEqual(
        expect.objectContaining({
          mode: 'simple',
          template: undefined,
        }),
      );
    });

    ref.current?.resetFields();
    ref.current?.setValues({ template: 'flow' });
    ref.current?.setValues({ mode: 'simple' });

    await waitFor(() => {
      expect(ref.current?.getValues()).toEqual(
        expect.objectContaining({
          mode: 'simple',
          template: undefined,
        }),
      );
    });
  });

  it('applies normalizeValues to submit, ref methods and cancel payloads', async () => {
    const ref = React.createRef<ProFormRef>();
    const onSubmit = vi.fn();
    const onCancel = vi.fn();

    render(
      <ProForm
        ref={ref}
        initialValues={{ name: ' 默认任务 ', note: 'seed' }}
        onSubmit={onSubmit}
        onCancel={onCancel}
        normalizeValues={(values) => ({
          ...values,
          name: typeof values.name === 'string' ? values.name.trim() : values.name,
          note: typeof values.note === 'string' ? values.note.toUpperCase() : values.note,
        })}
        fields={[
          {
            name: 'name',
            label: '任务名称',
            type: 'input',
            placeholder: '请输入任务名称',
            formItemProps: { rules: [{ required: true, message: '任务名称必填' }] },
          },
          {
            name: 'note',
            label: '备注',
            type: 'textarea',
            placeholder: '请输入备注',
          },
        ]}
      />,
    );

    ref.current?.setValues({ name: ' 流程任务 ', note: 'draft' });

    expect(ref.current?.getValues()).toEqual(
      expect.objectContaining({
        name: '流程任务',
        note: 'DRAFT',
      }),
    );

    await expect(ref.current?.validate()).resolves.toEqual(
      expect.objectContaining({
        name: '流程任务',
        note: 'DRAFT',
      }),
    );

    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          name: '流程任务',
          note: 'DRAFT',
        }),
        expect.any(Object),
      );
    });

    ref.current?.setValues({ name: ' 临时值 ', note: 'temp' });
    fireEvent.click(screen.getByTestId('pro-form-cancel-button--button'));

    await waitFor(() => {
      expect(onCancel).toHaveBeenCalledWith(
        expect.objectContaining({
          name: '默认任务',
          note: 'SEED',
        }),
        expect.any(Object),
      );
    });
  });

  it('supports custom render for field control', () => {
    render(
      <ProForm
        fields={[
          {
            name: 'custom',
            label: '自定义',
            type: 'input',
            render: () => <button type="button">自定义渲染控件</button>,
          },
        ]}
      />,
    );

    expect(screen.getByText('自定义渲染控件')).toBeInTheDocument();
  });

  it('renders custom children inside the managed form', () => {
    render(
      <ProForm fields={[{ name: 'name', label: '任务名称', type: 'input' }]} showFootButton={false}>
        <div data-testid="pro-form-children">自定义表单区块</div>
      </ProForm>,
    );

    expect(screen.getByTestId('pro-form-children')).toBeInTheDocument();
    expect(screen.getByText('自定义表单区块')).toBeInTheDocument();
  });

  it('supports dynamic field component', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        onSubmit={onSubmit}
        fields={[
          {
            name: 'dynamicName',
            label: '动态字段',
            type: 'dynamic-input',
            component: CustomInput,
            componentProps: { 'data-testid': 'dynamic-input' },
          },
        ]}
      />,
    );

    fireEvent.change(screen.getByTestId('dynamic-input'), { target: { value: '动态组件值' } });
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          dynamicName: '动态组件值',
        }),
        expect.any(Object),
      );
    });
  });

  it('supports component registry from provider', async () => {
    const onSubmit = vi.fn();

    render(
      <ProConfigProvider componentRegistry={{ 'custom-field': CustomInput }}>
        <ProForm
          onSubmit={onSubmit}
          fields={[
            {
              name: 'registryName',
              label: '注册字段',
              type: 'custom-field',
              componentProps: { 'data-testid': 'registry-input', placeholder: '请输入注册字段' },
            },
          ]}
        />
      </ProConfigProvider>,
    );

    fireEvent.change(screen.getByTestId('registry-input'), { target: { value: '注册表值' } });
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          registryName: '注册表值',
        }),
        expect.any(Object),
      );
    });
  });

  it('submits when pressing Enter in a text input by default', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        onSubmit={onSubmit}
        fields={[
          {
            name: 'keyword',
            label: '关键词',
            type: 'input',
            placeholder: '按 Enter 提交',
          },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('按 Enter 提交'), {
      target: { value: '流程改造' },
    });
    fireEvent.keyDown(screen.getByPlaceholderText('按 Enter 提交'), { key: 'Enter' });

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          keyword: '流程改造',
        }),
        expect.any(Object),
      );
    });
  });

  it('does not submit when submitOnEnter is disabled', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        submitOnEnter={false}
        onSubmit={onSubmit}
        fields={[
          {
            name: 'keyword',
            label: '关键词',
            type: 'input',
            placeholder: '禁用 Enter 提交',
          },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('禁用 Enter 提交'), {
      target: { value: '流程改造' },
    });
    fireEvent.keyDown(screen.getByPlaceholderText('禁用 Enter 提交'), { key: 'Enter' });

    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it('ignores Enter submission inside textarea fields', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        onSubmit={onSubmit}
        fields={[
          {
            name: 'note',
            label: '备注',
            type: 'textarea',
            placeholder: 'textarea 不应触发提交',
          },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('textarea 不应触发提交'), {
      target: { value: '多行内容' },
    });
    fireEvent.keyDown(screen.getByPlaceholderText('textarea 不应触发提交'), { key: 'Enter' });

    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it('supports root style and global form item style', () => {
    render(
      <ProForm
        dataTestid="styled-pro-form"
        style={{ width: 640 }}
        formItemStyle={{ width: 360 }}
        fields={[
          { name: 'styledName', label: '样式字段', type: 'input', placeholder: '请输入样式字段' },
        ]}
      />,
    );

    expect(screen.getByTestId('styled-pro-form--container')).toHaveStyle({ width: '640px' });
    expect(screen.getByText('样式字段').closest('.ant-form-item')).toHaveStyle({ width: '360px' });
  });

  it('does not apply root style to the inner form when formStyle is omitted', () => {
    const { container } = render(
      <ProForm
        dataTestid="style-scope"
        style={{ width: 640 }}
        fields={[{ name: 'name', label: '任务名称', type: 'input' }]}
      />,
    );

    expect(screen.getByTestId('style-scope--container')).toHaveStyle({ width: '640px' });
    expect(container.querySelector('form.ant-form')).not.toHaveStyle({ width: '640px' });
  });

  it('supports built-in date, time and dateRange field types', () => {
    const { container } = render(
      <ProForm
        fields={[
          { name: 'scheduleDate', label: '计划日期', type: 'date' },
          { name: 'scheduleTime', label: '计划时间', type: 'time' },
          {
            name: 'activeRange',
            label: '生效区间',
            type: 'dateRange',
            placeholder: '请选择生效区间',
          },
        ]}
      />,
    );

    expect(container.querySelectorAll('.ant-picker').length).toBe(3);
    expect(screen.getAllByPlaceholderText('请选择生效区间')).toHaveLength(2);
  });

  it('merges scoped picker popup class for built-in picker fields', () => {
    render(
      <ProForm
        showFootButton={false}
        fields={[
          {
            name: 'scheduleDate',
            label: '计划日期',
            type: 'date',
            componentProps: {
              open: true,
              popupClassName: 'custom-pro-form-picker-popup',
            },
          },
        ]}
      />,
    );

    const popup = document.querySelector('.cvicse-pro-form-picker-popup');
    expect(popup).toBeInTheDocument();
    expect(popup).toHaveClass('custom-pro-form-picker-popup');
  });

  it('supports built-in autoComplete, multiSelect, radio, checkbox and checkboxGroup field types', () => {
    const { container } = render(
      <ProForm
        fields={[
          {
            key: 'owner',
            label: '负责人',
            type: 'autoComplete',
            options: [{ label: '陈舟', value: 'chenzhou' }],
            placeholder: '请选择负责人',
          },
          {
            key: 'tags',
            label: '标签',
            type: 'multiSelect',
            options: [{ label: '运维', value: 'ops' }],
          },
          {
            key: 'priority',
            label: '优先级',
            type: 'radio',
            options: [{ label: 'P1', value: 'P1' }],
          },
          {
            key: 'agreement',
            label: '同意协议',
            type: 'checkbox',
            placeholder: '同意协议',
          },
          {
            key: 'channels',
            label: '通知渠道',
            type: 'checkboxGroup',
            options: [{ label: '邮件', value: 'email' }],
          },
        ]}
      />,
    );

    expect(screen.getByText('请选择负责人')).toBeInTheDocument();
    expect(container.querySelector('.ant-select-multiple')).toBeInTheDocument();
    expect(container.querySelector('.ant-radio-group')).toBeInTheDocument();
    expect(container.querySelector('.ant-checkbox-input')).toBeInTheDocument();
    expect(screen.getByText('邮件')).toBeInTheDocument();
  });

  it('prefers explicit dateRange placeholder from componentProps', () => {
    render(
      <ProForm
        fields={[
          {
            name: 'activeRange',
            label: '生效区间',
            type: 'dateRange',
            placeholder: '字段占位符',
            componentProps: {
              placeholder: ['开始日期', '结束日期'],
            },
          },
        ]}
      />,
    );

    expect(screen.getByPlaceholderText('开始日期')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('结束日期')).toBeInTheDocument();
    expect(screen.queryByPlaceholderText('字段占位符')).not.toBeInTheDocument();
  });

  it('supports readonly mode at form level', () => {
    const { container } = render(
      <ProForm
        readonly
        initialValues={{ name: '只读任务', status: 'ready' }}
        fields={[
          { name: 'name', label: '任务名称', type: 'input' },
          {
            name: 'status',
            label: '状态',
            type: 'select',
            options: [
              { label: '待执行', value: 'ready' },
              { label: '已完成', value: 'done' },
            ],
          },
        ]}
      />,
    );

    expect(screen.getByText('只读任务')).toBeInTheDocument();
    expect(screen.getByText('待执行')).toBeInTheDocument();
    expect(container.querySelectorAll('input').length).toBe(0);
    expect(container.querySelectorAll('.ant-select').length).toBe(0);
  });

  it('supports nested NamePath fields and dependency linkage', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        onSubmit={onSubmit}
        initialValues={{
          service: {
            protocol: 'http',
            host: 'example.internal',
          },
        }}
        dependencies={[
          {
            source: ['service', 'protocol'],
            target: ['service', 'host'],
            resetOnSourceChange: true,
          },
          {
            source: ['service', 'protocol'],
            target: ['service', 'tls', 'enabled'],
            hidden: {
              http: true,
              https: false,
            },
          },
        ]}
        fields={[
          {
            name: ['service', 'protocol'],
            label: '协议',
            type: 'select',
            options: [
              { label: 'HTTP', value: 'http' },
              { label: 'HTTPS', value: 'https' },
            ],
          },
          {
            name: ['service', 'host'],
            label: '主机',
            type: 'input',
            placeholder: '请输入主机',
          },
          {
            name: ['service', 'tls', 'enabled'],
            label: '启用 TLS',
            type: 'switch',
          },
        ]}
      />,
    );

    expect(screen.queryByText('启用 TLS')).not.toBeInTheDocument();

    fireEvent.mouseDown(screen.getByRole('combobox'));
    fireEvent.click(screen.getByText('HTTPS'));

    await waitFor(() => {
      expect(screen.getByText('启用 TLS')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          service: expect.objectContaining({
            protocol: 'https',
            host: undefined,
          }),
        }),
        expect.any(Object),
      );
    });
  });

  it('supports readonly override at field level', () => {
    const { container } = render(
      <ProForm
        initialValues={{ name: '任务A', owner: '陈舟' }}
        fields={[
          { name: 'name', label: '任务名称', type: 'input', readonly: true },
          { name: 'owner', label: '负责人', type: 'input' },
        ]}
      />,
    );

    expect(screen.getByText('任务A')).toBeInTheDocument();
    expect(screen.getByDisplayValue('陈舟')).toBeInTheDocument();
    expect(container.querySelectorAll('input').length).toBe(1);
  });

  it('passes readonly state to custom render context', () => {
    render(
      <ProForm
        readonly
        fields={[
          {
            name: 'custom',
            label: '自定义',
            type: 'input',
            render: ({ readonly }) => <span>{readonly ? '只读上下文' : '可编辑上下文'}</span>,
          },
        ]}
      />,
    );

    expect(screen.getByText('只读上下文')).toBeInTheDocument();
  });

  it('supports lightweight grid layout with columns and colSpan', () => {
    render(
      <ProForm
        columns={3}
        fields={[
          { name: 'name', label: '任务名称', type: 'input', colSpan: 2 },
          { name: 'owner', label: '负责人', type: 'input' },
          { name: 'status', label: '状态', type: 'input' },
        ]}
      />,
    );

    const nameItem = screen.getByText('任务名称').closest('.ant-form-item');
    const ownerItem = screen.getByText('负责人').closest('.ant-form-item');
    const operationItem = screen
      .getByTestId('pro-form-submit-button--button')
      .closest('.ant-form-item');

    expect(nameItem).toHaveStyle({ gridColumn: 'span 2' });
    expect(ownerItem).toHaveStyle({ gridColumn: 'span 1' });
    expect(operationItem).toHaveStyle({ gridColumn: '1 / -1' });
  });

  it('ignores grid columns in inline layout', () => {
    render(
      <ProForm
        layout="inline"
        columns={3}
        fields={[
          { name: 'name', label: '任务名称', type: 'input', colSpan: 2 },
          { name: 'owner', label: '负责人', type: 'input' },
        ]}
      />,
    );

    const nameItem = screen.getByText('任务名称').closest('.ant-form-item');
    expect(nameItem).not.toHaveStyle({ gridColumn: 'span 2' });
  });

  it('uses left aligned footer by default', () => {
    render(<ProForm fields={[{ name: 'keyword', label: '关键词', type: 'input' }]} />);

    expect(screen.getByTestId('pro-form--footer')).toHaveStyle({ justifyContent: 'flex-start' });
  });

  it('applies footer fallback offset with labelWidth for default operation', () => {
    render(
      <ProForm labelWidth={180} fields={[{ name: 'keyword', label: '关键词', type: 'input' }]} />,
    );

    expect(screen.getByTestId('pro-form--container')).toHaveStyle({
      '--cvicse-pro-form-footer-offset': '180px',
    });
    expect(screen.getByTestId('pro-form--footer')).toHaveClass('cvicse-pro-form-footer-offset');
  });

  it('does not force footer fallback offset when operation is custom', () => {
    render(
      <ProForm
        labelWidth={180}
        operation={<button type="button">自定义操作</button>}
        fields={[{ name: 'keyword', label: '关键词', type: 'input' }]}
      />,
    );

    expect(screen.getByTestId('pro-form--footer')).not.toHaveClass('cvicse-pro-form-footer-offset');
  });

  it('supports right aligned footer', () => {
    render(
      <ProForm
        footerAlign="right"
        fields={[{ name: 'keyword', label: '关键词', type: 'input' }]}
      />,
    );

    expect(screen.getByTestId('pro-form--footer')).toHaveStyle({ justifyContent: 'flex-end' });
  });

  it('applies footer alignment with custom operation', () => {
    render(
      <ProForm
        footerAlign="right"
        operation={<button type="button">自定义操作</button>}
        fields={[{ name: 'keyword', label: '关键词', type: 'input' }]}
      />,
    );

    expect(screen.getByText('自定义操作')).toBeInTheDocument();
    expect(screen.getByTestId('pro-form--footer')).toHaveStyle({ justifyContent: 'flex-end' });
  });

  it('supports footer style override', () => {
    render(
      <ProForm
        footerAlign="right"
        footerStyle={{ paddingTop: 12 }}
        fields={[{ name: 'keyword', label: '关键词', type: 'input' }]}
      />,
    );

    expect(screen.getByTestId('pro-form--footer')).toHaveStyle({
      justifyContent: 'flex-end',
      paddingTop: '12px',
    });
  });

  it('submits on Enter by default', async () => {
    const onSubmit = vi.fn();

    render(
      <ProForm
        onSubmit={onSubmit}
        fields={[{ name: 'keyword', label: '关键词', type: 'input', placeholder: '请输入关键词' }]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('请输入关键词'), {
      target: { value: '流程任务' },
    });
    fireEvent.keyDown(screen.getByPlaceholderText('请输入关键词'), { key: 'Enter', code: 'Enter' });

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '流程任务' }),
        expect.any(Object),
      );
    });
  });
});
