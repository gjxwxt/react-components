import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ProForm } from '..';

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

  it('supports hidden field resolver based on values', async () => {
    render(
      <ProForm
        initialValues={{ mode: 'simple' }}
        fields={[
          { name: 'mode', label: '模式', type: 'select', options: [{ label: '简单', value: 'simple' }, { label: '高级', value: 'advanced' }] },
          {
            name: 'detail',
            label: '高级配置',
            type: 'input',
            hidden: (values) => values.mode !== 'advanced',
            placeholder: '仅高级模式显示',
          },
        ]}
      />,
    );

    expect(screen.queryByPlaceholderText('仅高级模式显示')).toBeNull();
    fireEvent.mouseDown(screen.getByRole('combobox'));
    fireEvent.click(screen.getByText('高级'));

    await waitFor(() => {
      expect(screen.getByPlaceholderText('仅高级模式显示')).toBeInTheDocument();
    });
  });

  it('submits validated values and resets on cancel', async () => {
    const onSubmit = vi.fn();
    const onCancel = vi.fn();

    render(
      <ProForm
        initialValues={{ name: '默认名称' }}
        onSubmit={onSubmit}
        onCancel={onCancel}
        fields={[
          { name: 'name', label: '任务名称', type: 'input', placeholder: '请输入任务名称', formItemProps: { rules: [{ required: true, message: '必填' }] } },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('请输入任务名称'), { target: { value: '新任务' } });
    fireEvent.click(screen.getByTestId('pro-form-submit-button--button'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: '新任务' }), expect.any(Object));
    });

    fireEvent.click(screen.getByTestId('pro-form-cancel-button--button'));

    await waitFor(() => {
      expect(onCancel).toHaveBeenCalledWith(expect.objectContaining({ name: '默认名称' }), expect.any(Object));
    });
  });
});
