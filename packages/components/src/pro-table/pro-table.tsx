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
  pagination?: false | ProTablePagination;
  headerExtra?: React.ReactNode;
  showRefresh?: boolean;
  showColumnSetting?: boolean;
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
  pagination = false,
  headerExtra,
  showRefresh = true,
  showColumnSetting = true,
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
  const testId = explicitTestId ?? createTestId(dataTestid ?? 'pro-table', 'table');
  const [current, setCurrent] = React.useState(pagination && pagination.current ? pagination.current : 1);
  const [pageSize, setPageSize] = React.useState(pagination && pagination.pageSize ? pagination.pageSize : 10);
  const defaultVisibleKeys = React.useMemo(() => columns.filter((col) => !col.hidden).map((col) => col.key), [columns]);
  const allColumnKeys = React.useMemo(() => columns.map((col) => col.key), [columns]);
  const [visibleKeys, setVisibleKeys] = React.useState<string[]>(defaultVisibleKeys);
  const previousAllColumnKeysRef = React.useRef<string[]>(allColumnKeys);

  React.useEffect(() => {
    setVisibleKeys((prevKeys) => {
      const allKeysSet = new Set(allColumnKeys);
      const previousAllKeysSet = new Set(previousAllColumnKeysRef.current);
      const nextKeys = prevKeys.filter((key) => allKeysSet.has(key));
      const nextKeysSet = new Set(nextKeys);

      defaultVisibleKeys.forEach((key) => {
        const isNewColumn = !previousAllKeysSet.has(key);
        if (isNewColumn && !nextKeysSet.has(key)) {
          nextKeys.push(key);
          nextKeysSet.add(key);
        }
      });

      if (nextKeys.length === prevKeys.length && nextKeys.every((key, index) => key === prevKeys[index])) {
        return prevKeys;
      }
      return nextKeys;
    });
    previousAllColumnKeysRef.current = allColumnKeys;
  }, [allColumnKeys, defaultVisibleKeys]);

  React.useEffect(() => {
    if (!pagination) return;
    if (pagination.current) setCurrent(pagination.current);
    if (pagination.pageSize) setPageSize(pagination.pageSize);
  }, [pagination]);

  const visibleColumns = React.useMemo<TableColumnsType<T>>(
    () =>
      columns
        .filter((item) => visibleKeys.includes(item.key))
        .map((item) => ({
          key: item.key,
          title: item.title,
          dataIndex: item.dataIndex,
          width: item.width,
          fixed: item.fixed,
          ellipsis: item.ellipsis,
          render: item.render as TableColumnsType<T>[number]['render'],
        })),
    [columns, visibleKeys],
  );

  const handleToggleColumn = (key: string, checked: boolean) => {
    const nextKeys = checked ? [...visibleKeys, key] : visibleKeys.filter((item) => item !== key);
    setVisibleKeys(nextKeys);
    onColumnVisibilityChange?.(nextKeys);
  };

  const settingOverlay = (
    <div className={styles.settingPanel} data-testid={createTestId(dataTestid ?? 'pro-table', 'column-setting')}>
      {columns.map((column) => (
        <label key={column.key} className={styles.settingItem}>
          <span>{column.title}</span>
          <Checkbox
            checked={visibleKeys.includes(column.key)}
            onChange={(event) => handleToggleColumn(column.key, event.target.checked)}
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
      <header className={styles.header}>
        <div>{headerExtra}</div>
        <div className={styles.tools}>
          {showRefresh ? (
            <ProButton
              icon={<ReloadOutlined />}
              onClick={() => onRefresh?.()}
              dataTestid={createTestId(dataTestid ?? 'pro-table', 'refresh')}
            >
              刷新
            </ProButton>
          ) : null}
          {showColumnSetting ? (
            <Dropdown trigger={['click']} popupRender={() => settingOverlay}>
              <ProButton
                icon={<SettingOutlined />}
                dataTestid={createTestId(dataTestid ?? 'pro-table', 'column-setting-trigger')}
              >
                列设置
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
