import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { ProForm, type ProFormRef } from '..';

describe('ProForm', () => {
  afterEach(cleanup);

  it('renders configured fields and supports tooltip label', () => {
    render(
      <ProForm
        fields={[
          { name: 'name', label: '任务名称', type: 'input', placeholder: '请输入任务名称', tooltip: '用于展示任务主标题' },
          { name: 'status', label: '状态', type: 'select', options: [{ label: '待执行', value: 'ready' }] },
        ]}
      />,
    );

    expect(screen.getByText('任务名称')).toBeInTheDocument();
    expect(screen.getByText('状态')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('请输入任务名称')).toBeInTheDocument();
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
      expect(latestCall.template).toBeUndefined();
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

    await expect(ref.current?.validate()).resolves.toEqual(expect.objectContaining({ name: '流程重构' }));

    ref.current?.resetFields();
    await waitFor(() => {
      expect(ref.current?.getValues().name).toBeUndefined();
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
});

