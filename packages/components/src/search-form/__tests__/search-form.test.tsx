import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { SearchForm, type SearchFormRef } from '..';

describe('SearchForm', () => {
  afterEach(cleanup);

  it('renders fields from schema', () => {
    render(
      <SearchForm
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          {
            type: 'select',
            name: 'status',
            label: '状态',
            placeholder: '请选择状态',
            options: [
              { label: '运行中', value: 'running' },
              { label: '已完成', value: 'done' },
            ],
          },
        ]}
      />,
    );

    expect(screen.getByText('关键字')).toBeInTheDocument();
    expect(screen.getByText('状态')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('输入关键字')).toBeInTheDocument();
    expect(screen.getByText('请选择状态')).toBeInTheDocument();
  });

  it('submits values on search', async () => {
    const onSearch = vi.fn();
    render(
      <SearchForm
        onSearch={onSearch}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          {
            type: 'select',
            name: 'status',
            label: '状态',
            placeholder: '请选择状态',
            options: [
              { label: '运行中', value: 'running' },
              { label: '已完成', value: 'done' },
            ],
          },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), { target: { value: '任务' } });
    fireEvent.mouseDown(screen.getByRole('combobox'));
    fireEvent.click(screen.getByText('已完成'));
    fireEvent.click(screen.getByText('查询'));

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith(
        expect.objectContaining({
          keyword: '任务',
          status: 'done',
        }),
        expect.objectContaining({ resetPage: true, page: 1, trigger: 'search' }),
      );
    });
  });

  it('uses local style class and keeps external className', () => {
    render(
      <SearchForm
        className="custom-search-form"
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    const root = screen.getByTestId('search-form');
    expect(root.className).toContain('custom-search-form');
    expect(root.className).not.toContain('cvicse-search-form');
  });

  it('supports explicit data-testid', () => {
    render(
      <SearchForm
        data-testid="search-form-explicit"
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    expect(screen.getByTestId('search-form-explicit')).toBeInTheDocument();
  });

  it('resets fields to initial values and emits reset payload with reset values', async () => {
    const onReset = vi.fn();
    render(
      <SearchForm
        initialValues={{ keyword: '默认关键字' }}
        onReset={onReset}
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), { target: { value: '已修改关键字' } });
    expect(screen.getByPlaceholderText('输入关键字')).toHaveValue('已修改关键字');

    fireEvent.click(screen.getByText('重置'));

    await waitFor(() => {
      expect(screen.getByPlaceholderText('输入关键字')).toHaveValue('默认关键字');
      expect(onReset).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '默认关键字' }),
        expect.objectContaining({ resetPage: true, page: 1, trigger: 'reset' }),
      );
    });
  });

  it('supports collapsible fields with toggle', async () => {
    render(
      <SearchForm
        collapsible
        defaultCollapsed
        collapseRenderCount={2}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
          { type: 'text', name: 'module', label: '模块', placeholder: '输入模块' },
        ]}
      />,
    );

    expect(screen.queryByText('模块')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /展\s*开/ }));

    await waitFor(() => {
      expect(screen.getByText('模块')).toBeInTheDocument();
    });
  });

  it('supports submitOnEnter=false', async () => {
    const onSearch = vi.fn();
    render(
      <SearchForm
        submitOnEnter={false}
        onSearch={onSearch}
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), { target: { value: '任务' } });
    fireEvent.keyDown(screen.getByPlaceholderText('输入关键字'), { key: 'Enter', code: 'Enter' });

    await waitFor(() => {
      expect(onSearch).not.toHaveBeenCalled();
    });
  });

  it('supports value normalization and search meta', async () => {
    const onSearch = vi.fn();
    render(
      <SearchForm
        stripEmptyValues
        normalizeValues={(values) => ({
          ...values,
          keyword: String(values.keyword ?? '').trim(),
        })}
        onSearch={onSearch}
        fields={[
          { type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' },
          { type: 'text', name: 'owner', label: '负责人', placeholder: '输入负责人' },
        ]}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText('输入关键字'), { target: { value: ' 任务A ' } });
    fireEvent.click(screen.getByText('查询'));

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '任务A' }),
        expect.objectContaining({ resetPage: true, page: 1 }),
      );
    });
  });

  it('supports date and dateRange fields', () => {
    const { container } = render(
      <SearchForm
        fields={[
          { type: 'date', name: 'startDate', label: '开始日期' },
          { type: 'dateRange', name: 'activeRange', label: '生效区间' },
        ]}
      />,
    );

    expect(container.querySelectorAll('.ant-picker').length).toBe(2);
  });

  it('supports custom registry component and render escape hatch', () => {
    const CustomInput: React.FC<{
      value?: string;
      onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    }> = ({ value, onChange }) => (
      <input data-testid="registry-input" value={value ?? ''} onChange={onChange} />
    );

    render(
      <SearchForm
        componentRegistry={{ userPicker: CustomInput }}
        fields={[
          { type: 'userPicker', name: 'owner', label: '负责人' },
          {
            type: 'text',
            name: 'custom',
            label: '自定义',
            render: () => <button type="button">自定义渲染</button>,
          },
        ]}
      />,
    );

    expect(screen.getByTestId('registry-input')).toBeInTheDocument();
    expect(screen.getByText('自定义渲染')).toBeInTheDocument();
  });

  it('supports ref methods', async () => {
    const ref = React.createRef<SearchFormRef>();
    const onSearch = vi.fn();

    render(
      <SearchForm
        ref={ref}
        onSearch={onSearch}
        fields={[{ type: 'text', name: 'keyword', label: '关键字', placeholder: '输入关键字' }]}
      />,
    );

    ref.current?.setValues({ keyword: '流程' });
    expect(ref.current?.getValues().keyword).toBe('流程');

    ref.current?.submit();

    await waitFor(() => {
      expect(onSearch).toHaveBeenCalledWith(
        expect.objectContaining({ keyword: '流程' }),
        expect.objectContaining({ trigger: 'search' }),
      );
    });

    ref.current?.reset();
    await waitFor(() => {
      expect(ref.current?.getValues().keyword).toBeUndefined();
    });
  });
});
