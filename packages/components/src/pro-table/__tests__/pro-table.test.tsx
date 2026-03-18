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
  afterEach(cleanup);

  it('renders table rows and custom header extra', () => {
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} headerExtra={<span>Header Extra</span>} />);

    expect(screen.getByText('Header Extra')).toBeInTheDocument();
    expect(screen.getByText('任务A')).toBeInTheDocument();
    expect(screen.getByText('任务B')).toBeInTheDocument();
  });

  it('supports refresh callback', () => {
    const onRefresh = vi.fn();
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} onRefresh={onRefresh} />);

    fireEvent.click(screen.getByText('刷新'));
    expect(onRefresh).toHaveBeenCalledTimes(1);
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
});
