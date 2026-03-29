import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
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

describe('ProTable', () => {
  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('renders table rows and custom header extra', () => {
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} headerExtra={<span>Header Extra</span>} />);

    expect(screen.getByText('Header Extra')).toBeInTheDocument();
    expect(screen.getByText('任务A')).toBeInTheDocument();
    expect(screen.getByText('任务B')).toBeInTheDocument();
  });

  it('prefers explicit data-testid over dataTestid', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        data-testid="explicit-table"
        dataTestid="legacy-table"
      />,
    );

    expect(screen.getByTestId('explicit-table')).toBeInTheDocument();
    expect(screen.queryByTestId('legacy-table')).not.toBeInTheDocument();
  });

  it('supports search and toolbar slots', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        search={<div>Search Area</div>}
        toolbar={<button type="button">Batch Action</button>}
      />,
    );

    expect(screen.getByText('Search Area')).toBeInTheDocument();
    expect(screen.getByText('Batch Action')).toBeInTheDocument();
  });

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

  it('supports refresh callback', () => {
    const onRefresh = vi.fn();
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} onRefresh={onRefresh} />);

    fireEvent.click(screen.getByText('刷新'));
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it('supports custom action text', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        refreshText="Reload"
        columnSettingText="Columns"
      />,
    );

    expect(screen.getByText('Reload')).toBeInTheDocument();
    expect(screen.getByText('Columns')).toBeInTheDocument();
  });

  it('supports column visibility change from setting panel', async () => {
    const onColumnVisibilityChange = vi.fn();
    render(
      <ProTable<DemoRow> columns={columns} dataSource={dataSource} onColumnVisibilityChange={onColumnVisibilityChange} />,
    );

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    expect(checkboxes.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(onColumnVisibilityChange).toHaveBeenCalled();
    });
  });

  it('keeps user column visibility choice after parent rerender', async () => {
    const onColumnVisibilityChange = vi.fn();
    const { rerender } = render(
      <ProTable<DemoRow> columns={columns} dataSource={dataSource} onColumnVisibilityChange={onColumnVisibilityChange} />,
    );

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
      expect(onColumnVisibilityChange).toHaveBeenCalledWith(['name']);
    });

    rerender(
      <ProTable<DemoRow>
        columns={columns.map((item) => ({ ...item }))}
        dataSource={dataSource}
        onColumnVisibilityChange={onColumnVisibilityChange}
      />,
    );

    await waitFor(() => {
      expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
    });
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

  it('supports controlled visibleColumnKeys', () => {
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} visibleColumnKeys={['name']} />);
    expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: '名称' })).toBeInTheDocument();
  });

  it('restores visible columns from localStorage persistence', () => {
    window.localStorage.setItem('pro-table-columns', JSON.stringify(['name']));

    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        columnPersistenceKey="pro-table-columns"
      />,
    );

    expect(screen.getByRole('columnheader', { name: '名称' })).toBeInTheDocument();
    expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
  });

  it('emits next visible keys in controlled mode without mutating ui immediately', async () => {
    const onVisibleColumnKeysChange = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        visibleColumnKeys={['name', 'status']}
        onVisibleColumnKeysChange={onVisibleColumnKeysChange}
      />,
    );

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(onVisibleColumnKeysChange).toHaveBeenCalledWith(['name']);
      expect(screen.getByRole('columnheader', { name: '状态' })).toBeInTheDocument();
    });
  });

  it('persists column visibility to localStorage when toggled', async () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        columnPersistenceKey="pro-table-columns"
      />,
    );

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(window.localStorage.getItem('pro-table-columns')).toBe(JSON.stringify(['name']));
    });
  });

  it('restores column visibility in original column order', async () => {
    const extendedColumns = [
      { key: 'name', title: '名称', dataIndex: 'name' as const },
      { key: 'status', title: '状态', dataIndex: 'status' as const },
      { key: 'owner', title: '负责人', dataIndex: 'name' as const },
    ];

    render(<ProTable<DemoRow> columns={extendedColumns} dataSource={dataSource} />);

    fireEvent.click(screen.getByTestId('pro-table-column-setting-trigger--button'));
    let checkboxes = await screen.findAllByRole('checkbox', undefined, { timeout: 2000 });
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('pro-table-column-setting-trigger--button'));
    checkboxes = await screen.findAllByRole('checkbox', undefined, { timeout: 2000 });
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      const headerTexts = screen.getAllByRole('columnheader').map((node) => node.textContent);
      expect(headerTexts.indexOf('状态')).toBeLessThan(headerTexts.indexOf('负责人'));
    });
  });

  it('keeps at least one visible column when toggling from column setting', async () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        defaultVisibleColumnKeys={['name']}
      />,
    );

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '名称' })).toBeInTheDocument();
    });
  });

  it('passes selected rows to batch action callback', () => {
    const onBatchClick = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowSelection={{ selectedRowKeys: ['1'] }}
        batchActions={[{ key: 'upgrade', label: '批量升级', onClick: onBatchClick }]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-table-batch-action-upgrade--button'));
    expect(onBatchClick).toHaveBeenCalledWith(
      expect.objectContaining({
        selectedRowKeys: ['1'],
        selectedRows: [expect.objectContaining({ id: '1', name: '任务A' })],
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

  it('provides standardized batch context in controlled mode', () => {
    const onBatchClick = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'] }}
        batchActions={[{ key: 'sync', label: '批量同步', onClick: onBatchClick }]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-table-batch-action-sync--button'));
    expect(onBatchClick).toHaveBeenCalledWith(
      expect.objectContaining({
        selectedRowKeys: ['1'],
        selectedCount: 1,
        hasSelection: true,
        selectedRows: [expect.objectContaining({ id: '1', name: '任务A' })],
        clearSelection: expect.any(Function),
      }),
    );
  });

  it('derives batch selectedRows from the latest data source after rerender', () => {
    const onBatchClick = vi.fn();
    const { rerender } = render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        rowSelection={{ selectedRowKeys: ['1'] }}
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
        batchActions={[{ key: 'inspect', label: '查看上下文', onClick: onBatchClick }]}
      />,
    );

    fireEvent.click(screen.getByTestId('pro-table-batch-action-inspect--button'));

    expect(onBatchClick).toHaveBeenCalledWith(
      expect.objectContaining({
        selectedRows: [expect.objectContaining({ id: '1', name: '任务A-最新' })],
      }),
    );
  });

  it('exposes toolbar and column-setting accessibility semantics', async () => {
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} showColumnSetting />);

    expect(screen.getByRole('group', { name: '表格工具栏' })).toBeInTheDocument();
    const trigger = screen.getByTestId('pro-table-column-setting-trigger--button');
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByRole('group', { name: '列设置面板' })).toBeInTheDocument();
      expect(screen.getByTestId('pro-table-column-setting-trigger--button')).toHaveAttribute(
        'aria-expanded',
        'true',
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

    fireEvent.click(screen.getByTestId('pro-table-batch-action-sync--button'));

    expect(onBatchClick).toHaveBeenCalledWith(
      expect.objectContaining({
        selectedRowKeys: [],
        selectedRows: [],
        selectedCount: 0,
        hasSelection: false,
      }),
    );
  });

  it('keeps the last visible column when trying to hide all columns', async () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        defaultVisibleColumnKeys={['name']}
      />,
    );

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    expect(checkboxes[0]).toBeChecked();

    fireEvent.click(checkboxes[0]);

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '名称' })).toBeInTheDocument();
      expect((checkboxes[0] as HTMLInputElement).checked).toBe(true);
    });
  });
});
