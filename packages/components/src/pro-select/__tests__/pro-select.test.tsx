import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ProSelect } from '..';

function createDeferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe('ProSelect', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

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

  it('renders correctly in readonly mode', () => {
    render(
      <ProSelect
        readonly
        value="running"
        options={[
          { label: '运行中', value: 'running' },
          { label: '已完成', value: 'done' },
        ]}
      />,
    );
    const element = screen.getByText('运行中');
    expect(element).toBeInTheDocument();
    expect(element.tagName).toBe('SPAN');
  });

  it('handles remote search correctly', async () => {
    const mockSearch = vi.fn().mockImplementation(() => {
      return Promise.resolve([{ label: 'Result 1', value: '1' }]);
    });

    render(
      <ProSelect onRemoteSearch={mockSearch} searchDebounce={10} dataTestid="remote-select" />,
    );

    const combobox = screen.getByRole('combobox');
    fireEvent.change(combobox, { target: { value: 'test' } });

    await waitFor(() => {
      expect(mockSearch).toHaveBeenCalledWith('test');
    });
  });

  it('does not warn about onSearch when search is disabled', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ProSelect
        options={[
          { label: '运行中', value: 'running' },
          { label: '已完成', value: 'done' },
        ]}
      />,
    );

    fireEvent.mouseDown(screen.getByRole('combobox'));

    const messages = errorSpy.mock.calls.flat().join(' ');
    expect(messages).not.toContain('onSearch should work with `showSearch` instead of use alone');

    errorSpy.mockRestore();
  });

  it('keeps readonly label from labelInValue payload without options', () => {
    render(<ProSelect readonly labelInValue value={{ value: 'running', label: '运行中' }} />);

    expect(screen.getByText('运行中')).toBeInTheDocument();
    expect(screen.queryByText('running')).not.toBeInTheDocument();
  });

  it('renders readonly label correctly with custom fieldNames and grouped options', () => {
    render(
      <ProSelect
        readonly
        fieldNames={{ label: 'name', value: 'id', options: 'items' }}
        value="done"
        options={[
          {
            name: '状态',
            items: [
              { name: '运行中', id: 'running' },
              { name: '已完成', id: 'done' },
            ],
          },
        ]}
      />,
    );

    expect(screen.getByText('已完成')).toBeInTheDocument();
  });

  it('ignores stale remote results after clearing search', async () => {
    vi.useFakeTimers();
    const deferred = createDeferred<{ label: string; value: string }[]>();
    const mockSearch = vi.fn(() => deferred.promise);

    render(
      <ProSelect
        onRemoteSearch={mockSearch}
        searchDebounce={10}
        options={[{ label: '默认选项', value: 'default' }]}
      />,
    );

    fireEvent.mouseDown(screen.getByRole('combobox'));
    const combobox = screen.getByRole('combobox');

    fireEvent.change(combobox, { target: { value: 'test' } });
    await vi.advanceTimersByTimeAsync(10);
    await waitFor(() => {
      expect(mockSearch).toHaveBeenCalledWith('test');
    });

    fireEvent.change(combobox, { target: { value: '' } });
    deferred.resolve([{ label: '过期结果', value: 'stale' }]);
    await Promise.resolve();
    await waitFor(() => {
      expect(screen.queryByText('过期结果')).not.toBeInTheDocument();
    });

    vi.useRealTimers();
  });

  it('renders an ellipsis label wrapper in single mode when ellipsisTooltip is enabled', () => {
    render(
      <ProSelect
        value="running"
        ellipsisTooltip
        options={[
          {
            label: '这是一段很长很长的状态文案，用来验证选中项省略展示',
            value: 'running',
          },
        ]}
        style={{ width: 120 }}
      />,
    );

    expect(screen.getByText('这是一段很长很长的状态文案，用来验证选中项省略展示')).toHaveStyle({
      display: 'block',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    });
  });
});
