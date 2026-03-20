import React from 'react';
import { Checkbox, Dropdown, Pagination, Table } from 'antd';
import type { PaginationProps, TableColumnsType, TableProps } from 'antd';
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

export interface ProTableProps<T extends object = Record<string, unknown>>
  extends Omit<TableProps<T>, 'columns' | 'dataSource' | 'pagination'> {
  columns: ProTableColumn<T>[];
  dataSource: T[];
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
  'data-testid'?: string;
}

export const ProTable = <T extends object = Record<string, unknown>>({
  columns,
  dataSource,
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
        (key): key is string =>
          typeof key === 'string' && allColumnKeysSet.has(key),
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
  const [innerVisibleKeys, setInnerVisibleKeys] = React.useState<string[]>(
    initialVisibleKeys,
  );
  const previousAllColumnKeysRef = React.useRef<string[]>(allColumnKeys);

  const mergedVisibleKeys = React.useMemo(() => {
    const sourceKeys = isVisibleKeysControlled
      ? visibleColumnKeys ?? []
      : innerVisibleKeys;
    return sourceKeys.filter((key) => allColumnKeysSet.has(key));
  }, [allColumnKeysSet, innerVisibleKeys, isVisibleKeysControlled, visibleColumnKeys]);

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
      window.localStorage.setItem(
        columnPersistenceKey,
        JSON.stringify(mergedVisibleKeys),
      );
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

  const handleToggleColumn = (key: string, checked: boolean) => {
    const nextKeys = checked
      ? [...mergedVisibleKeys, key]
      : mergedVisibleKeys.filter((item) => item !== key);
    if (!isVisibleKeysControlled) {
      setInnerVisibleKeys(nextKeys);
    }
    onVisibleColumnKeysChange?.(nextKeys);
    onColumnVisibilityChange?.(nextKeys);
  };

  const settingOverlay = (
    <div className={styles.settingPanel} data-testid={createTestId(scope, 'column-setting')}>
      {columns.map((column) => (
        <label key={column.key} className={styles.settingItem}>
          <span>{column.title}</span>
          <Checkbox
            checked={mergedVisibleKeys.includes(column.key)}
            onChange={(event) =>
              handleToggleColumn(column.key, event.target.checked)
            }
          />
        </label>
      ))}
    </div>
  );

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
        <div className={styles.tools}>
          {toolbar}
          {showRefresh ? (
            <ProButton
              icon={<ReloadOutlined />}
              onClick={() => onRefresh?.()}
              dataTestid={createTestId(scope, 'refresh')}
            >
              {refreshText}
            </ProButton>
          ) : null}
          {showColumnSetting ? (
            <Dropdown trigger={['click']} popupRender={() => settingOverlay}>
              <ProButton
                icon={<SettingOutlined />}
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
