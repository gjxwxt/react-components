import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';

import '../../__tests__/setup';
import './setup/storage-mock';
import { ProConfigProvider } from '../../pro-config-provider/index.js';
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

describe('ProTable – layout & a11y', () => {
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

  it('supports refresh callback', () => {
    const onRefresh = vi.fn();
    render(<ProTable<DemoRow> columns={columns} dataSource={dataSource} onRefresh={onRefresh} />);

    fireEvent.click(screen.getByText('刷新'));
    expect(onRefresh).toHaveBeenCalledTimes(1);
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

  it('shows all children columns when a grouped column is visible', () => {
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

  it('keeps hidden children columns hidden in a grouped column', () => {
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
});
