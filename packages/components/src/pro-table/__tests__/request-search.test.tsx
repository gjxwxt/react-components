import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import './setup/storage-mock';
import type { SearchFormField } from '../../search-form';
import { ProTable, type ProTableActionRef } from '..';

type DemoRow = {
  id: string;
  name: string;
  status: string;
};

const columns = [
  { key: 'name', title: '名称', dataIndex: 'name' as const },
  { key: 'status', title: '状态', dataIndex: 'status' as const },
];

const dataSource: DemoRow[] = [
  { id: '1', name: '任务A', status: '运行中' },
  { id: '2', name: '任务B', status: '已完成' },
];

describe('ProTable – request & search', () => {
  it('loads rows from request automatically when manualRequest is false', async () => {
    const request = vi.fn().mockResolvedValue({
      data: [{ id: 'r-1', name: '远程任务', status: '运行中' }],
      total: 1,
      success: true,
    });

    render(
      <ProTable<DemoRow>
        columns={columns}
        request={request}
        pagination={{ current: 1, pageSize: 10, total: 0 }}
      />,
    );

    await waitFor(() => {
      expect(request).toHaveBeenCalledWith(expect.objectContaining({ current: 1, pageSize: 10 }));
      expect(screen.getByText('远程任务')).toBeInTheDocument();
    });
  });

  it('supports manual request trigger via actionRef.reload', async () => {
    const request = vi.fn().mockResolvedValue({
      data: [{ id: 'r-2', name: '手动加载任务', status: '运行中' }],
      total: 1,
      success: true,
    });
    const actionRef: React.MutableRefObject<ProTableActionRef | undefined> = {
      current: undefined,
    };

    render(
      <ProTable<DemoRow>
        columns={columns}
        request={request}
        manualRequest
        actionRef={actionRef}
        pagination={{ current: 1, pageSize: 10, total: 0 }}
      />,
    );

    expect(request).not.toHaveBeenCalled();

    await actionRef.current?.reload();

    await waitFor(() => {
      expect(request).toHaveBeenCalledTimes(1);
      expect(screen.getByText('手动加载任务')).toBeInTheDocument();
    });
  });

  it('applies dataLifecycle.transform to request result and reports loaded payload', async () => {
    const transform = vi.fn((rows: DemoRow[]) =>
      rows.map((item) => ({
        ...item,
        name: `${item.name}-已处理`,
      })),
    );
    const onDataLoaded = vi.fn();
    const request = vi.fn().mockResolvedValue({
      data: [{ id: 'r-3', name: '生命周期任务', status: '运行中' }],
      total: 1,
      success: true,
    });

    render(
      <ProTable<DemoRow>
        columns={columns}
        request={request}
        dataLifecycle={{ transform, onDataLoaded }}
        pagination={{ current: 1, pageSize: 10, total: 0 }}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText('生命周期任务-已处理')).toBeInTheDocument();
      expect(transform).toHaveBeenCalledWith(
        [{ id: 'r-3', name: '生命周期任务', status: '运行中' }],
        expect.objectContaining({ source: 'request', reason: 'mount' }),
      );
      expect(onDataLoaded).toHaveBeenCalledWith(
        expect.objectContaining({
          rawData: [{ id: 'r-3', name: '生命周期任务', status: '运行中' }],
          data: [{ id: 'r-3', name: '生命周期任务-已处理', status: '运行中' }],
          context: expect.objectContaining({ source: 'request' }),
        }),
      );
    });
  });

  it('applies dataLifecycle.transform in local dataSource mode', async () => {
    const transform = vi.fn(async (rows: DemoRow[]) =>
      rows.filter((item) => item.status === '运行中'),
    );

    render(
      <ProTable<DemoRow> columns={columns} dataSource={dataSource} dataLifecycle={{ transform }} />,
    );

    await waitFor(() => {
      expect(screen.getByText('任务A')).toBeInTheDocument();
      expect(screen.queryByText('任务B')).not.toBeInTheDocument();
    });
  });

  it('emits dataLifecycle.onDataError when transform throws', async () => {
    const onDataError = vi.fn();
    const request = vi.fn().mockResolvedValue({
      data: [{ id: 'r-4', name: '异常任务', status: '运行中' }],
      total: 1,
      success: true,
    });

    render(
      <ProTable<DemoRow>
        columns={columns}
        request={request}
        dataLifecycle={{
          transform: () => {
            throw new Error('transform failed');
          },
          onDataError,
        }}
        pagination={{ current: 1, pageSize: 10, total: 0 }}
      />,
    );

    await waitFor(() => {
      expect(onDataError).toHaveBeenCalledWith(
        expect.objectContaining({ message: 'transform failed' }),
        expect.objectContaining({
          source: 'request',
          phase: 'transform',
        }),
      );
      expect(screen.queryByText('异常任务')).not.toBeInTheDocument();
    });
  });

  /**
   * 仅验证 request 参数映射正确性。
   * DOM 层面的 "搜索结果已渲染" 断言分离到下方集成测试，减少单条用例链路长度。
   */
  it('merges built-in searchForm values into request params', async () => {
    const requestColumns = [{ key: 'name', title: '名称', dataIndex: 'name' as const }];
    const request = vi
      .fn()
      .mockResolvedValueOnce({
        data: [],
        total: 0,
        success: true,
      })
      .mockResolvedValueOnce({
        data: [],
        total: 0,
        success: true,
      });

    render(
      <ProTable<DemoRow>
        columns={requestColumns}
        request={request}
        searchForm={{
          initialValues: { keyword: '任务A' },
          fields: [{ type: 'text', name: 'keyword', label: '关键词', placeholder: '请输入关键词' }],
        }}
        pagination={{ current: 2, pageSize: 10, total: 0 }}
      />,
    );

    // 等初始请求完成后验证参数
    await waitFor(() => {
      expect(request).toHaveBeenCalledWith(
        expect.objectContaining({ current: 2, pageSize: 10, keyword: '任务A' }),
      );
    });

    fireEvent.change(screen.getByPlaceholderText('请输入关键词'), {
      target: { value: '任务B' },
    });
    fireEvent.click(screen.getByTestId('pro-table-search-form-submit--button'));

    // 仅断言 request 参数，不等 DOM 渲染
    await waitFor(() => {
      expect(request).toHaveBeenLastCalledWith(
        expect.objectContaining({ current: 1, pageSize: 10, keyword: '任务B' }),
      );
    });
  }, 15000);

  it('derives search form fields from column search config', async () => {
    const request = vi
      .fn()
      .mockResolvedValueOnce({
        data: dataSource,
        total: dataSource.length,
        success: true,
      })
      .mockResolvedValueOnce({
        data: dataSource.slice(0, 1),
        total: 1,
        success: true,
      });

    render(
      <ProTable<DemoRow>
        columns={[
          {
            key: 'name',
            title: '名称',
            dataIndex: 'name',
            search: {
              type: 'text',
              placeholder: '请输入任务名称',
            },
          },
          {
            key: 'status',
            title: '状态',
            dataIndex: 'status',
            search: {
              type: 'select',
              placeholder: '请选择状态',
              options: [{ value: '运行中', label: '运行中' }],
              transform: (value) => ({ statusCode: value }),
            },
          },
        ]}
        request={request}
        searchForm={{ columns: 2 }}
        pagination={{ current: 1, pageSize: 10, total: 0 }}
      />,
    );

    expect(screen.getByPlaceholderText('请输入任务名称')).toBeInTheDocument();
    expect(screen.getByLabelText('名称')).toBeInTheDocument();

    // 等初始请求完成
    await waitFor(() => {
      expect(request).toHaveBeenCalledTimes(1);
    });

    fireEvent.change(screen.getByPlaceholderText('请输入任务名称'), {
      target: { value: '任务A' },
    });
    fireEvent.click(screen.getByTestId('pro-table-search-form-submit--button'));

    await waitFor(() => {
      expect(request).toHaveBeenLastCalledWith(
        expect.objectContaining({ current: 1, pageSize: 10, name: '任务A' }),
      );
    });
  }, 10000);

  it('shows loading on search submit button while request is pending after search', async () => {
    let resolveSecondRequest: ((value: unknown) => void) | undefined;
    const request = vi
      .fn()
      .mockResolvedValueOnce({
        data: dataSource,
        total: dataSource.length,
        success: true,
      })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveSecondRequest = resolve;
          }),
      );

    render(
      <ProTable<DemoRow>
        columns={[
          {
            key: 'name',
            title: '名称',
            dataIndex: 'name',
            search: {
              type: 'text',
              placeholder: '请输入任务名称',
            },
          },
        ]}
        request={request}
        pagination={{ current: 1, pageSize: 10, total: 0 }}
      />,
    );

    await waitFor(() => {
      expect(request).toHaveBeenCalledTimes(1);
      expect(screen.getByText('任务A')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByPlaceholderText('请输入任务名称'), {
      target: { value: '任务A' },
    });
    fireEvent.click(screen.getByTestId('pro-table-search-form-submit--button'));

    await waitFor(() => {
      expect(request).toHaveBeenCalledTimes(2);
      expect(screen.getByTestId('pro-table-search-form-submit--button')).toHaveClass(
        'ant-btn-loading',
      );
    });

    resolveSecondRequest?.({
      data: dataSource,
      total: dataSource.length,
      success: true,
    });

    await waitFor(() => {
      expect(screen.getByTestId('pro-table-search-form-submit--button')).not.toHaveClass(
        'ant-btn-loading',
      );
    });
  }, 10000);

  it('allows searchForm.fields to partially override column-derived search fields', async () => {
    render(
      <ProTable<DemoRow>
        columns={
          [
            {
              title: '名称',
              dataIndex: 'name' as const,
              search: true,
            },
          ] as unknown as typeof columns
        }
        dataSource={dataSource}
        searchForm={{
          fields: [{ name: 'name', placeholder: '按名称筛选' } as SearchFormField],
          columns: 2,
        }}
      />,
    );

    await waitFor(() => {
      expect(screen.getByPlaceholderText('按名称筛选')).toBeInTheDocument();
      expect(screen.getByLabelText('名称')).toBeInTheDocument();
    });
  });

  it('actionRef.reset triggers request exactly once even when current is not 1', async () => {
    const request = vi.fn().mockResolvedValue({
      data: dataSource,
      total: dataSource.length,
      success: true,
    });
    const actionRef: React.MutableRefObject<ProTableActionRef | undefined> = {
      current: undefined,
    };

    render(
      <ProTable<DemoRow>
        columns={columns}
        request={request}
        actionRef={actionRef}
        // 起始在第 2 页，reset 应回到第 1 页，但只触发一次请求
        pagination={{ current: 2, pageSize: 10, total: 20 }}
      />,
    );

    // 等初始请求稳定（mount 阶段可能因 runRequest 引用更新产生多次 effect）
    await waitFor(() => {
      expect(request).toHaveBeenCalled();
    });
    // 额外等待确保所有 effect 链跑完
    await new Promise((r) => setTimeout(r, 50));

    const callCountBeforeReset = request.mock.calls.length;
    let resolveResetRequest!: (value: { data: DemoRow[]; total: number; success: boolean }) => void;
    const resetRequest = new Promise<{
      data: DemoRow[];
      total: number;
      success: boolean;
    }>((resolve) => {
      resolveResetRequest = resolve;
    });
    request.mockImplementationOnce(() => resetRequest);

    const resetPromise = actionRef.current?.reset() ?? Promise.resolve();
    let resetResolved = false;
    void resetPromise.then(() => {
      resetResolved = true;
    });

    await waitFor(() => {
      // reset 只应在 callCountBeforeReset 基础上增加 1 次请求
      expect(request).toHaveBeenCalledTimes(callCountBeforeReset + 1);
    });
    expect(resetResolved).toBe(false);

    resolveResetRequest({
      data: dataSource,
      total: dataSource.length,
      success: true,
    });
    await resetPromise;
    expect(resetResolved).toBe(true);

    // 最后一次调用应携带 current: 1
    const lastCall = request.mock.calls[request.mock.calls.length - 1];
    expect(lastCall[0]).toEqual(expect.objectContaining({ current: 1 }));
  });
});
