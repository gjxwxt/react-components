import React from 'react';
import { Checkbox, Dropdown, Pagination, Table } from 'antd';
import type { PaginationProps, TableColumnsType, TablePaginationConfig, TableProps } from 'antd';
import type { ColumnType } from 'antd/es/table';
import type { TableRowSelection } from 'antd/es/table/interface';
import {
  ColumnHeightOutlined,
  FullscreenExitOutlined,
  FullscreenOutlined,
  ReloadOutlined,
  SettingOutlined,
} from '@ant-design/icons';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button/index.js';
import { useLocale } from '../locale/useLocale.js';
import noDataIllustration from '../assets/illustrations/pro-table/no-data.svg';
import {
  SearchForm,
  type SearchFormActionMeta,
  type SearchFormField,
  type SearchFormProps,
} from '../search-form/index.js';
import { safeGetStorageItem, safeSetStorageItem } from '../shared/runtime.js';
import { useStyles } from './style/index.js';

export interface ProTableColumn<T extends object = Record<string, unknown>> extends Omit<
  ColumnType<T>,
  'key' | 'dataIndex' | 'render' | 'ellipsis'
> {
  key: string;
  dataIndex?: string;
  hidden?: boolean;
  ellipsis?: ColumnType<T>['ellipsis'];
  search?: boolean | ProTableColumnSearchConfig;
  render?: (value: unknown, record: T, index: number) => React.ReactNode;
  children?: ProTableColumn<T>[];
}

export type ProTablePagination = TablePaginationConfig;

export type ProTableSelectionPayload = {
  selectedRowKey: React.Key;
  [key: string]: unknown;
};

export interface ProTableBatchActionContext {
  selectedRowKeys: React.Key[];
  selectedPayloads: ProTableSelectionPayload[];
  selectedCount: number;
  hasSelection: boolean;
  clearSelection: () => void;
  refresh: () => void;
}

export interface ProTableBatchAction {
  key: string;
  label: React.ReactNode;
  type?: 'primary' | 'dashed' | 'link' | 'text' | 'default';
  danger?: boolean;
  loading?: boolean;
  disabled?: boolean | ((context: ProTableBatchActionContext) => boolean);
  onClick: (context: ProTableBatchActionContext) => void;
}

export type ProTableSize = 'small' | 'middle' | 'large';

export interface ProTableRequestResult<T extends object = Record<string, unknown>> {
  data: T[];
  total?: number;
  success?: boolean;
}

export type ProTableRequest<T extends object = Record<string, unknown>> = (
  params: { current: number; pageSize: number } & Record<string, unknown>,
) => Promise<ProTableRequestResult<T>>;

export interface ProTableToolbarOptions {
  reload?: boolean;
  setting?: boolean;
  density?: boolean;
  fullScreen?: boolean;
}

export interface ProTableColumnPersistenceStorage {
  getItem?: (key: string) => string | null | undefined;
  setItem?: (key: string, value: string) => void;
}

export interface ProTableColumnPersistenceConfig {
  key?: string;
  storage?: ProTableColumnPersistenceStorage;
}

export interface ProTableActionRef {
  reload: () => Promise<void>;
  reset: () => Promise<void>;
  clearSelected: () => void;
}

export interface ProTableSearchFormConfig extends Omit<
  SearchFormProps,
  'fields' | 'onSearch' | 'onReset' | 'dataTestid' | 'data-testid'
> {
  fields?: SearchFormField[];
  onSearch?: (values: Record<string, unknown>, meta: SearchFormActionMeta) => void;
  onReset?: (values: Record<string, unknown>, meta: SearchFormActionMeta) => void;
}

export interface ProTableColumnSearchConfig extends Omit<
  Partial<SearchFormField>,
  'name' | 'label'
> {
  name?: string;
  label?: string;
  order?: number;
  transform?: (value: unknown, values: Record<string, unknown>) => Record<string, unknown>;
}

export interface ProTableProps<T extends object = Record<string, unknown>> extends Omit<
  TableProps<T>,
  'columns' | 'dataSource' | 'pagination' | 'data-testid'
> {
  /** 表格列配置 */
  columns: ProTableColumn<T>[];
  /** 表格数据源 */
  dataSource?: T[];
  /** 批量操作按钮配置，当勾选表格行时在工具栏显示 */
  batchActions?: ProTableBatchAction[];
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
  /**
   * 内置 SearchForm 快捷配置。
   *
   * 适用于简单列表页的快速接入，查询状态由 ProTable 内部自动托管。
   *
   * ⚠️ **推荐路径**：对于需要精细控制查询状态、分页联动或复杂业务编排的场景，
   * 建议使用独立 `SearchForm` + 页面容器管理的组合模式。
   * 该模式下 ProTable 只消费数据，不持有查询状态，职责更清晰。
   *
   * 参考：`docs/template/search-form-pro-table-template.md`
   */
  searchForm?: false | ProTableSearchFormConfig;
  /** 标题右侧的额外内容区 */
  headerExtra?: React.ReactNode;
  /** 右侧工具栏区域的自定义 React 节点 */
  toolbar?: React.ReactNode;
  /** 工具栏默认能力配置（刷新/列设置/密度/全屏） */
  options?: false | ProTableToolbarOptions;
  /** 是否显示默认的“刷新”按钮 */
  showRefresh?: boolean;
  /** 是否显示默认的“列设置”按钮 */
  showColumnSetting?: boolean;
  /** 自定义“刷新”按钮的文案或提示 */
  refreshText?: React.ReactNode;
  /** 自定义“列设置”按钮的文案或提示 */
  columnSettingText?: React.ReactNode;
  /** 列设置持久化存储的唯一 Key，默认配合内置 localStorage adapter 使用 */
  columnPersistenceKey?: string;
  /** 列设置持久化策略，可接管 storage 并覆盖 persistence key */
  columnPersistence?: ProTableColumnPersistenceConfig;
  /** 点击“刷新”按钮的回调 */
  onRefresh?: () => void;
  /** 远程数据请求函数 */
  request?: ProTableRequest<T>;
  /** 远程请求附加参数，会与 current/pageSize 合并后传入 request */
  params?: Record<string, unknown>;
  /** 开启后不会自动请求，需通过 actionRef.reload 手动触发首次加载 */
  manualRequest?: boolean;
  /** 远程请求失败回调 */
  onRequestError?: (error: unknown) => void;
  /** 暴露表格动作引用，支持 reload/reset/clearSelected */
  actionRef?: React.MutableRefObject<ProTableActionRef | undefined>;
  /** 勾选时除 selectedRowKeys 外需要缓存到批量上下文中的字段列表 */
  selectionPayloadKeys?: Array<Extract<keyof T, string>>;
  /** 是否显示选中提示栏（仅 rowSelection 生效） */
  showSelectionAlert?: boolean;
  /** 表格密度变化回调 */
  onTableSizeChange?: (size: ProTableSize) => void;
  /** 页码发生变化时的回调 */
  onPageChange?: (page: number, pageSize: number) => void;
  /** 每页条数发生变化时的回调 */
  onPageSizeChange?: (page: number, pageSize: number) => void;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

const flattenColumns = <T extends object = Record<string, unknown>>(
  items: ProTableColumn<T>[],
): ProTableColumn<T>[] =>
  items.flatMap((item) => [item, ...(item.children ? flattenColumns(item.children) : [])]);

const normalizeSearchValues = <T extends object = Record<string, unknown>>(
  values: Record<string, unknown>,
  columns: ProTableColumn<T>[],
) => {
  const mergedValues = { ...values };

  flattenColumns(columns).forEach((column) => {
    if (!column.search || column.search === true || !column.search.transform) {
      return;
    }

    const searchFieldName = column.search.name ?? String(column.dataIndex ?? column.key);
    const transformed = column.search.transform(mergedValues[searchFieldName], mergedValues);
    Object.assign(mergedValues, transformed);
  });

  return mergedValues;
};

export const ProTable = <T extends object = Record<string, unknown>>({
  columns,
  dataSource = [],
  batchActions,
  visibleColumnKeys,
  defaultVisibleColumnKeys,
  onVisibleColumnKeysChange,
  pagination = false,
  search,
  searchForm = false,
  headerExtra,
  toolbar,
  options,
  showRefresh = true,
  showColumnSetting = true,
  refreshText,
  columnSettingText,
  columnPersistenceKey,
  columnPersistence,
  onRefresh,
  request,
  params,
  manualRequest = false,
  onRequestError,
  actionRef,
  selectionPayloadKeys,
  showSelectionAlert = true,
  onTableSizeChange,
  onPageChange,
  onPageSizeChange,
  rowKey = 'id',
  locale: tableLocale,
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
  const resolvedSearchForm = searchForm || undefined;
  const mergedOptions = React.useMemo(
    () =>
      options === false
        ? { reload: false, setting: false, density: false, fullScreen: false }
        : {
            reload: options?.reload ?? showRefresh,
            setting: options?.setting ?? showColumnSetting,
            density: options?.density ?? false,
            fullScreen: options?.fullScreen ?? false,
          },
    [options, showColumnSetting, showRefresh],
  );
  // 对齐组件库统一约定：显式 data-testid 优先，其次才是 dataTestid scope 派生值。
  const testId = explicitDataTestid ?? createTestId(scope, 'table');
  const [current, setCurrent] = React.useState(
    pagination && pagination.current ? pagination.current : 1,
  );
  const [pageSize, setPageSize] = React.useState(
    pagination && pagination.pageSize ? pagination.pageSize : 10,
  );
  const [innerTableSize, setInnerTableSize] = React.useState<ProTableSize>('middle');
  const [isFullScreen, setIsFullScreen] = React.useState(false);
  const [requestDataSource, setRequestDataSource] = React.useState<T[]>([]);
  const [requestTotal, setRequestTotal] = React.useState<number | undefined>(undefined);
  const [requestLoading, setRequestLoading] = React.useState(false);
  const [searchFormValues, setSearchFormValues] = React.useState<Record<string, unknown>>(() =>
    resolvedSearchForm?.initialValues
      ? (resolvedSearchForm.initialValues as Record<string, unknown>)
      : {},
  );
  const hasManualTriggeredRef = React.useRef(false);
  const requestIdRef = React.useRef(0);
  const requestSelectionPayloadCacheRef = React.useRef(
    new Map<React.Key, ProTableSelectionPayload>(),
  );
  const flatColumns = React.useMemo(() => flattenColumns(columns), [columns]);
  const allColumnKeys = React.useMemo(() => columns.map((col) => col.key), [columns]);
  const searchFieldsFromColumns = React.useMemo<SearchFormField[]>(() => {
    return flatColumns
      .filter((column) => Boolean(column.search) && !column.hidden)
      .map((column) => {
        const searchConfig = column.search && column.search !== true ? column.search : undefined;
        const searchFieldConfig = { ...(searchConfig ?? {}) };
        delete searchFieldConfig.order;
        delete searchFieldConfig.transform;
        const searchFieldName = searchConfig?.name ?? String(column.dataIndex ?? column.key);
        const defaultLabel =
          typeof column.title === 'string' || typeof column.title === 'number'
            ? String(column.title)
            : searchFieldName;

        return {
          type: searchFieldConfig.type ?? 'text',
          label: searchFieldConfig.label ?? defaultLabel,
          name: searchFieldName,
          ...searchFieldConfig,
        } as SearchFormField;
      })
      .sort((prevField, nextField) => {
        const prevColumn = flatColumns.find((column) => {
          const searchConfig = column.search && column.search !== true ? column.search : undefined;
          return (
            Boolean(column.search) &&
            (searchConfig?.name ?? String(column.dataIndex ?? column.key)) === prevField.name
          );
        });
        const nextColumn = flatColumns.find((column) => {
          const searchConfig = column.search && column.search !== true ? column.search : undefined;
          return (
            Boolean(column.search) &&
            (searchConfig?.name ?? String(column.dataIndex ?? column.key)) === nextField.name
          );
        });
        const prevOrder =
          prevColumn?.search &&
          prevColumn.search !== true &&
          typeof prevColumn.search.order === 'number'
            ? prevColumn.search.order
            : Number.MAX_SAFE_INTEGER;
        const nextOrder =
          nextColumn?.search &&
          nextColumn.search !== true &&
          typeof nextColumn.search.order === 'number'
            ? nextColumn.search.order
            : Number.MAX_SAFE_INTEGER;

        return prevOrder - nextOrder;
      });
  }, [flatColumns]);
  const mergedSearchFields = React.useMemo(() => {
    const explicitFields = resolvedSearchForm?.fields ?? [];
    if (!searchFieldsFromColumns.length) {
      return explicitFields;
    }

    const fieldMap = new Map<string, SearchFormField>();
    searchFieldsFromColumns.forEach((field) => fieldMap.set(field.name, field));
    explicitFields.forEach((field) => fieldMap.set(field.name, field));
    return Array.from(fieldMap.values());
  }, [resolvedSearchForm?.fields, searchFieldsFromColumns]);
  const resolvedBuiltInSearchForm = React.useMemo(() => {
    if (!mergedSearchFields.length && !resolvedSearchForm) {
      return undefined;
    }

    return {
      ...(resolvedSearchForm ?? {}),
      fields: mergedSearchFields,
    } satisfies ProTableSearchFormConfig;
  }, [mergedSearchFields, resolvedSearchForm]);
  const allColumnKeysSet = React.useMemo(() => new Set(allColumnKeys), [allColumnKeys]);
  const computedDefaultVisibleKeys = React.useMemo(
    () => columns.filter((col) => !col.hidden).map((col) => col.key),
    [columns],
  );
  const resolvedColumnPersistenceKey = columnPersistence?.key ?? columnPersistenceKey;
  const resolvedColumnPersistenceStorage = React.useMemo<ProTableColumnPersistenceStorage>(
    () => ({
      getItem: columnPersistence?.storage?.getItem ?? safeGetStorageItem,
      setItem:
        columnPersistence?.storage?.setItem ??
        ((key, value) => void safeSetStorageItem(key, value)),
    }),
    [columnPersistence?.storage],
  );
  const normalizedDefaultVisibleKeys = React.useMemo(() => {
    const source = defaultVisibleColumnKeys ?? computedDefaultVisibleKeys;
    return source.filter((key) => allColumnKeysSet.has(key));
  }, [allColumnKeysSet, computedDefaultVisibleKeys, defaultVisibleColumnKeys]);

  const isVisibleKeysControlled = visibleColumnKeys !== undefined;
  const persistedVisibleKeys = React.useMemo(() => {
    if (!resolvedColumnPersistenceKey) return undefined;
    try {
      const raw = resolvedColumnPersistenceStorage.getItem?.(resolvedColumnPersistenceKey);
      if (!raw) return undefined;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return undefined;
      return parsed.filter(
        (key): key is string => typeof key === 'string' && allColumnKeysSet.has(key),
      );
    } catch {
      return undefined;
    }
  }, [allColumnKeysSet, resolvedColumnPersistenceKey, resolvedColumnPersistenceStorage]);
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
    if (!resolvedColumnPersistenceKey) return;
    try {
      resolvedColumnPersistenceStorage.setItem?.(
        resolvedColumnPersistenceKey,
        JSON.stringify(mergedVisibleKeys),
      );
    } catch {
      // ignore storage errors
    }
  }, [mergedVisibleKeys, resolvedColumnPersistenceKey, resolvedColumnPersistenceStorage]);

  React.useEffect(() => {
    if (!resolvedBuiltInSearchForm?.initialValues) return;

    setSearchFormValues((prevValues) => {
      if (Object.keys(prevValues).length > 0) {
        return prevValues;
      }

      return resolvedBuiltInSearchForm.initialValues as Record<string, unknown>;
    });
  }, [resolvedBuiltInSearchForm]);

  const requestParamKey = React.useMemo(() => {
    try {
      return JSON.stringify({
        params: params ?? {},
        search: searchFormValues,
      });
    } catch {
      return '__invalid_params__';
    }
  }, [params, searchFormValues]);

  const runRequest = React.useCallback(
    async (nextPage: number = current, nextPageSize: number = pageSize) => {
      if (!request) return;

      const nextRequestId = requestIdRef.current + 1;
      requestIdRef.current = nextRequestId;
      setRequestLoading(true);

      try {
        const result = await request({
          current: nextPage,
          pageSize: nextPageSize,
          ...(params ?? {}),
          ...searchFormValues,
        });

        if (requestIdRef.current !== nextRequestId) return;
        if (result?.success === false) {
          setRequestDataSource([]);
          setRequestTotal(0);
          return;
        }

        setRequestDataSource(result?.data ?? []);
        setRequestTotal(typeof result?.total === 'number' ? result.total : undefined);
      } catch (error) {
        if (requestIdRef.current !== nextRequestId) return;
        onRequestError?.(error);
      } finally {
        if (requestIdRef.current === nextRequestId) {
          setRequestLoading(false);
        }
      }
    },
    [current, onRequestError, pageSize, params, request, searchFormValues],
  );

  React.useEffect(() => {
    if (!request) return;
    if (manualRequest && !hasManualTriggeredRef.current) return;
    void runRequest();
  }, [manualRequest, request, requestParamKey, runRequest]);

  const rawDataSource = request ? requestDataSource : dataSource;
  const mergedTotal = request
    ? (requestTotal ?? requestDataSource.length)
    : pagination === false
      ? dataSource.length
      : (pagination.total ?? dataSource.length);
  const mergedLoading = request ? requestLoading || Boolean(loading) : loading;
  const controlledTableSize = rest.size as ProTableSize | undefined;
  const mergedTableSize = controlledTableSize ?? innerTableSize;
  const shouldCollectSelectionPayloads = Boolean(selectionPayloadKeys?.length);
  const maxPage = pagination === false ? 1 : Math.max(1, Math.ceil(mergedTotal / pageSize));
  const safeCurrent = pagination === false ? current : Math.min(current, maxPage);

  React.useEffect(() => {
    if (pagination === false) return;
    if (current === safeCurrent) return;
    setCurrent(safeCurrent);
  }, [current, pagination, safeCurrent]);

  const mergedDataSource = React.useMemo(() => {
    if (request || pagination === false) {
      return rawDataSource;
    }

    const start = (safeCurrent - 1) * pageSize;
    return rawDataSource.slice(start, start + pageSize);
  }, [pageSize, pagination, rawDataSource, request, safeCurrent]);

  const getRecordKey = React.useCallback(
    (record: T): React.Key => {
      if (typeof rowKey === 'function') {
        return rowKey(record);
      }
      return (record as Record<string, unknown>)[rowKey as string] as React.Key;
    },
    [rowKey],
  );
  const createSelectionPayload = React.useCallback(
    (record: T): ProTableSelectionPayload => {
      const nextPayload: ProTableSelectionPayload = {
        selectedRowKey: getRecordKey(record),
      };

      (selectionPayloadKeys ?? []).forEach((fieldKey) => {
        nextPayload[fieldKey] = (record as Record<string, unknown>)[fieldKey];
      });

      return nextPayload;
    },
    [getRecordKey, selectionPayloadKeys],
  );
  React.useEffect(() => {
    if (!request || !shouldCollectSelectionPayloads) return;

    rawDataSource.forEach((record) => {
      requestSelectionPayloadCacheRef.current.set(
        getRecordKey(record),
        createSelectionPayload(record),
      );
    });
  }, [
    createSelectionPayload,
    getRecordKey,
    rawDataSource,
    request,
    shouldCollectSelectionPayloads,
  ]);
  const visibleColumns = React.useMemo<TableColumnsType<T>>(() => {
    const mapColumns = (items: ProTableColumn<T>[]): TableColumnsType<T> =>
      items
        .filter((item) => mergedVisibleKeys.includes(item.key))
        .map((item) => ({
          ...item,
          key: item.key,
          children: item.children ? mapColumns(item.children) : undefined,
          render: item.render as TableColumnsType<T>[number]['render'],
        }));

    return mapColumns(columns);
  }, [columns, mergedVisibleKeys]);

  const currentRecordMap = React.useMemo(() => {
    const recordMap = new Map<React.Key, T>();
    mergedDataSource.forEach((record) => {
      recordMap.set(getRecordKey(record), record);
    });
    return recordMap;
  }, [getRecordKey, mergedDataSource]);
  const allLocalRecordMap = React.useMemo(() => {
    if (request) return undefined;

    const recordMap = new Map<React.Key, T>();
    dataSource.forEach((record) => {
      recordMap.set(getRecordKey(record), record);
    });
    return recordMap;
  }, [dataSource, getRecordKey, request]);
  const allLocalSelectionPayloadMap = React.useMemo(() => {
    if (request || !shouldCollectSelectionPayloads) return undefined;

    const payloadMap = new Map<React.Key, ProTableSelectionPayload>();
    dataSource.forEach((record) => {
      payloadMap.set(getRecordKey(record), createSelectionPayload(record));
    });
    return payloadMap;
  }, [createSelectionPayload, dataSource, getRecordKey, request, shouldCollectSelectionPayloads]);
  const selectionPayloadMap = React.useMemo(() => {
    if (!shouldCollectSelectionPayloads) {
      return new Map<React.Key, ProTableSelectionPayload>();
    }

    if (!request) {
      return allLocalSelectionPayloadMap ?? new Map<React.Key, ProTableSelectionPayload>();
    }

    return new Map(requestSelectionPayloadCacheRef.current);
  }, [allLocalSelectionPayloadMap, request, shouldCollectSelectionPayloads]);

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

  const densityItems = React.useMemo(
    () => [
      { key: 'large', label: locale.densityLargeText },
      { key: 'middle', label: locale.densityMiddleText },
      { key: 'small', label: locale.densitySmallText },
    ],
    [locale.densityLargeText, locale.densityMiddleText, locale.densitySmallText],
  );

  const handleRefresh = React.useCallback(() => {
    if (request) {
      hasManualTriggeredRef.current = true;
      void runRequest();
    }
    onRefresh?.();
  }, [onRefresh, request, runRequest]);

  const selectedPayloadsForContext = React.useMemo(() => {
    if (!shouldCollectSelectionPayloads || !mergedSelectedRowKeys.length) {
      return [] as ProTableSelectionPayload[];
    }

    return mergedSelectedRowKeys
      .map((key) => selectionPayloadMap.get(key))
      .filter((payload): payload is ProTableSelectionPayload => payload !== undefined);
  }, [mergedSelectedRowKeys, selectionPayloadMap, shouldCollectSelectionPayloads]);

  const clearSelection = React.useCallback(() => {
    setInnerSelectedRowKeys([]);
    // Fire rowSelection.onChange as a real clear event to keep controlled callers in sync.
    rowSelection?.onChange?.([], [], { type: 'none' } as Parameters<
      NonNullable<TableRowSelection<T>['onChange']>
    >[2]);
  }, [rowSelection]);

  React.useEffect(() => {
    if (!actionRef) return undefined;

    actionRef.current = {
      reload: async () => {
        hasManualTriggeredRef.current = true;
        await runRequest();
      },
      reset: async () => {
        hasManualTriggeredRef.current = true;
        setCurrent(1);
        await runRequest(1, pageSize);
      },
      clearSelected: clearSelection,
    };

    return () => {
      actionRef.current = undefined;
    };
  }, [actionRef, clearSelection, pageSize, runRequest]);

  React.useEffect(() => {
    if (
      !rowSelection ||
      rowSelection.selectedRowKeys !== undefined ||
      rowSelection.preserveSelectedRowKeys
    ) {
      return;
    }

    const pruneSource = request ? currentRecordMap : (allLocalRecordMap ?? currentRecordMap);
    const nextSelectedRowKeys = mergedSelectedRowKeys.filter((key) => pruneSource.has(key));
    const keysChanged =
      nextSelectedRowKeys.length !== innerSelectedRowKeys.length ||
      nextSelectedRowKeys.some((key, index) => key !== innerSelectedRowKeys[index]);

    if (!keysChanged) {
      return;
    }

    const nextSelectedRecordMap = request
      ? currentRecordMap
      : (allLocalRecordMap ?? currentRecordMap);
    const nextSelectedRows = nextSelectedRowKeys
      .map((key) => nextSelectedRecordMap.get(key))
      .filter((record): record is T => record !== undefined);
    setInnerSelectedRowKeys(nextSelectedRowKeys);
    rowSelection.onChange?.(nextSelectedRowKeys, nextSelectedRows, {
      type: 'none',
    } as Parameters<NonNullable<TableRowSelection<T>['onChange']>>[2]);
  }, [
    allLocalRecordMap,
    currentRecordMap,
    innerSelectedRowKeys,
    mergedSelectedRowKeys,
    request,
    rowSelection,
  ]);

  const batchActionContext = React.useMemo<ProTableBatchActionContext>(
    () => ({
      selectedRowKeys: mergedSelectedRowKeys,
      selectedPayloads: selectedPayloadsForContext,
      selectedCount: mergedSelectedRowKeys.length,
      hasSelection: mergedSelectedRowKeys.length > 0,
      clearSelection,
      refresh: handleRefresh,
    }),
    [clearSelection, handleRefresh, mergedSelectedRowKeys, selectedPayloadsForContext],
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
    if (request) {
      hasManualTriggeredRef.current = true;
    }
    setCurrent(page);
    setPageSize(size);
    onPageChange?.(page, size);
  };

  const handleShowSizeChange: PaginationProps['onShowSizeChange'] = (page, size) => {
    if (request) {
      hasManualTriggeredRef.current = true;
    }
    setCurrent(page);
    setPageSize(size);
    onPageSizeChange?.(page, size);
  };

  const handleDensityChange = React.useCallback(
    ({ key }: { key: string }) => {
      const nextSize = key as ProTableSize;
      setInnerTableSize(nextSize);
      onTableSizeChange?.(nextSize);
    },
    [onTableSizeChange],
  );

  const showPager = pagination !== false;
  const pager = pagination === false ? undefined : pagination;
  const handleSearchFormSubmit = React.useCallback(
    (values: Record<string, unknown>, meta: SearchFormActionMeta) => {
      const normalizedValues = normalizeSearchValues(values, columns);
      setSearchFormValues(normalizedValues);
      if (request) {
        hasManualTriggeredRef.current = true;
      }
      if (meta.resetPage) {
        setCurrent(1);
      }
      resolvedBuiltInSearchForm?.onSearch?.(normalizedValues, meta);
    },
    [columns, request, resolvedBuiltInSearchForm],
  );
  const handleSearchFormReset = React.useCallback(
    (values: Record<string, unknown>, meta: SearchFormActionMeta) => {
      const normalizedValues = normalizeSearchValues(values, columns);
      setSearchFormValues(normalizedValues);
      if (request) {
        hasManualTriggeredRef.current = true;
      }
      if (meta.resetPage) {
        setCurrent(1);
      }
      resolvedBuiltInSearchForm?.onReset?.(normalizedValues, meta);
    },
    [columns, request, resolvedBuiltInSearchForm],
  );

  const defaultEmptyContent = React.useMemo(
    () => (
      <div className={styles.empty} data-testid={createTestId(scope, 'empty-state')}>
        <img
          src={noDataIllustration}
          alt=""
          aria-hidden="true"
          className={styles.emptyIllustration}
          data-testid={createTestId(scope, 'empty-illustration')}
        />
        <span className={styles.emptyText}>{locale.emptyText}</span>
      </div>
    ),
    [locale.emptyText, scope, styles.empty, styles.emptyIllustration, styles.emptyText],
  );

  const mergedTableLocale = React.useMemo(
    () => ({
      ...tableLocale,
      emptyText: tableLocale?.emptyText ?? defaultEmptyContent,
    }),
    [defaultEmptyContent, tableLocale],
  );

  return (
    <section
      className={cx('cvicse-pro-table', styles.root, isFullScreen && styles.fullScreen, className)}
      data-testid={testId}
    >
      {resolvedBuiltInSearchForm ? (
        <div className={styles.search}>
          <SearchForm
            {...resolvedBuiltInSearchForm}
            onSearch={handleSearchFormSubmit}
            onReset={handleSearchFormReset}
            dataTestid={createTestId(scope, 'search-form')}
          />
          {search}
        </div>
      ) : search ? (
        <div className={styles.search}>{search}</div>
      ) : null}

      <header className={styles.header}>
        <div>{headerExtra}</div>
        <div className={styles.tools} role="group" aria-label={locale.toolbarLabel}>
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
          {mergedOptions.reload ? (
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
          {mergedOptions.density ? (
            <Dropdown
              trigger={['click']}
              menu={{
                items: densityItems,
                selectedKeys: [mergedTableSize],
                onClick: handleDensityChange,
              }}
            >
              <ProButton
                icon={<ColumnHeightOutlined />}
                aria-label={locale.densityText}
                dataTestid={createTestId(scope, 'density')}
              >
                {locale.densityText}
              </ProButton>
            </Dropdown>
          ) : null}
          {mergedOptions.fullScreen ? (
            <ProButton
              icon={isFullScreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
              aria-label={isFullScreen ? locale.fullScreenExitText : locale.fullScreenEnterText}
              onClick={() => setIsFullScreen((prev) => !prev)}
              dataTestid={createTestId(scope, 'fullscreen')}
            >
              {isFullScreen ? locale.fullScreenExitText : locale.fullScreenEnterText}
            </ProButton>
          ) : null}
          {mergedOptions.setting ? (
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

      {showSelectionAlert && rowSelection && mergedSelectedRowKeys.length > 0 ? (
        <div className={styles.selectionAlert} data-testid={createTestId(scope, 'selection-alert')}>
          <span>{locale.selectedCountText(mergedSelectedRowKeys.length)}</span>
          <ProButton
            type="link"
            onClick={clearSelection}
            dataTestid={createTestId(scope, 'selection-alert-clear')}
          >
            {locale.clearSelectionText}
          </ProButton>
        </div>
      ) : null}

      <Table<T>
        {...rest}
        rowKey={rowKey}
        size={mergedTableSize}
        loading={mergedLoading}
        columns={visibleColumns}
        dataSource={mergedDataSource}
        rowSelection={mergedRowSelection}
        locale={mergedTableLocale}
        pagination={false}
      />

      {showPager ? (
        <div className={cx('cvicse-pro-table-pagination', styles.pagination)}>
          <Pagination
            {...pager}
            current={safeCurrent}
            pageSize={pageSize}
            total={mergedTotal}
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
