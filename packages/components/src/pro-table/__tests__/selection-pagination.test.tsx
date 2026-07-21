import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import './setup/storage-mock';
import { ProTable } from '..';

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

describe('ProTable – selection & pagination', () => {
  it('supports batch actions and resolves disabled state from context', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowSelection={{}}
        batchActions={[
          {
            key: 'upgrade',
            label: '批量升级',
            disabled: (context) => context.selectedRowKeys.length === 0,
            onClick: () => undefined,
          },
        ]}
      />,
    );

    const button = screen.getByTestId('pro-table-batch-action-upgrade--button');
    expect(button).toBeDisabled();
  });

  it('supports pagination callback', () => {
    const onPageChange = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        pagination={{ current: 1, pageSize: 1, total: 2 }}
        onPageChange={onPageChange}
      />,
    );

    fireEvent.click(screen.getByTitle('2'));
    expect(onPageChange).toHaveBeenCalledWith(2, 1);
  });

  it('passes through antd pagination options', () => {
    const { container } = render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={[
          ...dataSource,
          { id: '3', name: '任务C', status: '待处理' },
          { id: '4', name: '任务D', status: '进行中' },
        ]}
        pagination={{
          current: 1,
          pageSize: 1,
          total: 4,
          showQuickJumper: true,
          showLessItems: true,
        }}
      />,
    );

    expect(container.querySelector('.ant-pagination-options-quick-jumper input')).not.toBeNull();
  });

  it('slices local dataSource when pagination is enabled', async () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        pagination={{ current: 1, pageSize: 1, total: dataSource.length }}
      />,
    );

    expect(screen.getByText('任务A')).toBeInTheDocument();
    expect(screen.queryByText('任务B')).not.toBeInTheDocument();

    fireEvent.click(screen.getByTitle('2'));

    await waitFor(() => {
      expect(screen.queryByText('任务A')).not.toBeInTheDocument();
      expect(screen.getByText('任务B')).toBeInTheDocument();
    });
  });

  it('passes selected payloads to batch action callback when configured', () => {
    const onBatchClick = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowSelection={{ selectedRowKeys: ['1'] }}
        selectionPayloadKeys={['name', 'status']}
        batchActions={[{ key: 'upgrade', label: '批量升级', onClick: onBatchClick }]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-table-batch-action-upgrade--button'));
    expect(onBatchClick).toHaveBeenCalledWith(
      expect.objectContaining({
        selectedRowKeys: ['1'],
        selectedPayloads: [
          expect.objectContaining({ selectedRowKey: '1', name: '任务A', status: '运行中' }),
        ],
      }),
    );
  });

  it('keeps selected payloads across local pagination pages', () => {
    const onBatchClick = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={[
          { id: '1', name: '任务A', status: '运行中' },
          { id: '2', name: '任务B', status: '已完成' },
          { id: '3', name: '任务C', status: '待处理' },
        ]}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1', '2'], preserveSelectedRowKeys: true }}
        selectionPayloadKeys={['name']}
        batchActions={[{ key: 'export', label: '导出已选', onClick: onBatchClick }]}
        pagination={{ current: 2, pageSize: 1, total: 3 }}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-table-batch-action-export--button'));

    expect(onBatchClick).toHaveBeenCalledWith(
      expect.objectContaining({
        selectedRowKeys: ['1', '2'],
        selectedCount: 2,
        selectedPayloads: [
          expect.objectContaining({ selectedRowKey: '1', name: '任务A' }),
          expect.objectContaining({ selectedRowKey: '2', name: '任务B' }),
        ],
      }),
    );
  });

  it('supports clearing selection and refreshing from batch action context', () => {
    const onChange = vi.fn();
    const onRefresh = vi.fn();

    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        showRefresh={false}
        showColumnSetting={false}
        rowSelection={{ onChange }}
        onRefresh={onRefresh}
        batchActions={[
          {
            key: 'clear',
            label: '清空选择',
            onClick: (context) => {
              context.clearSelection();
              context.refresh();
            },
          },
        ]}
      />,
    );

    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);
    fireEvent.click(screen.getByTestId('pro-table-batch-action-clear--button'));

    expect(onChange).toHaveBeenCalledWith(
      ['1'],
      [expect.objectContaining({ id: '1', name: '任务A' })],
      expect.any(Object),
    );
    expect(onChange).toHaveBeenLastCalledWith([], [], expect.objectContaining({ type: 'none' }));
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it('shows selection alert and supports clear action', () => {
    const onChange = vi.fn();

    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'], onChange }}
      />,
    );

    expect(screen.getByTestId('pro-table--selection-alert')).toBeInTheDocument();
    expect(screen.getByText('已选择 1 项')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('pro-table-selection-alert-clear--button'));
    expect(onChange).toHaveBeenLastCalledWith([], [], expect.objectContaining({ type: 'none' }));
  });

  it('supports custom tableAlertRender and tableAlertOptionRender compatibility props', () => {
    const onChange = vi.fn();

    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'], onChange }}
        tableAlertRender={({ selectedRowKeys, selectedRows }) => (
          <span>
            兼容提示：{selectedRowKeys.length}/{selectedRows.length}
          </span>
        )}
        tableAlertOptionRender={({ onCleanSelected }) => (
          <button type="button" onClick={onCleanSelected}>
            兼容清空
          </button>
        )}
      />,
    );

    expect(screen.getByText('兼容提示：1/1')).toBeInTheDocument();
    expect(screen.getByText('兼容清空')).toBeInTheDocument();
    expect(screen.queryByText('已选择 1 项')).not.toBeInTheDocument();

    fireEvent.click(screen.getByText('兼容清空'));
    expect(onChange).toHaveBeenLastCalledWith([], [], expect.objectContaining({ type: 'none' }));
  });

  it('hides selection alert area when tableAlertRender and tableAlertOptionRender are false', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'] }}
        tableAlertRender={false}
        tableAlertOptionRender={false}
      />,
    );

    expect(screen.queryByTestId('pro-table--selection-alert')).not.toBeInTheDocument();
  });

  it('hides selection alert area when showSelectionAlert is false', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'] }}
        showSelectionAlert={false}
      />,
    );

    expect(screen.queryByTestId('pro-table--selection-alert')).not.toBeInTheDocument();
  });

  it('hides selection alert area when custom alert render callbacks return false', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'] }}
        tableAlertRender={() => false}
        tableAlertOptionRender={() => false}
      />,
    );

    expect(screen.queryByTestId('pro-table--selection-alert')).not.toBeInTheDocument();
  });

  it('provides standardized batch context in controlled mode', () => {
    const onBatchClick = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'] }}
        selectionPayloadKeys={['name']}
        batchActions={[{ key: 'sync', label: '批量同步', onClick: onBatchClick }]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-table-batch-action-sync--button'));
    expect(onBatchClick).toHaveBeenCalledWith(
      expect.objectContaining({
        selectedRowKeys: ['1'],
        selectedCount: 1,
        hasSelection: true,
        selectedPayloads: [expect.objectContaining({ selectedRowKey: '1', name: '任务A' })],
        clearSelection: expect.any(Function),
      }),
    );
  });

  it('derives batch selectedPayloads from the latest data source after rerender', async () => {
    const onBatchClick = vi.fn();
    const { rerender } = render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'] }}
        selectionPayloadKeys={['name']}
        batchActions={[{ key: 'inspect', label: '查看上下文', onClick: onBatchClick }]}
      />,
    );

    rerender(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={[
          { id: '1', name: '任务A-最新', status: '运行中' },
          { id: '2', name: '任务B', status: '已完成' },
        ]}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'] }}
        selectionPayloadKeys={['name']}
        batchActions={[{ key: 'inspect', label: '查看上下文', onClick: onBatchClick }]}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText('任务A-最新')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('pro-table-batch-action-inspect--button'));

    await waitFor(() => {
      expect(onBatchClick).toHaveBeenCalledWith(
        expect.objectContaining({
          selectedPayloads: [expect.objectContaining({ selectedRowKey: '1', name: '任务A-最新' })],
        }),
      );
    });
  });

  it('clamps current page when total shrinks after rerender', async () => {
    const { rerender, container } = render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        pagination={{ current: 2, pageSize: 1, total: 2 }}
      />,
    );

    rerender(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource.slice(0, 1)}
        pagination={{ current: 2, pageSize: 1, total: 1 }}
      />,
    );

    await waitFor(() => {
      const active = container.querySelector('.ant-pagination-item-active');
      expect(active).not.toBeNull();
      expect(active?.textContent?.trim()).toBe('1');
    });
  });

  it('prunes uncontrolled selection when rows disappear from dataSource', async () => {
    const onBatchClick = vi.fn();
    const { rerender } = render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{}}
        batchActions={[{ key: 'sync', label: '批量同步', onClick: onBatchClick }]}
      />,
    );

    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);

    rerender(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource.slice(1)}
        rowKey="id"
        rowSelection={{}}
        batchActions={[{ key: 'sync', label: '批量同步', onClick: onBatchClick }]}
      />,
    );

    await waitFor(() => {
      expect(screen.queryByTestId('pro-table--selection-alert')).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('pro-table-batch-action-sync--button'));

    await waitFor(() => {
      expect(onBatchClick).toHaveBeenCalledWith(
        expect.objectContaining({
          selectedRowKeys: [],
          selectedPayloads: [],
          selectedCount: 0,
          hasSelection: false,
        }),
      );
    });
  });
});
