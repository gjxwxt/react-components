import React from 'react';
import { Checkbox, Dropdown, Pagination, Table } from 'antd';
import type { PaginationProps, TableColumnsType, TableProps } from 'antd';
import type { TableRowSelection } from 'antd/es/table/interface';
import { ReloadOutlined, SettingOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button';
import { useLocale } from '../locale/useLocale';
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

export interface ProTableProps<T extends object = Record<string, unknown>> extends Omit<
  TableProps<T>,
  'columns' | 'dataSource' | 'pagination' | 'data-testid'
> {
  /** 表格列配置 */
  columns: ProTableColumn<T>[];
  /** 表格数据源 */
  dataSource: T[];
  /** 批量操作按钮配置，当勾选表格行时在工具栏显示 */
  batchActions?: ProTableBatchAction<T>[];
  /** 当前可见的列 Key 集合（受控模式） */
  visibleColumnKeys?: string[];
  /** 默认可见的列 Key 集合（非受控模式） */
  defaultVisibleColumnKeys?: string[];
  /** 可见列发生变化时的回调 */
  onVisibleColumnKeysChange?: (visibleKeys: string[]) => void;
  /** 分页配置，传 false 隐藏分页 */
  pagination?: false | ProTablePagination;
  /** 左侧搜索/筛选区域的 React 节点 */
  search?: React.ReactNode;
  /** 标题右侧的额外内容区 */
  headerExtra?: React.ReactNode;
  /** 右侧工具栏区域的自定义 React 节点 */
  toolbar?: React.ReactNode;
  /** 是否显示默认的“刷新”按钮 */
  showRefresh?: boolean;
  /** 是否显示默认的“列设置”按钮 */
  showColumnSetting?: boolean;
  /** 自定义“刷新”按钮的文案或提示 */
  refreshText?: React.ReactNode;
  /** 自定义“列设置”按钮的文案或提示 */
  columnSettingText?: React.ReactNode;
  /** 列设置持久化存储的唯一 Key，配合 localStorage 使用 */
  columnPersistenceKey?: string;
  /** 点击“刷新”按钮的回调 */
  onRefresh?: () => void;
  /** 页码发生变化时的回调 */
  onPageChange?: (page: number, pageSize: number) => void;
  /** 每页条数发生变化时的回调 */
  onPageSizeChange?: (page: number, pageSize: number) => void;
  /** 可见列发生改变时的回调（推荐使用 onVisibleColumnKeysChange） */
  onColumnVisibilityChange?: (visibleKeys: string[]) => void;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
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
  refreshText,
  columnSettingText,
  columnPersistenceKey,
  onRefresh,
  onPageChange,
  onPageSizeChange,
  onColumnVisibilityChange,
  rowKey = 'id',
  loading = false,
  dataTestid,
  ['data-testid']: explicitDataTestid,
  className,
  rowSelection,
  ...rest
}: ProTableProps<T>) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('ProTable');
  const mergedRefreshText = refreshText ?? locale.refreshText;
  const mergedColumnSettingText = columnSettingText ?? locale.columnSettingText;
  const scope = dataTestid ?? 'pro-table';
  // 对齐组件库统一约定：显式 data-testid 优先，其次才是 dataTestid scope 派生值。
  const testId = explicitDataTestid ?? createTestId(scope, 'table');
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
  const [columnSettingOpen, setColumnSettingOpen] = React.useState(false);
  const previousAllColumnKeysRef = React.useRef<string[]>(allColumnKeys);
  const normalizeVisibleKeys = React.useCallback(
    (keys: string[]) => allColumnKeys.filter((key) => keys.includes(key)),
    [allColumnKeys],
  );

  const mergedVisibleKeys = React.useMemo(() => {
    const sourceKeys = isVisibleKeysControlled ? (visibleColumnKeys ?? []) : innerVisibleKeys;
    return normalizeVisibleKeys(sourceKeys.filter((key) => allColumnKeysSet.has(key)));
  }, [
    allColumnKeysSet,
    innerVisibleKeys,
    isVisibleKeysControlled,
    normalizeVisibleKeys,
    visibleColumnKeys,
  ]);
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
  const currentRecordMap = React.useMemo(() => {
    const recordMap = new Map<React.Key, T>();
    dataSource.forEach((record) => {
      recordMap.set(getRecordKey(record), record);
    });
    return recordMap;
  }, [dataSource, getRecordKey]);

  const handleToggleColumn = (key: string, checked: boolean) => {
    if (!checked && mergedVisibleKeys.length === 1 && mergedVisibleKeys.includes(key)) {
      return;
    }

    const nextKeys = normalizeVisibleKeys(
      checked ? [...mergedVisibleKeys, key] : mergedVisibleKeys.filter((item) => item !== key),
    );
    if (!isVisibleKeysControlled) {
      setInnerVisibleKeys(nextKeys);
    }
    setColumnSettingOpen(false);
    onVisibleColumnKeysChange?.(nextKeys);
    onColumnVisibilityChange?.(nextKeys);
  };

  const settingPanelId = createTestId(scope, 'column-setting-panel');

  const settingOverlay = (
    <div
      id={settingPanelId}
      role="group"
      aria-label={locale.columnSettingPanelLabel}
      className={styles.settingPanel}
      data-testid={createTestId(scope, 'column-setting')}
    >
      {columns.map((column) => (
        <Checkbox
          key={column.key}
          className={styles.settingItem}
          checked={mergedVisibleKeys.includes(column.key)}
          disabled={mergedVisibleKeys.length === 1 && mergedVisibleKeys.includes(column.key)}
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

  const selectedRowKeysForContext = React.useMemo(
    () => mergedSelectedRowKeys.filter((key) => currentRecordMap.has(key)),
    [currentRecordMap, mergedSelectedRowKeys],
  );
  const selectedRowsForContext = React.useMemo(() => {
    if (!selectedRowKeysForContext.length) return [] as T[];
    return selectedRowKeysForContext
      .map((key) => currentRecordMap.get(key))
      .filter((record): record is T => record !== undefined);
  }, [currentRecordMap, selectedRowKeysForContext]);

  const clearSelection = React.useCallback(() => {
    setInnerSelectedRowKeys([]);
    // Fire rowSelection.onChange as a real clear event to keep controlled callers in sync.
    rowSelection?.onChange?.([], [], { type: 'none' } as Parameters<
      NonNullable<TableRowSelection<T>['onChange']>
    >[2]);
  }, [rowSelection]);

  React.useEffect(() => {
    if (!rowSelection || rowSelection.selectedRowKeys !== undefined) {
      return;
    }

    const nextSelectedRowKeys = selectedRowKeysForContext;
    const keysChanged =
      nextSelectedRowKeys.length !== innerSelectedRowKeys.length ||
      nextSelectedRowKeys.some((key, index) => key !== innerSelectedRowKeys[index]);

    if (!keysChanged) {
      return;
    }

    setInnerSelectedRowKeys(nextSelectedRowKeys);
    rowSelection.onChange?.(nextSelectedRowKeys, selectedRowsForContext, {
      type: 'none',
    } as Parameters<NonNullable<TableRowSelection<T>['onChange']>>[2]);
  }, [innerSelectedRowKeys, rowSelection, selectedRowKeysForContext, selectedRowsForContext]);

  const batchActionContext = React.useMemo<ProTableBatchActionContext<T>>(
    () => ({
      selectedRowKeys: selectedRowKeysForContext,
      selectedRows: selectedRowsForContext,
      selectedCount: selectedRowKeysForContext.length,
      hasSelection: selectedRowKeysForContext.length > 0,
      clearSelection,
      refresh: handleRefresh,
    }),
    [clearSelection, handleRefresh, selectedRowKeysForContext, selectedRowsForContext],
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
    <section className={cx('cvicse-pro-table', styles.root, className)} data-testid={testId}>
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
              aria-label={
                typeof mergedRefreshText === 'string' ? mergedRefreshText : locale.refreshText
              }
              onClick={handleRefresh}
              dataTestid={createTestId(scope, 'refresh')}
            >
              {mergedRefreshText}
            </ProButton>
          ) : null}
          {showColumnSetting ? (
            <Dropdown
              open={columnSettingOpen}
              onOpenChange={setColumnSettingOpen}
              trigger={['click']}
              popupRender={() => settingOverlay}
            >
              <ProButton
                icon={<SettingOutlined />}
                aria-haspopup="dialog"
                aria-controls={settingPanelId}
                aria-expanded={columnSettingOpen}
                aria-label={
                  typeof mergedColumnSettingText === 'string'
                    ? mergedColumnSettingText
                    : locale.columnSettingText
                }
                dataTestid={createTestId(scope, 'column-setting-trigger')}
              >
                {mergedColumnSettingText}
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
        <div className={cx('cvicse-pro-table-pagination', styles.pagination)}>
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
