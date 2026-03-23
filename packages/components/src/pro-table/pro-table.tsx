import React from 'react';
import { Checkbox, Dropdown, Pagination, Table } from 'antd';
import type { PaginationProps, TableColumnsType, TableProps } from 'antd';
import type { TableRowSelection } from 'antd/es/table/interface';
import { ReloadOutlined, SettingOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

export interface ProTableColumn<T extends object = Record<string, unknown>> {
  key: string;
  title: React.ReactNode;
  dataIndex?: string;
  hidden?: boolean;
  width?: number | string;
  fixed?: 'left' | 'right';
  ellipsis?: boolean;
  render?: (value: unknown, record: T, index: number) => React.ReactNode;
}

export interface ProTablePagination {
  current?: number;
  pageSize?: number;
  total?: number;
  pageSizeOptions?: number[];
  showSizeChanger?: boolean;
}

export interface ProTableBatchActionContext<T extends object = Record<string, unknown>> {
  selectedRowKeys: React.Key[];
  selectedRows: T[];
  selectedCount: number;
  hasSelection: boolean;
  clearSelection: () => void;
  refresh: () => void;
}

export interface ProTableBatchAction<T extends object = Record<string, unknown>> {
  key: string;
  label: React.ReactNode;
  type?: 'primary' | 'dashed' | 'link' | 'text' | 'default';
  danger?: boolean;
  loading?: boolean;
  disabled?: boolean | ((context: ProTableBatchActionContext<T>) => boolean);
  onClick: (context: ProTableBatchActionContext<T>) => void;
}

export interface ProTableProps<T extends object = Record<string, unknown>>
  extends Omit<TableProps<T>, 'columns' | 'dataSource' | 'pagination'> {
  columns: ProTableColumn<T>[];
  dataSource: T[];
  batchActions?: ProTableBatchAction<T>[];
  visibleColumnKeys?: string[];
  defaultVisibleColumnKeys?: string[];
  onVisibleColumnKeysChange?: (visibleKeys: string[]) => void;
  pagination?: false | ProTablePagination;
  search?: React.ReactNode;
  headerExtra?: React.ReactNode;
  toolbar?: React.ReactNode;
  showRefresh?: boolean;
  showColumnSetting?: boolean;
  refreshText?: React.ReactNode;
  columnSettingText?: React.ReactNode;
  columnPersistenceKey?: string;
  onRefresh?: () => void;
  onPageChange?: (page: number, pageSize: number) => void;
  onPageSizeChange?: (page: number, pageSize: number) => void;
  onColumnVisibilityChange?: (visibleKeys: string[]) => void;
  dataTestid?: string;
  /** @deprecated 请改用 dataTestid */
  'data-testid'?: string;
}

export const ProTable = <T extends object = Record<string, unknown>>({
  columns,
  dataSource,
  batchActions,
  visibleColumnKeys,
  defaultVisibleColumnKeys,
  onVisibleColumnKeysChange,
  pagination = false,
  search,
  headerExtra,
  toolbar,
  showRefresh = true,
  showColumnSetting = true,
  refreshText = '刷新',
  columnSettingText = '列设置',
  columnPersistenceKey,
  onRefresh,
  onPageChange,
  onPageSizeChange,
  onColumnVisibilityChange,
  rowKey = 'id',
  loading = false,
  dataTestid,
  'data-testid': explicitTestId,
  className,
  rowSelection,
  ...rest
}: ProTableProps<T>) => {
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? 'pro-table';
  const testId = explicitTestId ?? createTestId(scope, 'table');
  const [current, setCurrent] = React.useState(
    pagination && pagination.current ? pagination.current : 1,
  );
  const [pageSize, setPageSize] = React.useState(
    pagination && pagination.pageSize ? pagination.pageSize : 10,
  );
  const allColumnKeys = React.useMemo(() => columns.map((col) => col.key), [columns]);
  const allColumnKeysSet = React.useMemo(() => new Set(allColumnKeys), [allColumnKeys]);
  const computedDefaultVisibleKeys = React.useMemo(
    () => columns.filter((col) => !col.hidden).map((col) => col.key),
    [columns],
  );
  const normalizedDefaultVisibleKeys = React.useMemo(() => {
    const source = defaultVisibleColumnKeys ?? computedDefaultVisibleKeys;
    return source.filter((key) => allColumnKeysSet.has(key));
  }, [allColumnKeysSet, computedDefaultVisibleKeys, defaultVisibleColumnKeys]);

  const isVisibleKeysControlled = visibleColumnKeys !== undefined;
  const persistedVisibleKeys = React.useMemo(() => {
    if (!columnPersistenceKey || typeof window === 'undefined') return undefined;
    try {
      const raw = window.localStorage.getItem(columnPersistenceKey);
      if (!raw) return undefined;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return undefined;
      return parsed.filter(
        (key): key is string => typeof key === 'string' && allColumnKeysSet.has(key),
      );
    } catch {
      return undefined;
    }
  }, [allColumnKeysSet, columnPersistenceKey]);
  const initialVisibleKeys = React.useMemo(() => {
    if (persistedVisibleKeys && persistedVisibleKeys.length > 0) {
      return persistedVisibleKeys;
    }
    return normalizedDefaultVisibleKeys;
  }, [normalizedDefaultVisibleKeys, persistedVisibleKeys]);
  const [innerVisibleKeys, setInnerVisibleKeys] = React.useState<string[]>(initialVisibleKeys);
  const [innerSelectedRowKeys, setInnerSelectedRowKeys] = React.useState<React.Key[]>([]);
  const [innerSelectedRows, setInnerSelectedRows] = React.useState<T[]>([]);
  const [columnSettingOpen, setColumnSettingOpen] = React.useState(false);
  const previousAllColumnKeysRef = React.useRef<string[]>(allColumnKeys);

  const mergedVisibleKeys = React.useMemo(() => {
    const sourceKeys = isVisibleKeysControlled ? visibleColumnKeys ?? [] : innerVisibleKeys;
    return sourceKeys.filter((key) => allColumnKeysSet.has(key));
  }, [allColumnKeysSet, innerVisibleKeys, isVisibleKeysControlled, visibleColumnKeys]);
  const mergedSelectedRowKeys = React.useMemo(
    () =>
      rowSelection?.selectedRowKeys !== undefined
        ? (rowSelection.selectedRowKeys as React.Key[])
        : innerSelectedRowKeys,
    [innerSelectedRowKeys, rowSelection?.selectedRowKeys],
  );

  React.useEffect(() => {
    if (isVisibleKeysControlled) {
      previousAllColumnKeysRef.current = allColumnKeys;
      return;
    }

    setInnerVisibleKeys((prevKeys) => {
      const allKeysSet = new Set(allColumnKeys);
      const previousAllKeysSet = new Set(previousAllColumnKeysRef.current);
      const nextKeys = prevKeys.filter((key) => allKeysSet.has(key));
      const nextKeysSet = new Set(nextKeys);

      normalizedDefaultVisibleKeys.forEach((key) => {
        const isNewColumn = !previousAllKeysSet.has(key);
        if (isNewColumn && !nextKeysSet.has(key)) {
          nextKeys.push(key);
          nextKeysSet.add(key);
        }
      });

      if (
        nextKeys.length === prevKeys.length &&
        nextKeys.every((key, index) => key === prevKeys[index])
      ) {
        return prevKeys;
      }
      return nextKeys;
    });

    previousAllColumnKeysRef.current = allColumnKeys;
  }, [allColumnKeys, isVisibleKeysControlled, normalizedDefaultVisibleKeys]);

  React.useEffect(() => {
    if (!pagination) return;
    if (pagination.current) setCurrent(pagination.current);
    if (pagination.pageSize) setPageSize(pagination.pageSize);
  }, [pagination]);

  React.useEffect(() => {
    if (!columnPersistenceKey || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(columnPersistenceKey, JSON.stringify(mergedVisibleKeys));
    } catch {
      // ignore storage errors
    }
  }, [columnPersistenceKey, mergedVisibleKeys]);

  const visibleColumns = React.useMemo<TableColumnsType<T>>(
    () =>
      columns
        .filter((item) => mergedVisibleKeys.includes(item.key))
        .map((item) => ({
          key: item.key,
          title: item.title,
          dataIndex: item.dataIndex,
          width: item.width,
          fixed: item.fixed,
          ellipsis: item.ellipsis,
          render: item.render as TableColumnsType<T>[number]['render'],
        })),
    [columns, mergedVisibleKeys],
  );

  const getRecordKey = React.useCallback(
    (record: T): React.Key => {
      if (typeof rowKey === 'function') {
        return rowKey(record);
      }
      return (record as Record<string, unknown>)[rowKey as string] as React.Key;
    },
    [rowKey],
  );

  const handleToggleColumn = (key: string, checked: boolean) => {
    const nextKeys = checked ? [...mergedVisibleKeys, key] : mergedVisibleKeys.filter((item) => item !== key);
    if (!isVisibleKeysControlled) {
      setInnerVisibleKeys(nextKeys);
    }
    onVisibleColumnKeysChange?.(nextKeys);
    onColumnVisibilityChange?.(nextKeys);
  };

  const settingPanelId = createTestId(scope, 'column-setting-panel');

  const settingOverlay = (
    <div
      id={settingPanelId}
      role="group"
      aria-label="列设置面板"
      className={styles.settingPanel}
      data-testid={createTestId(scope, 'column-setting')}
    >
      {columns.map((column) => (
        <Checkbox
          key={column.key}
          className={styles.settingItem}
          checked={mergedVisibleKeys.includes(column.key)}
          onChange={(event) => handleToggleColumn(column.key, event.target.checked)}
        >
          {column.title}
        </Checkbox>
      ))}
    </div>
  );

  const handleRefresh = React.useCallback(() => {
    onRefresh?.();
  }, [onRefresh]);

  const selectedRowsInControlledMode = React.useMemo(() => {
    if (!mergedSelectedRowKeys.length) return [] as T[];
    const recordMap = new Map<React.Key, T>();
    dataSource.forEach((record) => {
      recordMap.set(getRecordKey(record), record);
    });
    return mergedSelectedRowKeys
      .map((key) => recordMap.get(key))
      .filter((record): record is T => record !== undefined);
  }, [dataSource, getRecordKey, mergedSelectedRowKeys]);

  // In controlled mode, derive selectedRows from latest dataSource to keep
  // batch action context aligned with external state ownership.
  const selectedRowsForContext =
    rowSelection?.selectedRowKeys !== undefined ? selectedRowsInControlledMode : innerSelectedRows;

  const clearSelection = React.useCallback(() => {
    setInnerSelectedRowKeys([]);
    setInnerSelectedRows([]);
    // Fire rowSelection.onChange as a real clear event to keep controlled callers in sync.
    rowSelection?.onChange?.([], [], { type: 'none' } as Parameters<NonNullable<TableRowSelection<T>['onChange']>>[2]);
  }, [rowSelection]);

  const batchActionContext = React.useMemo<ProTableBatchActionContext<T>>(
    () => ({
      selectedRowKeys: mergedSelectedRowKeys,
      selectedRows: selectedRowsForContext,
      selectedCount: mergedSelectedRowKeys.length,
      hasSelection: mergedSelectedRowKeys.length > 0,
      clearSelection,
      refresh: handleRefresh,
    }),
    [clearSelection, handleRefresh, mergedSelectedRowKeys, selectedRowsForContext],
  );

  const mergedRowSelection = React.useMemo<TableRowSelection<T> | undefined>(() => {
    if (!rowSelection) return undefined;
    const originalOnChange = rowSelection.onChange;
    return {
      ...rowSelection,
      selectedRowKeys: mergedSelectedRowKeys,
      onChange: (
        selectedRowKeys: React.Key[],
        selectedRows: T[],
        info: Parameters<NonNullable<TableRowSelection<T>['onChange']>>[2],
      ) => {
        setInnerSelectedRowKeys(selectedRowKeys as React.Key[]);
        setInnerSelectedRows(selectedRows as T[]);
        originalOnChange?.(selectedRowKeys, selectedRows, info);
      },
    };
  }, [mergedSelectedRowKeys, rowSelection]);

  const handlePaginationChange: PaginationProps['onChange'] = (page, size) => {
    setCurrent(page);
    setPageSize(size);
    onPageChange?.(page, size);
  };

  const handleShowSizeChange: PaginationProps['onShowSizeChange'] = (page, size) => {
    setCurrent(page);
    setPageSize(size);
    onPageSizeChange?.(page, size);
  };

  const showPager = pagination !== false;
  const pager = pagination === false ? undefined : pagination;

  return (
    <section className={cx(styles.root, className)} data-testid={testId}>
      {search ? <div className={styles.search}>{search}</div> : null}

      <header className={styles.header}>
        <div>{headerExtra}</div>
        <div className={styles.tools} role="group" aria-label="表格工具栏">
          {batchActions?.map((action) => {
            const disabled =
              typeof action.disabled === 'function'
                ? action.disabled(batchActionContext)
                : Boolean(action.disabled);
            return (
              <ProButton
                key={action.key}
                type={action.type}
                danger={action.danger}
                loading={action.loading}
                disabled={disabled}
                onClick={() => action.onClick(batchActionContext)}
                dataTestid={createTestId(scope, `batch-action-${action.key}`)}
              >
                {action.label}
              </ProButton>
            );
          })}
          {toolbar}
          {showRefresh ? (
            <ProButton
              icon={<ReloadOutlined />}
              aria-label={typeof refreshText === 'string' ? refreshText : '刷新'}
              onClick={handleRefresh}
              dataTestid={createTestId(scope, 'refresh')}
            >
              {refreshText}
            </ProButton>
          ) : null}
          {showColumnSetting ? (
            <Dropdown open={columnSettingOpen} onOpenChange={setColumnSettingOpen} trigger={['click']} popupRender={() => settingOverlay}>
              <ProButton
                icon={<SettingOutlined />}
                aria-haspopup="dialog"
                aria-controls={settingPanelId}
                aria-expanded={columnSettingOpen}
                aria-label={typeof columnSettingText === 'string' ? columnSettingText : '列设置'}
                dataTestid={createTestId(scope, 'column-setting-trigger')}
              >
                {columnSettingText}
              </ProButton>
            </Dropdown>
          ) : null}
        </div>
      </header>

      <Table<T>
        {...rest}
        rowKey={rowKey}
        loading={loading}
        columns={visibleColumns}
        dataSource={dataSource}
        rowSelection={mergedRowSelection}
        pagination={false}
      />

      {showPager ? (
        <div className={styles.pagination}>
          <Pagination
            current={current}
            pageSize={pageSize}
            total={pager?.total ?? dataSource.length}
            pageSizeOptions={pager?.pageSizeOptions ?? [10, 25, 50, 100]}
            showSizeChanger={pager?.showSizeChanger ?? true}
            onChange={handlePaginationChange}
            onShowSizeChange={handleShowSizeChange}
          />
        </div>
      ) : null}
    </section>
  );
};

