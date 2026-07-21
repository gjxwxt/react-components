import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import './setup/storage-mock';
import { ProTable } from '..';
import {
  closeColumnSetting,
  getColumnCheckboxesInPanel,
  openColumnSetting,
  toggleColumnByName,
} from './utils/pro-table-test-utils';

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

describe('ProTable – column setting', () => {
  it('supports column visibility change from setting panel', async () => {
    const onVisibleColumnKeysChange = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        onVisibleColumnKeysChange={onVisibleColumnKeysChange}
      />,
    );

    const panel = await openColumnSetting();
    const checkboxes = await getColumnCheckboxesInPanel(panel);
    expect(checkboxes.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(onVisibleColumnKeysChange).toHaveBeenCalled();
    });

    await closeColumnSetting();
  });

  it('derives column keys from string dataIndex for visibility and persistence', async () => {
    render(
      <ProTable<DemoRow>
        columns={
          [
            { title: '名称', dataIndex: 'name' as const },
            { title: '状态', dataIndex: 'status' as const },
          ] as unknown as typeof columns
        }
        dataSource={dataSource}
        columnPersistenceKey="auto-key-columns"
      />,
    );

    await toggleColumnByName('状态');

    await waitFor(() => {
      expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
      expect(JSON.parse(window.localStorage.getItem('auto-key-columns') ?? '{}')).toEqual({
        visibleKeys: ['name'],
        fixedStates: {
          name: 'none',
          status: 'none',
        },
      });
    });

    await closeColumnSetting();
  });

  it('supports fixing columns from setting panel and resetting to defaults', async () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        scroll={{ x: 600 }}
        columnPersistenceKey="pro-table-columns"
      />,
    );

    await openColumnSetting();
    const fixedLeftButton = await screen.findByTestId(
      'pro-table--column-setting-fixed-status-left',
    );
    expect(fixedLeftButton).toHaveClass('ant-btn');
    fireEvent.click(fixedLeftButton);

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '状态' })).toHaveClass(
        'ant-table-cell-fix-left',
      );
    });

    fireEvent.click(screen.getByTestId('pro-table-column-setting-reset--button'));

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '状态' })).not.toHaveClass(
        'ant-table-cell-fix-left',
      );
    });

    await closeColumnSetting();
  });

  it('keeps user column visibility choice after parent rerender', async () => {
    const onVisibleColumnKeysChange = vi.fn();
    const { rerender } = render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        onVisibleColumnKeysChange={onVisibleColumnKeysChange}
      />,
    );

    const panel = await openColumnSetting();
    fireEvent.click(within(panel).getByRole('checkbox', { name: '状态' }));

    await waitFor(() => {
      expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
      expect(onVisibleColumnKeysChange).toHaveBeenCalledWith(['name']);
    });

    await closeColumnSetting();

    rerender(
      <ProTable<DemoRow>
        columns={columns.map((item) => ({ ...item }))}
        dataSource={dataSource}
        onVisibleColumnKeysChange={onVisibleColumnKeysChange}
      />,
    );

    await waitFor(() => {
      expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
    });
  });

  it('ignores legacy onColumnVisibilityChange callback even if injected at runtime', async () => {
    const onColumnVisibilityChange = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        {...({ onColumnVisibilityChange } as unknown as Record<string, unknown>)}
      />,
    );

    const panel = await openColumnSetting();
    const checkboxes = await getColumnCheckboxesInPanel(panel);
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(onColumnVisibilityChange).not.toHaveBeenCalled();
    });

    await closeColumnSetting();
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

    const panel = await openColumnSetting();
    fireEvent.click(within(panel).getByRole('checkbox', { name: '状态' }));

    await waitFor(() => {
      expect(onVisibleColumnKeysChange).toHaveBeenCalledWith(['name']);
      expect(screen.getByRole('columnheader', { name: '状态' })).toBeInTheDocument();
    });

    await closeColumnSetting();
  });

  it('persists column visibility to localStorage when toggled', async () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        columnPersistenceKey="pro-table-columns"
      />,
    );

    const panel = await openColumnSetting();
    const checkboxes = await getColumnCheckboxesInPanel(panel);
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem('pro-table-columns') ?? '{}')).toEqual({
        visibleKeys: ['name'],
        fixedStates: {
          name: 'none',
          status: 'none',
        },
      });
    });

    await closeColumnSetting();
  });

  it('persists column visibility through custom column persistence storage', async () => {
    const persisted = new Map<string, string>();
    const storage = {
      getItem: vi.fn((key: string) => persisted.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => {
        persisted.set(key, value);
      }),
    };

    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        columnPersistenceKey="pro-table-columns"
        columnPersistence={{ storage }}
      />,
    );

    const panel = await openColumnSetting();
    const checkboxes = await getColumnCheckboxesInPanel(panel);
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(storage.setItem).toHaveBeenLastCalledWith(
        'pro-table-columns',
        JSON.stringify({
          visibleKeys: ['name'],
          fixedStates: {
            name: 'none',
            status: 'none',
          },
        }),
      );
      expect(persisted.get('pro-table-columns')).toBe(
        JSON.stringify({
          visibleKeys: ['name'],
          fixedStates: {
            name: 'none',
            status: 'none',
          },
        }),
      );
    });

    await closeColumnSetting();
  });

  it('restores column visibility in original column order', async () => {
    const extendedColumns = [
      { key: 'name', title: '名称', dataIndex: 'name' as const },
      { key: 'status', title: '状态', dataIndex: 'status' as const },
      { key: 'owner', title: '负责人', dataIndex: 'name' as const },
    ];

    render(<ProTable<DemoRow> columns={extendedColumns} dataSource={dataSource} />);

    fireEvent.click(screen.getByTestId('pro-table-column-setting-trigger--button'));
    const panel = await screen.findByRole('group', { name: '列设置面板' });
    let checkboxes = await within(panel).findAllByRole('checkbox', undefined, { timeout: 2000 });
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
    });

    checkboxes = await within(panel).findAllByRole('checkbox', undefined, { timeout: 2000 });
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      const headerTexts = screen.getAllByRole('columnheader').map((node) => node.textContent);
      expect(headerTexts.indexOf('状态')).toBeLessThan(headerTexts.indexOf('负责人'));
    });

    await closeColumnSetting();
  });

  it('keeps at least one visible column when toggling from column setting', async () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        defaultVisibleColumnKeys={['name']}
      />,
    );

    const panel = await openColumnSetting();
    const checkboxes = await getColumnCheckboxesInPanel(panel);
    fireEvent.click(checkboxes[0]);

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '名称' })).toBeInTheDocument();
    });

    await closeColumnSetting();
  });

  it('keeps the last visible column when trying to hide all columns', async () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        defaultVisibleColumnKeys={['name']}
      />,
    );

    const panel = await openColumnSetting();
    const checkboxes = await getColumnCheckboxesInPanel(panel);
    expect(checkboxes[0]).toBeChecked();

    fireEvent.click(checkboxes[0]);

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '名称' })).toBeInTheDocument();
      expect((checkboxes[0] as HTMLInputElement).checked).toBe(true);
    });

    await closeColumnSetting();
  });

  it('shows a hidden column after enabling it from column setting', async () => {
    const hiddenColumnColumns = [
      ...columns,
      {
        key: 'expire_range',
        title: '有效期',
        dataIndex: 'expire_range' as const,
        hidden: true,
        render: () => '30天',
      },
    ];

    render(
      <ProTable<DemoRow & { expire_range?: string }>
        columns={hiddenColumnColumns}
        dataSource={dataSource}
        showColumnSetting
      />,
    );

    expect(screen.queryByRole('columnheader', { name: '有效期' })).not.toBeInTheDocument();
    expect(screen.queryByText('30天')).not.toBeInTheDocument();

    const panel = await openColumnSetting();
    fireEvent.click(within(panel).getByRole('checkbox', { name: '有效期' }));

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '有效期' })).toBeInTheDocument();
      expect(screen.getAllByText('30天')).toHaveLength(2);
    });

    await closeColumnSetting();
  });

  it('supports controlled visibleColumnKeys', () => {
    render(
      <ProTable<DemoRow> columns={columns} dataSource={dataSource} visibleColumnKeys={['name']} />,
    );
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

  it('restores fixed column states from persisted column settings', async () => {
    window.localStorage.setItem(
      'pro-table-columns',
      JSON.stringify({
        visibleKeys: ['name', 'status'],
        fixedStates: {
          name: 'none',
          status: 'left',
        },
      }),
    );

    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        scroll={{ x: 600 }}
        columnPersistenceKey="pro-table-columns"
      />,
    );

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '状态' })).toHaveClass(
        'ant-table-cell-fix-left',
      );
    });
  });

  it('restores visible columns from custom column persistence storage', () => {
    const persisted = new Map<string, string>([['custom-table-columns', JSON.stringify(['name'])]]);
    const storage = {
      getItem: vi.fn((key: string) => persisted.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => {
        persisted.set(key, value);
      }),
    };

    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        columnPersistence={{
          key: 'custom-table-columns',
          storage,
        }}
      />,
    );

    expect(storage.getItem).toHaveBeenCalledWith('custom-table-columns');
    expect(screen.getByRole('columnheader', { name: '名称' })).toBeInTheDocument();
    expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
  });
});
