import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';
import { SearchForm } from '..';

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
      expect(onReset).toHaveBeenCalledWith(expect.objectContaining({ keyword: '默认关键字' }));
    });
  });
});



