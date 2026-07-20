import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import { ProConfigProvider } from '../../pro-config-provider/index.js';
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

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(String(key), String(value));
    },
  } as Storage;
}

const originalWindowStorage = window.localStorage;
const originalGlobalStorage = globalThis.localStorage;

describe('ProTable', () => {
  beforeAll(() => {
    const hasStorageMethods =
      typeof window.localStorage?.clear === 'function' &&
      typeof window.localStorage?.setItem === 'function' &&
      typeof window.localStorage?.getItem === 'function' &&
      typeof window.localStorage?.removeItem === 'function';

    if (!hasStorageMethods) {
      const memoryStorage = createMemoryStorage();
      Object.defineProperty(window, 'localStorage', {
        value: memoryStorage,
        configurable: true,
      });
      Object.defineProperty(globalThis, 'localStorage', {
        value: memoryStorage,
        configurable: true,
      });
    }
  });

  afterAll(() => {
    Object.defineProperty(window, 'localStorage', {
      value: originalWindowStorage,
      configurable: true,
    });
    Object.defineProperty(globalThis, 'localStorage', {
      value: originalGlobalStorage,
      configurable: true,
    });
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('renders table rows and custom header extra', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        headerExtra={<span>Header Extra</span>}
      />,
    );

    expect(screen.getByText('Header Extra')).toBeInTheDocument();
    expect(screen.getByText('任务A')).toBeInTheDocument();
    expect(screen.getByText('任务B')).toBeInTheDocument();
  });

  it('renders default empty illustration and locale text', () => {
    render(<ProTable<DemoRow> columns={columns} dataSource={[]} />);

    expect(screen.getByTestId('pro-table--empty-illustration')).toBeInTheDocument();
    expect(screen.getByText('暂无数据')).toBeInTheDocument();
  });

  it('keeps horizontal scroll behavior when table is empty', () => {
    const wideColumns = Array.from({ length: 8 }, (_, index) => ({
      key: `col-${index}`,
      title: `列${index + 1}`,
      dataIndex: 'name' as const,
      width: 160,
    }));
    const { container } = render(
      <ProTable<DemoRow> columns={wideColumns} dataSource={[]} scroll={{ x: 1280 }} />,
    );

    expect(container.querySelector('.ant-table-content')).toHaveStyle({
      overflowX: 'auto',
      overflowY: 'hidden',
    });
    expect(container.querySelector('table')).toHaveStyle({
      width: '1280px',
      minWidth: '100%',
      tableLayout: 'auto',
    });
  });

  it('allows overriding table emptyText through locale prop', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={[]}
        locale={{ emptyText: <span>Custom Empty</span> }}
      />,
    );

    expect(screen.getByText('Custom Empty')).toBeInTheDocument();
    expect(screen.queryByTestId('pro-table--empty-illustration')).not.toBeInTheDocument();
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

  it('supports search separator divider mode and style variables', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        search={<div>Search Area</div>}
        searchSeparator={{ mode: 'divider', gap: 16, color: '#d9d9d9' }}
      />,
    );

    const root = screen.getByTestId('pro-table--table');
    expect(root).toHaveStyle({
      '--cvicse-pro-table-search-divider-gap': '16px',
      '--cvicse-pro-table-search-divider-color': '#d9d9d9',
      '--cvicse-pro-table-search-form-margin-bottom': '0px',
    });
    expect(
      screen.getByText('Search Area').closest('[data-search-divider="true"]'),
    ).toBeInTheDocument();
  });

  it('supports search split mode with card-like style variables', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        search={<div>Search Split Area</div>}
        searchSeparator={{
          mode: 'split',
          gap: 16,
          splitBackground: '#fafafa',
          splitBorderColor: '#d9d9d9',
          splitBorderRadius: 12,
          splitPadding: 20,
        }}
      />,
    );

    const root = screen.getByTestId('pro-table--table');
    expect(root).toHaveStyle({
      '--cvicse-pro-table-layout-gap': '16px',
      '--cvicse-pro-table-search-split-bg': '#fafafa',
      '--cvicse-pro-table-search-split-border-color': '#d9d9d9',
      '--cvicse-pro-table-search-split-radius': '12px',
      '--cvicse-pro-table-search-split-padding': '20px',
      '--cvicse-pro-table-search-form-margin-bottom': '0px',
    });

    expect(
      screen.getByText('Search Split Area').closest('[data-search-separator="split"]'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('任务A').closest('[data-search-separator="split-main"]'),
    ).toBeInTheDocument();
  });

  it('supports embedded variant with plain container variables', () => {
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} variant="embedded" />);

    const root = screen.getByTestId('pro-table--table');
    expect(root).toHaveStyle({
      '--cvicse-pro-table-root-padding': '0px',
      '--cvicse-pro-table-root-bg': 'transparent',
      '--cvicse-pro-table-root-radius': '0px',
    });
  });

  it('supports splitting custom toolbar into left and right areas', () => {
    const { container } = render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        headerExtra={<span>Header Extra</span>}
        toolbarLeft={<button type="button">Create</button>}
        toolbar={<button type="button">Batch Action</button>}
      />,
    );

    const header = container.querySelector('header');
    const toolbarGroup = screen.getByText('Batch Action').closest('[role="group"]');
    const createButton = screen.getByText('Create');

    expect(header).toBeInTheDocument();
    expect(toolbarGroup).toBeInTheDocument();
    expect(header?.firstElementChild).toContainElement(createButton);
    expect(header?.lastElementChild).toBe(toolbarGroup);
  });

  it('does not render header container when no toolbar area content is configured', () => {
    const { container } = render(
      <ProTable<DemoRow> columns={columns} dataSource={dataSource} options={false} />,
    );

    expect(container.querySelector('header')).not.toBeInTheDocument();
    expect(screen.queryByRole('group', { name: '表格工具栏' })).not.toBeInTheDocument();
  });

  it('supports table scrollbar style variables', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        scroll={{ x: 1200 }}
        scrollbar={{
          size: 6,
          borderRadius: 4,
          thumbColor: '#bfbfbf',
          thumbHoverColor: '#8c8c8c',
          trackColor: '#f5f5f5',
        }}
      />,
    );

    const root = screen.getByTestId('pro-table--table');
    expect(root).toHaveStyle({
      '--cvicse-pro-table-scrollbar-size': '6px',
      '--cvicse-pro-table-scrollbar-radius': '4px',
      '--cvicse-pro-table-scrollbar-thumb-color': '#bfbfbf',
      '--cvicse-pro-table-scrollbar-thumb-hover-color': '#8c8c8c',
      '--cvicse-pro-table-scrollbar-track-color': '#f5f5f5',
    });
  });

  it('applies adaptive-rem ProTable variables through ProConfigProvider sizePreset', () => {
    const { container } = render(
      <ProConfigProvider sizePreset="adaptive-rem">
        <ProTable<DemoRow> columns={columns} dataSource={dataSource} />
      </ProConfigProvider>,
    );

    const themeStyle = container.querySelector('style[data-cvicse-theme-vars]');
    expect(themeStyle?.textContent).toContain('--cvicse-list-header-gap: 1.2rem;');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-table-header-gap: var(--cvicse-list-header-gap);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-table-selection-alert-padding-inline: var(--cvicse-surface-padding-sm);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-table-selection-alert-font-size: var(--cvicse-action-font-size-md);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-table-root-padding: var(--cvicse-surface-padding-lg);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-table-search-split-padding: var(--cvicse-surface-padding-md);',
    );
    expect(themeStyle?.textContent).toContain('--cvicse-pro-table-setting-panel-min-width: 22rem;');
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-table-setting-panel-padding: var(--cvicse-surface-padding-xs);',
    );
    expect(themeStyle?.textContent).toContain(
      '--cvicse-pro-table-setting-fixed-button-font-size: var(--cvicse-font-size-sm);',
    );
    expect(themeStyle?.textContent).toContain('--cvicse-pro-table-empty-text-font-size: 1.4rem;');

    const rootStyle = screen.getByTestId('pro-table--table').style;
    expect(rootStyle.getPropertyValue('--cvicse-pro-table-header-gap')).toBe('');
    expect(rootStyle.getPropertyValue('--cvicse-pro-table-setting-panel-min-width')).toBe('');
  });

  it('uses CSS variables for ProTable-owned layout and overlay styles', () => {
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} />);

    const rootStyle = screen.getByTestId('pro-table--table').style;
    expect(rootStyle.getPropertyValue('--cvicse-pro-table-header-gap')).toBe('');
    expect(rootStyle.getPropertyValue('--cvicse-pro-table-selection-alert-padding-inline')).toBe(
      '',
    );

    const styleText = document.head.textContent ?? '';
    expect(styleText).toContain('--cvicse-pro-table-header-gap');
    expect(styleText).toContain('--cvicse-pro-table-selection-alert-padding-inline');
    expect(styleText).toContain('--cvicse-pro-table-search-split-padding');
    expect(styleText).toContain('--cvicse-pro-table-setting-panel-min-width');
    expect(styleText).toContain('--cvicse-pro-table-setting-panel-padding');
    expect(styleText).toContain('--cvicse-pro-table-empty-text-font-size');
    expect(styleText).toContain('var(--cvicse-pro-table-selection-alert-font-size');
    expect(styleText).toContain('var(--cvicse-pro-table-empty-padding-block');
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

  it('supports toolbar options for density and fullscreen', () => {
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        options={{ reload: false, setting: false, density: true, fullScreen: true }}
      />,
    );

    expect(screen.getByTestId('pro-table-density--button')).toBeInTheDocument();
    expect(screen.getByTestId('pro-table-fullscreen--button')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('pro-table-fullscreen--button'));
    expect(screen.getByText('退出全屏')).toBeInTheDocument();
  });

  it('supports column visibility change from setting panel', async () => {
    const onVisibleColumnKeysChange = vi.fn();
    render(
      <ProTable<DemoRow>
        columns={columns}
        dataSource={dataSource}
        onVisibleColumnKeysChange={onVisibleColumnKeysChange}
      />,
    );

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    expect(checkboxes.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(onVisibleColumnKeysChange).toHaveBeenCalled();
    });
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

    fireEvent.click(screen.getByTestId('pro-table-column-setting-trigger--button'));
    fireEvent.click(await screen.findByRole('checkbox', { name: '状态' }));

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

    fireEvent.click(screen.getByTestId('pro-table-column-setting-trigger--button'));
    await screen.findByRole('group', { name: '列设置面板' });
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

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(screen.queryByRole('columnheader', { name: '状态' })).not.toBeInTheDocument();
      expect(onVisibleColumnKeysChange).toHaveBeenCalledWith(['name']);
    });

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

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      expect(onColumnVisibilityChange).not.toHaveBeenCalled();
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

  it('merges built-in searchForm values into request params', async () => {
    const request = vi
      .fn()
      .mockResolvedValueOnce({
        data: [{ id: 'r-1', name: '初始结果', status: '运行中' }],
        total: 1,
        success: true,
      })
      .mockResolvedValueOnce({
        data: [{ id: 'r-2', name: '筛选结果', status: '已完成' }],
        total: 1,
        success: true,
      });

    render(
      <ProTable<DemoRow>
        columns={columns}
        request={request}
        searchForm={{
          initialValues: { keyword: '任务A' },
          fields: [{ type: 'text', name: 'keyword', label: '关键词', placeholder: '请输入关键词' }],
        }}
        pagination={{ current: 2, pageSize: 10, total: 0 }}
      />,
    );

    await waitFor(() => {
      expect(request).toHaveBeenCalledWith(
        expect.objectContaining({ current: 2, pageSize: 10, keyword: '任务A' }),
      );
    });

    fireEvent.change(screen.getByPlaceholderText('请输入关键词'), {
      target: { value: '任务B' },
    });
    fireEvent.click(screen.getByText('查询'));

    await waitFor(() => {
      expect(request).toHaveBeenLastCalledWith(
        expect.objectContaining({ current: 1, pageSize: 10, keyword: '任务B' }),
      );
    });
  }, 10000);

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
    await waitFor(() => {
      expect(request).toHaveBeenCalledTimes(1);
      expect(screen.getByText('任务A')).toBeInTheDocument();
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
  }, 10000);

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

    const columnSettingPanel = await screen.findByRole('group', {
      name: '列设置面板',
    });
    fireEvent.click(within(columnSettingPanel).getByRole('checkbox', { name: '状态' }));

    await waitFor(() => {
      expect(onVisibleColumnKeysChange).toHaveBeenCalledWith(['name']);
      expect(screen.getByRole('columnheader', { name: '状态' })).toBeInTheDocument();
    });
  }, 10000);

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
      expect(JSON.parse(window.localStorage.getItem('pro-table-columns') ?? '{}')).toEqual({
        visibleKeys: ['name'],
        fixedStates: {
          name: 'none',
          status: 'none',
        },
      });
    });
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

    fireEvent.click(screen.getByText('列设置'));
    const checkboxes = await screen.findAllByRole('checkbox');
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

    checkboxes = await screen.findAllByRole('checkbox', undefined, { timeout: 2000 });
    fireEvent.click(checkboxes[1]);

    await waitFor(() => {
      const headerTexts = screen.getAllByRole('columnheader').map((node) => node.textContent);
      expect(headerTexts.indexOf('状态')).toBeLessThan(headerTexts.indexOf('负责人'));
    });
  }, 10000);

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

    fireEvent.click(screen.getByText('列设置'));
    fireEvent.click(screen.getByRole('checkbox', { name: '有效期' }));

    await waitFor(() => {
      expect(screen.getByRole('columnheader', { name: '有效期' })).toBeInTheDocument();
      expect(screen.getAllByText('30天')).toHaveLength(2);
    });
  }, 10000);

  it('shows all children columns when a grouped column is visible', async () => {
    type GroupedRow = { id: string; firstName: string; lastName: string };
    const groupedColumns = [
      {
        key: 'name',
        title: '姓名',
        children: [
          { key: 'firstName', title: '名', dataIndex: 'firstName' as const },
          { key: 'lastName', title: '姓', dataIndex: 'lastName' as const },
        ],
      },
    ];
    const groupedData: GroupedRow[] = [{ id: '1', firstName: '三', lastName: '张' }];

    render(
      <ProTable<GroupedRow>
        columns={groupedColumns as never}
        dataSource={groupedData}
        options={false}
      />,
    );

    // 父列 key='name' 可见，子列应全部渲染，不因子列 key 不在 mergedVisibleKeys 中而被过滤掉
    expect(screen.getByRole('columnheader', { name: '名' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: '姓' })).toBeInTheDocument();
    expect(screen.getByText('三')).toBeInTheDocument();
    expect(screen.getByText('张')).toBeInTheDocument();
  });

  it('keeps hidden children columns hidden in a grouped column', async () => {
    type GroupedRow = { id: string; firstName: string; middleName: string; lastName: string };
    const groupedColumns = [
      {
        key: 'name',
        title: '姓名',
        children: [
          { key: 'firstName', title: '名', dataIndex: 'firstName' as const },
          { key: 'middleName', title: '中间名', dataIndex: 'middleName' as const, hidden: true },
          { key: 'lastName', title: '姓', dataIndex: 'lastName' as const },
        ],
      },
    ];
    const groupedData: GroupedRow[] = [
      { id: '1', firstName: '三', middleName: '中', lastName: '张' },
    ];

    render(
      <ProTable<GroupedRow>
        columns={groupedColumns as never}
        dataSource={groupedData}
        options={false}
      />,
    );

    expect(screen.getByRole('columnheader', { name: '名' })).toBeInTheDocument();
    expect(screen.queryByRole('columnheader', { name: '中间名' })).not.toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: '姓' })).toBeInTheDocument();
    expect(screen.queryByText('中')).not.toBeInTheDocument();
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
