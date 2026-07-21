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
import { ProEmpty } from '../pro-empty/index.js';
import { useLocale } from '../locale/useLocale.js';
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
  key?: string;
  dataIndex?: string;
  hidden?: boolean;
  ellipsis?: ColumnType<T>['ellipsis'];
  search?: boolean | ProTableColumnSearchConfig;
  render?: (value: unknown, record: T, index: number) => React.ReactNode;
  children?: ProTableColumn<T>[];
}

type ProTableResolvedColumn<T extends object = Record<string, unknown>> = Omit<
  ProTableColumn<T>,
  'key' | 'children'
> & {
  key: string;
  children?: ProTableResolvedColumn<T>[];
};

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

export interface ProTableAlertRenderContext<
  T extends object = Record<string, unknown>,
> extends ProTableBatchActionContext {
  selectedRows: T[];
  /** 兼容 \@ant-design/pro-table 旧参数命名 */
  onCleanSelected: () => void;
}

export interface ProTableBatchAction {
  /**
   * 批处理操作唯一标识。
   */
  key: string;
  /**
   * 批处理操作标签。
   */
  label: React.ReactNode;
  /**
   * 批处理操作类型。
   */
  type?: 'primary' | 'dashed' | 'link' | 'text' | 'default';
  /**
   * 是否危险操作。
   */
  danger?: boolean;
  /**
   * 是否加载中。
   */
  loading?: boolean;
  disabled?: boolean | ((context: ProTableBatchActionContext) => boolean);
  onClick: (context: ProTableBatchActionContext) => void;
}

export type ProTableSize = 'small' | 'middle' | 'large';

export interface ProTableRequestResult<T extends object = Record<string, unknown>> {
  /**
   * 数据列表。
   */
  data: T[];
  /**
   * 总数。
   */
  total?: number;
  /**
   * 是否成功。
   */
  success?: boolean;
}

export type ProTableRequest<T extends object = Record<string, unknown>> = (
  params: { current: number; pageSize: number } & Record<string, unknown>,
) => Promise<ProTableRequestResult<T>>;

export type ProTableDataSourceType = 'request' | 'dataSource';
export type ProTableDataLoadReason =
  | 'mount'
  | 'params-change'
  | 'pagination-change'
  | 'search-submit'
  | 'search-reset'
  | 'refresh'
  | 'reload'
  | 'reset'
  | 'data-source-change';

export interface ProTableDataLifecycleContext<T extends object = Record<string, unknown>> {
  source: ProTableDataSourceType;
  reason: ProTableDataLoadReason;
  params: Record<string, unknown>;
  pagination: {
    current: number;
    pageSize: number;
    total?: number;
  };
  rawResult?: ProTableRequestResult<T>;
}

export interface ProTableDataLoadedPayload<T extends object = Record<string, unknown>> {
  rawData: T[];
  data: T[];
  context: ProTableDataLifecycleContext<T>;
}

export interface ProTableDataErrorContext<
  T extends object = Record<string, unknown>,
> extends ProTableDataLifecycleContext<T> {
  phase: 'request' | 'transform' | 'onDataLoaded';
}

export interface ProTableDataLifecycle<T extends object = Record<string, unknown>> {
  transform?: (data: T[], context: ProTableDataLifecycleContext<T>) => T[] | Promise<T[]>;
  onDataLoaded?: (payload: ProTableDataLoadedPayload<T>) => void;
  onDataError?: (error: unknown, context: ProTableDataErrorContext<T>) => void;
}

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

type ProTableColumnFixed = 'left' | 'right';
type ProTableColumnFixedState = ProTableColumnFixed | 'none';

type ProTablePersistedColumnSettings = {
  visibleKeys?: string[];
  fixedStates?: Record<string, ProTableColumnFixedState>;
};

// 解析本地持久化数据时使用的宽松包裹类型，便于运行时逐步收窄旧格式。
type ProTablePersistedColumnSettingsRecord = Record<string, unknown> & {
  visibleKeys?: unknown;
  fixedStates?: unknown;
  fixedMap?: unknown;
};

export interface ProTableActionRef {
  reload: () => Promise<void>;
  reset: () => Promise<void>;
  clearSelected: () => void;
}

export interface ProTableSearchFormConfig extends Omit<
  SearchFormProps,
  'fields' | 'onSearch' | 'onReset' | 'dataTestid' | 'data-testid'
> {
  fields?: ProTableSearchFormField[];
  onSearch?: (values: Record<string, unknown>, meta: SearchFormActionMeta) => void;
  onReset?: (values: Record<string, unknown>, meta: SearchFormActionMeta) => void;
}

export type ProTableSearchFormField = { name: string } & Partial<Omit<SearchFormField, 'name'>>;

export type ProTableSearchSeparatorMode = 'default' | 'divider' | 'split';
export type ProTableVariant = 'default' | 'embedded';

export interface ProTableSearchDividerConfig {
  mode?: ProTableSearchSeparatorMode;
  gap?: number | string;
  color?: string;
  splitBackground?: string;
  splitBorderColor?: string;
  splitBorderRadius?: number | string;
  splitPadding?: number | string;
}

export interface ProTableScrollbarConfig {
  /**
   * 滚动条尺寸。
   */
  size?: number | string;
  /**
   * 滚动条圆角。
   */
  borderRadius?: number | string;
  /**
   * 滚动条滑块颜色。
   */
  thumbColor?: string;
  /**
   * 滚动条滑块悬停颜色。
   */
  thumbHoverColor?: string;
  /**
   * 滚动条轨道颜色。
   */
  trackColor?: string;
}

export interface ProTableColumnSearchConfig extends Omit<
  Partial<SearchFormField>,
  'name' | 'label'
> {
  /**
   * 搜索字段名称。
   */
  name?: string;
  /**
   * 搜索字段标签。
   */
  label?: string;
  /**
   * 搜索字段顺序。
   */
  order?: number;
  /**
   * 搜索字段转换函数。
   */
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
  /** 表格容器形态：default 保持独立卡片容器；embedded 适合嵌入表单/卡片内容区 */
  variant?: ProTableVariant;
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
  /** 搜索区与表格区分隔模式：default（默认）、divider（分割线）、split（分块） */
  searchSeparator?: ProTableSearchSeparatorMode | ProTableSearchDividerConfig;
  /** 标题右侧的额外内容区 */
  headerExtra?: React.ReactNode;
  /** 标题左侧工具栏区域的自定义 React 节点 */
  toolbarLeft?: React.ReactNode;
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
  /** 数据生命周期钩子：支持数据转换、加载回调和分阶段错误处理 */
  dataLifecycle?: ProTableDataLifecycle<T>;
  /** 暴露表格动作引用，支持 reload/reset/clearSelected */
  actionRef?: React.MutableRefObject<ProTableActionRef | undefined>;
  /** 勾选时除 selectedRowKeys 外需要缓存到批量上下文中的字段列表 */
  selectionPayloadKeys?: Array<Extract<keyof T, string>>;
  /** 是否显示选中提示栏（仅 rowSelection 生效） */
  showSelectionAlert?: boolean;
  /**
   * 兼容 \@ant-design/pro-table 的选中提示区内容渲染
   * - 传 `false` 可隐藏左侧提示内容
   * - 不传时使用默认“已选择 X 项”
   */
  tableAlertRender?:
    | false
    | ((context: ProTableAlertRenderContext<T>) => React.ReactNode | null | undefined);
  /**
   * 兼容 \@ant-design/pro-table 的选中提示区右侧操作渲染
   * - 传 `false` 可隐藏右侧操作内容
   * - 不传时使用默认“清空选择”
   */
  tableAlertOptionRender?:
    | false
    | ((context: ProTableAlertRenderContext<T>) => React.ReactNode | null | undefined);
  /** 表格密度变化回调 */
  onTableSizeChange?: (size: ProTableSize) => void;
  /** 页码发生变化时的回调 */
  onPageChange?: (page: number, pageSize: number) => void;
  /** 每页条数发生变化时的回调 */
  onPageSizeChange?: (page: number, pageSize: number) => void;
  /** 底部滚动条样式配置（推荐在 scroll.x 场景使用） */
  scrollbar?: ProTableScrollbarConfig;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

const toCssSize = (value?: number | string) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  return typeof value === 'number' ? `${value}px` : value;
};

const flattenColumns = <Column extends { children?: Column[] }>(items: Column[]): Column[] =>
  items.flatMap((item) => [item, ...(item.children ? flattenColumns(item.children) : [])]);

const resolveColumnKey = <T extends object = Record<string, unknown>>(
  column: ProTableColumn<T>,
  path: number[],
) => {
  if (column.key) {
    return column.key;
  }

  if (typeof column.dataIndex === 'string' && column.dataIndex.length > 0) {
    return column.dataIndex;
  }

  return `__column_${path.join('_')}`;
};

const normalizeColumns = <T extends object = Record<string, unknown>>(
  items: ProTableColumn<T>[],
  parentPath: number[] = [],
): ProTableResolvedColumn<T>[] =>
  items.map((item, index) => {
    const path = [...parentPath, index];

    return {
      ...item,
      key: resolveColumnKey(item, path),
      children: item.children ? normalizeColumns(item.children, path) : undefined,
    };
  });

const getSearchFieldName = <T extends object = Record<string, unknown>>(
  column: Pick<ProTableResolvedColumn<T>, 'dataIndex' | 'key' | 'search'>,
) =>
  column.search && column.search !== true && column.search.name
    ? column.search.name
    : String(column.dataIndex ?? column.key);

const buildSearchFieldFromColumn = <T extends object = Record<string, unknown>>(
  column: ProTableResolvedColumn<T>,
) => {
  const searchConfig = column.search && column.search !== true ? column.search : undefined;
  const searchFieldConfig = { ...(searchConfig ?? {}) };
  delete searchFieldConfig.order;
  delete searchFieldConfig.transform;
  const searchFieldName = getSearchFieldName(column);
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
};

const normalizeSearchFormField = (field: ProTableSearchFormField, derivedField?: SearchFormField) =>
  ({
    ...(derivedField ?? {}),
    ...field,
    name: field.name,
    label: field.label ?? derivedField?.label ?? field.name,
    type: field.type ?? derivedField?.type ?? 'text',
  }) as SearchFormField;

const normalizeSearchValues = <T extends object = Record<string, unknown>>(
  values: Record<string, unknown>,
  columns: ProTableResolvedColumn<T>[],
) => {
  const mergedValues = { ...values };

  flattenColumns(columns).forEach((column) => {
    if (!column.search || column.search === true || !column.search.transform) {
      return;
    }

    const searchFieldName = getSearchFieldName(column);
    const transformed = column.search.transform(mergedValues[searchFieldName], mergedValues);
    Object.assign(mergedValues, transformed);
  });

  return mergedValues;
};

const normalizeColumnFixedState = (value: unknown): ProTableColumnFixedState | undefined => {
  if (value === true || value === 'left') {
    return 'left';
  }
  if (value === 'right') {
    return 'right';
  }
  if (value === 'none') {
    return 'none';
  }

  return undefined;
};

const isPersistedColumnSettingsRecord = (
  value: unknown,
): value is ProTablePersistedColumnSettingsRecord => value !== null && typeof value === 'object';

const getDefaultColumnFixedState = <T extends object = Record<string, unknown>>(
  column: ProTableColumn<T>,
): ProTableColumnFixedState => {
  const normalizedFixed = normalizeColumnFixedState(column.fixed);
  if (normalizedFixed) {
    return normalizedFixed;
  }

  if (column.key === 'operation' || column.dataIndex === 'operation') {
    return 'right';
  }

  return 'none';
};

const toTableColumnFixed = (
  fixedState: ProTableColumnFixedState | undefined,
): ProTableColumnFixed | undefined =>
  fixedState === 'left' || fixedState === 'right' ? fixedState : undefined;

const sortColumnsByFixed = <T extends object = Record<string, unknown>>(
  items: TableColumnsType<T>,
): TableColumnsType<T> => {
  const left: TableColumnsType<T> = [];
  const normal: TableColumnsType<T> = [];
  const right: TableColumnsType<T> = [];

  items.forEach((item) => {
    const normalizedFixed = normalizeColumnFixedState(item.fixed);
    if (normalizedFixed === 'left') {
      left.push(item);
      return;
    }
    if (normalizedFixed === 'right') {
      right.push(item);
      return;
    }
    normal.push(item);
  });

  return [...left, ...normal, ...right];
};

const resolveSearchSeparator = (
  searchSeparator: ProTableProps['searchSeparator'] | undefined,
): {
  mode: ProTableSearchSeparatorMode;
  config: ProTableSearchDividerConfig | undefined;
} => {
  if (typeof searchSeparator === 'string') {
    return {
      mode: searchSeparator,
      config: undefined,
    };
  }

  if (searchSeparator && typeof searchSeparator === 'object') {
    const mode = searchSeparator.mode ?? 'divider';
    return {
      mode,
      config: searchSeparator,
    };
  }

  return {
    mode: 'default',
    config: undefined,
  };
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
  variant = 'default',
  searchForm = false,
  searchSeparator,
  headerExtra,
  toolbarLeft,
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
  dataLifecycle,
  actionRef,
  selectionPayloadKeys,
  showSelectionAlert = true,
  tableAlertRender,
  tableAlertOptionRender,
  onTableSizeChange,
  onPageChange,
  onPageSizeChange,
  scrollbar,
  rowKey = 'id',
  locale: tableLocale,
  loading = false,
  scroll: tableScroll,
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
  const isEmbeddedVariant = variant === 'embedded';
  const resolvedSearchForm = searchForm || undefined;
  const resolvedSearchSeparator = React.useMemo(
    () => resolveSearchSeparator(searchSeparator),
    [searchSeparator],
  );
  const searchSeparatorMode = resolvedSearchSeparator.mode;
  const searchSeparatorConfig = resolvedSearchSeparator.config;
  const searchDividerEnabled = searchSeparatorMode === 'divider';
  const searchSplitEnabled = searchSeparatorMode === 'split';
  const searchAreaDecorated = searchDividerEnabled || searchSplitEnabled;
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
  const tableCustomStyle = React.useMemo<React.CSSProperties>(() => {
    const cssVars: React.CSSProperties = {};

    if (isEmbeddedVariant) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-root-padding'] = '0px';
      (cssVars as Record<string, string>)['--cvicse-pro-table-root-bg'] = 'transparent';
      (cssVars as Record<string, string>)['--cvicse-pro-table-root-radius'] = '0px';
    }

    if (searchAreaDecorated) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-search-form-margin-bottom'] = '0px';
    }
    if (searchDividerEnabled && searchSeparatorConfig?.gap !== undefined) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-search-divider-gap'] = toCssSize(
        searchSeparatorConfig.gap,
      ) as string;
    }
    if (searchDividerEnabled && searchSeparatorConfig?.color) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-search-divider-color'] =
        searchSeparatorConfig.color;
    }
    if (searchSplitEnabled) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-layout-gap'] = toCssSize(
        searchSeparatorConfig?.gap ?? 16,
      ) as string;
      if (searchSeparatorConfig?.splitBackground) {
        (cssVars as Record<string, string>)['--cvicse-pro-table-search-split-bg'] =
          searchSeparatorConfig.splitBackground;
        (cssVars as Record<string, string>)['--cvicse-pro-table-table-split-bg'] =
          searchSeparatorConfig.splitBackground;
      }
      if (searchSeparatorConfig?.splitBorderColor) {
        (cssVars as Record<string, string>)['--cvicse-pro-table-search-split-border-color'] =
          searchSeparatorConfig.splitBorderColor;
        (cssVars as Record<string, string>)['--cvicse-pro-table-table-split-border-color'] =
          searchSeparatorConfig.splitBorderColor;
      }
      if (searchSeparatorConfig?.splitBorderRadius !== undefined) {
        (cssVars as Record<string, string>)['--cvicse-pro-table-search-split-radius'] = toCssSize(
          searchSeparatorConfig.splitBorderRadius,
        ) as string;
        (cssVars as Record<string, string>)['--cvicse-pro-table-table-split-radius'] = toCssSize(
          searchSeparatorConfig.splitBorderRadius,
        ) as string;
      }
      if (searchSeparatorConfig?.splitPadding !== undefined) {
        (cssVars as Record<string, string>)['--cvicse-pro-table-search-split-padding'] = toCssSize(
          searchSeparatorConfig.splitPadding,
        ) as string;
        (cssVars as Record<string, string>)['--cvicse-pro-table-table-split-padding'] = toCssSize(
          searchSeparatorConfig.splitPadding,
        ) as string;
      }
    }
    if (scrollbar?.size !== undefined) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-scrollbar-size'] = toCssSize(
        scrollbar.size,
      ) as string;
    }
    if (scrollbar?.borderRadius !== undefined) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-scrollbar-radius'] = toCssSize(
        scrollbar.borderRadius,
      ) as string;
    }
    if (scrollbar?.thumbColor) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-scrollbar-thumb-color'] =
        scrollbar.thumbColor;
    }
    if (scrollbar?.thumbHoverColor) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-scrollbar-thumb-hover-color'] =
        scrollbar.thumbHoverColor;
    }
    if (scrollbar?.trackColor) {
      (cssVars as Record<string, string>)['--cvicse-pro-table-scrollbar-track-color'] =
        scrollbar.trackColor;
    }

    return cssVars;
  }, [
    isEmbeddedVariant,
    scrollbar?.borderRadius,
    scrollbar?.size,
    scrollbar?.thumbColor,
    scrollbar?.thumbHoverColor,
    scrollbar?.trackColor,
    searchAreaDecorated,
    searchDividerEnabled,
    searchSeparatorConfig?.color,
    searchSeparatorConfig?.gap,
    searchSeparatorConfig?.splitBackground,
    searchSeparatorConfig?.splitBorderColor,
    searchSeparatorConfig?.splitBorderRadius,
    searchSeparatorConfig?.splitPadding,
    searchSplitEnabled,
  ]);
  const [current, setCurrent] = React.useState(
    pagination && pagination.current ? pagination.current : 1,
  );
  const [pageSize, setPageSize] = React.useState(
    pagination && pagination.pageSize ? pagination.pageSize : 10,
  );
  const [innerTableSize, setInnerTableSize] = React.useState<ProTableSize>('middle');
  const [isFullScreen, setIsFullScreen] = React.useState(false);
  const [requestDataSource, setRequestDataSource] = React.useState<T[]>([]);
  const [localDataSource, setLocalDataSource] = React.useState<T[]>(dataSource);
  const [requestTotal, setRequestTotal] = React.useState<number | undefined>(undefined);
  const [requestLoading, setRequestLoading] = React.useState(false);
  const [searchFormValues, setSearchFormValues] = React.useState<Record<string, unknown>>(() =>
    resolvedSearchForm?.initialValues
      ? (resolvedSearchForm.initialValues as Record<string, unknown>)
      : {},
  );
  const hasManualTriggeredRef = React.useRef(false);
  const requestIdRef = React.useRef(0);
  const localDataProcessIdRef = React.useRef(0);
  const nextRequestReasonRef = React.useRef<ProTableDataLoadReason>('mount');
  const skipNextEffectRequestRef = React.useRef(false);
  const hasLoadedLocalDataRef = React.useRef(false);
  const requestSelectionPayloadCacheRef = React.useRef(
    new Map<React.Key, ProTableSelectionPayload>(),
  );

  const dataLifecycleRef = React.useRef(dataLifecycle);
  dataLifecycleRef.current = dataLifecycle;

  const onRequestErrorRef = React.useRef(onRequestError);
  onRequestErrorRef.current = onRequestError;

  const normalizedColumns = React.useMemo(() => normalizeColumns(columns), [columns]);
  const flatColumns = React.useMemo(() => flattenColumns(normalizedColumns), [normalizedColumns]);
  const allColumnKeys = React.useMemo(
    () => normalizedColumns.map((col) => col.key),
    [normalizedColumns],
  );
  const searchFieldsFromColumns = React.useMemo<SearchFormField[]>(() => {
    return flatColumns
      .filter((column) => Boolean(column.search) && !column.hidden)
      .map((column) => buildSearchFieldFromColumn(column))
      .sort((prevField, nextField) => {
        const prevColumn = flatColumns.find((column) => {
          return Boolean(column.search) && getSearchFieldName(column) === prevField.name;
        });
        const nextColumn = flatColumns.find((column) => {
          return Boolean(column.search) && getSearchFieldName(column) === nextField.name;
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
      return explicitFields.map((field) => normalizeSearchFormField(field));
    }

    const explicitFieldMap = new Map(explicitFields.map((field) => [field.name, field] as const));
    const mergedFields = searchFieldsFromColumns.map((field) => {
      const overrideField = explicitFieldMap.get(field.name);
      if (!overrideField) {
        return field;
      }

      explicitFieldMap.delete(field.name);
      return normalizeSearchFormField(overrideField, field);
    });

    return [
      ...mergedFields,
      ...Array.from(explicitFieldMap.values()).map((field) => normalizeSearchFormField(field)),
    ];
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
  const normalizeVisibleKeys = React.useCallback(
    (keys: string[]) => allColumnKeys.filter((key) => keys.includes(key)),
    [allColumnKeys],
  );
  const computedDefaultVisibleKeys = React.useMemo(
    () => normalizedColumns.filter((col) => !col.hidden).map((col) => col.key),
    [normalizedColumns],
  );
  const defaultColumnFixedStates = React.useMemo(() => {
    const nextStates: Record<string, ProTableColumnFixedState> = {};
    flatColumns.forEach((column) => {
      nextStates[column.key] = getDefaultColumnFixedState(column);
    });
    return nextStates;
  }, [flatColumns]);
  const normalizeColumnFixedStates = React.useCallback(
    (fixedStates?: Record<string, unknown>) => {
      const nextStates: Record<string, ProTableColumnFixedState> = {};
      allColumnKeys.forEach((key) => {
        nextStates[key] =
          normalizeColumnFixedState(fixedStates?.[key]) ?? defaultColumnFixedStates[key] ?? 'none';
      });
      return nextStates;
    },
    [allColumnKeys, defaultColumnFixedStates],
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
  const persistedColumnSettings = React.useMemo<ProTablePersistedColumnSettings | undefined>(() => {
    if (!resolvedColumnPersistenceKey) return undefined;

    try {
      const raw = resolvedColumnPersistenceStorage.getItem?.(resolvedColumnPersistenceKey);
      if (!raw) return undefined;
      const parsed = JSON.parse(raw) as unknown;

      if (Array.isArray(parsed)) {
        return {
          visibleKeys: normalizeVisibleKeys(
            parsed.filter(
              (key): key is string => typeof key === 'string' && allColumnKeysSet.has(key),
            ),
          ),
        };
      }

      if (!isPersistedColumnSettingsRecord(parsed)) {
        return undefined;
      }

      const nextVisibleKeys = Array.isArray(parsed.visibleKeys)
        ? normalizeVisibleKeys(
            parsed.visibleKeys.filter(
              (key: unknown): key is string => typeof key === 'string' && allColumnKeysSet.has(key),
            ),
          )
        : undefined;
      const fixedStates = isPersistedColumnSettingsRecord(parsed.fixedStates)
        ? normalizeColumnFixedStates(parsed.fixedStates)
        : isPersistedColumnSettingsRecord(parsed.fixedMap)
          ? normalizeColumnFixedStates(parsed.fixedMap)
          : undefined;

      return {
        visibleKeys: nextVisibleKeys,
        fixedStates,
      };
    } catch {
      return undefined;
    }
  }, [
    allColumnKeysSet,
    normalizeColumnFixedStates,
    normalizeVisibleKeys,
    resolvedColumnPersistenceKey,
    resolvedColumnPersistenceStorage,
  ]);
  const initialVisibleKeys = React.useMemo(() => {
    if (persistedColumnSettings?.visibleKeys && persistedColumnSettings.visibleKeys.length > 0) {
      return persistedColumnSettings.visibleKeys;
    }
    return normalizedDefaultVisibleKeys;
  }, [normalizedDefaultVisibleKeys, persistedColumnSettings?.visibleKeys]);
  const initialColumnFixedStates = React.useMemo(
    () => normalizeColumnFixedStates(persistedColumnSettings?.fixedStates),
    [normalizeColumnFixedStates, persistedColumnSettings?.fixedStates],
  );
  const [innerVisibleKeys, setInnerVisibleKeys] = React.useState<string[]>(initialVisibleKeys);
  const [innerColumnFixedStates, setInnerColumnFixedStates] =
    React.useState<Record<string, ProTableColumnFixedState>>(initialColumnFixedStates);
  const [innerSelectedRowKeys, setInnerSelectedRowKeys] = React.useState<React.Key[]>([]);
  const [columnSettingOpen, setColumnSettingOpen] = React.useState(false);
  const previousAllColumnKeysRef = React.useRef<string[]>(allColumnKeys);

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
    setInnerColumnFixedStates((prevStates) => {
      const nextStates = normalizeColumnFixedStates(prevStates);
      const changed = allColumnKeys.some((key) => nextStates[key] !== prevStates[key]);

      return changed ? nextStates : prevStates;
    });
  }, [allColumnKeys, normalizeColumnFixedStates]);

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
        JSON.stringify({
          visibleKeys: mergedVisibleKeys,
          fixedStates: innerColumnFixedStates,
        } satisfies ProTablePersistedColumnSettings),
      );
    } catch {
      // ignore storage errors
    }
  }, [
    innerColumnFixedStates,
    mergedVisibleKeys,
    resolvedColumnPersistenceKey,
    resolvedColumnPersistenceStorage,
  ]);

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

  const mergedRequestParams = React.useMemo(
    () => ({
      ...(params ?? {}),
      ...searchFormValues,
    }),
    [params, searchFormValues],
  );

  const emitDataLifecycleError = React.useCallback(
    (error: unknown, context: ProTableDataErrorContext<T>) => {
      try {
        dataLifecycleRef.current?.onDataError?.(error, context);
      } catch {
        // keep render flow stable if user error callback throws
      }
    },
    [],
  );

  const createDataLifecycleContext = React.useCallback(
    ({
      source,
      reason,
      current: nextCurrent,
      pageSize: nextPageSize,
      total,
      rawResult,
    }: {
      source: ProTableDataSourceType;
      reason: ProTableDataLoadReason;
      current: number;
      pageSize: number;
      total?: number;
      rawResult?: ProTableRequestResult<T>;
    }): ProTableDataLifecycleContext<T> => ({
      source,
      reason,
      params: mergedRequestParams,
      pagination: {
        current: nextCurrent,
        pageSize: nextPageSize,
        total,
      },
      rawResult,
    }),
    [mergedRequestParams],
  );

  const runRequest = React.useCallback(
    async (
      nextPage: number = current,
      nextPageSize: number = pageSize,
      reason: ProTableDataLoadReason = nextRequestReasonRef.current,
    ) => {
      if (!request) return;

      const nextRequestId = requestIdRef.current + 1;
      requestIdRef.current = nextRequestId;
      nextRequestReasonRef.current = 'params-change';
      setRequestLoading(true);

      try {
        const result = await request({
          current: nextPage,
          pageSize: nextPageSize,
          ...mergedRequestParams,
        });

        if (requestIdRef.current !== nextRequestId) return;

        const requestSucceeded = result?.success !== false;
        const rawData = requestSucceeded ? (result?.data ?? []) : [];
        const total = requestSucceeded
          ? typeof result?.total === 'number'
            ? result.total
            : undefined
          : 0;
        const lifecycleContext = createDataLifecycleContext({
          source: 'request',
          reason,
          current: nextPage,
          pageSize: nextPageSize,
          total,
          rawResult: result,
        });

        let nextData = rawData;
        const transform = dataLifecycleRef.current?.transform;
        if (transform) {
          try {
            nextData = await transform(rawData, lifecycleContext);
          } catch (error) {
            emitDataLifecycleError(error, {
              ...lifecycleContext,
              phase: 'transform',
            });
            return;
          }
        }

        if (requestIdRef.current !== nextRequestId) return;

        setRequestDataSource(nextData);
        setRequestTotal(total);

        if (dataLifecycleRef.current?.onDataLoaded) {
          try {
            dataLifecycleRef.current.onDataLoaded({
              rawData,
              data: nextData,
              context: lifecycleContext,
            });
          } catch (error) {
            emitDataLifecycleError(error, {
              ...lifecycleContext,
              phase: 'onDataLoaded',
            });
          }
        }
      } catch (error) {
        if (requestIdRef.current !== nextRequestId) return;
        onRequestErrorRef.current?.(error);
        emitDataLifecycleError(error, {
          ...createDataLifecycleContext({
            source: 'request',
            reason,
            current: nextPage,
            pageSize: nextPageSize,
          }),
          phase: 'request',
        });
      } finally {
        if (requestIdRef.current === nextRequestId) {
          setRequestLoading(false);
        }
      }
    },
    [
      createDataLifecycleContext,
      current,
      emitDataLifecycleError,
      mergedRequestParams,
      pageSize,
      request,
    ],
  );

  React.useEffect(() => {
    if (!request) return;
    if (manualRequest && !hasManualTriggeredRef.current) return;
    if (skipNextEffectRequestRef.current) {
      skipNextEffectRequestRef.current = false;
      return;
    }
    void runRequest(current, pageSize, nextRequestReasonRef.current);
  }, [current, manualRequest, pageSize, request, requestParamKey, runRequest]);

  React.useEffect(() => {
    if (request) return;

    const nextProcessId = localDataProcessIdRef.current + 1;
    localDataProcessIdRef.current = nextProcessId;
    const reason: ProTableDataLoadReason = hasLoadedLocalDataRef.current
      ? 'data-source-change'
      : 'mount';
    hasLoadedLocalDataRef.current = true;
    const lifecycleContext = createDataLifecycleContext({
      source: 'dataSource',
      reason,
      current,
      pageSize,
      total: dataSource.length,
    });

    const runLocalDataLifecycle = async () => {
      let nextData = dataSource;
      const transform = dataLifecycleRef.current?.transform;
      if (transform) {
        try {
          nextData = await transform(dataSource, lifecycleContext);
        } catch (error) {
          if (localDataProcessIdRef.current !== nextProcessId) return;
          emitDataLifecycleError(error, {
            ...lifecycleContext,
            phase: 'transform',
          });
          setLocalDataSource([]);
          return;
        }
      }

      if (localDataProcessIdRef.current !== nextProcessId) return;
      setLocalDataSource(nextData);

      if (dataLifecycleRef.current?.onDataLoaded) {
        try {
          dataLifecycleRef.current.onDataLoaded({
            rawData: dataSource,
            data: nextData,
            context: lifecycleContext,
          });
        } catch (error) {
          emitDataLifecycleError(error, {
            ...lifecycleContext,
            phase: 'onDataLoaded',
          });
        }
      }
    };

    void runLocalDataLifecycle();
  }, [createDataLifecycleContext, current, dataSource, emitDataLifecycleError, pageSize, request]);

  const rawDataSource = request ? requestDataSource : localDataSource;
  const mergedTotal = request
    ? (requestTotal ?? requestDataSource.length)
    : pagination === false
      ? localDataSource.length
      : (pagination.total ?? localDataSource.length);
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
  const mergedTableScroll = React.useMemo<TableProps<T>['scroll']>(() => {
    return tableScroll;
  }, [tableScroll]);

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
    // 将 ProTableResolvedColumn 递归转为 antd TableColumn，但不做可见性过滤。
    // 用于处理分组列（children）：子列不受 mergedVisibleKeys 控制，跟随父列整体显隐。
    const convertChildren = (items: ProTableResolvedColumn<T>[]): TableColumnsType<T> =>
      items
        .filter((item) => !item.hidden)
        .map((item) => {
          const { hidden: _hidden, ...tableColumn } = item;
          return {
            ...tableColumn,
            key: item.key,
            fixed: toTableColumnFixed(innerColumnFixedStates[item.key]),
            children: item.children ? convertChildren(item.children) : undefined,
            render: item.render as TableColumnsType<T>[number]['render'],
          };
        });

    // 顶层列根据 mergedVisibleKeys 过滤；子列通过 convertChildren 整体转换，不再二次过滤。
    const mapColumns = (items: ProTableResolvedColumn<T>[]): TableColumnsType<T> =>
      sortColumnsByFixed(
        items
          .filter((item) => mergedVisibleKeys.includes(item.key))
          .map((item) => {
            const { hidden: _hidden, ...tableColumn } = item;
            return {
              ...tableColumn,
              key: item.key,
              fixed: toTableColumnFixed(innerColumnFixedStates[item.key]),
              children: item.children ? convertChildren(item.children) : undefined,
              render: item.render as TableColumnsType<T>[number]['render'],
            };
          }),
      );

    return mapColumns(normalizedColumns);
  }, [innerColumnFixedStates, mergedVisibleKeys, normalizedColumns]);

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
    localDataSource.forEach((record) => {
      recordMap.set(getRecordKey(record), record);
    });
    return recordMap;
  }, [getRecordKey, localDataSource, request]);
  const allLocalSelectionPayloadMap = React.useMemo(() => {
    if (request || !shouldCollectSelectionPayloads) return undefined;

    const payloadMap = new Map<React.Key, ProTableSelectionPayload>();
    localDataSource.forEach((record) => {
      payloadMap.set(getRecordKey(record), createSelectionPayload(record));
    });
    return payloadMap;
  }, [
    createSelectionPayload,
    getRecordKey,
    localDataSource,
    request,
    shouldCollectSelectionPayloads,
  ]);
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
    onVisibleColumnKeysChange?.(nextKeys);
  };

  const handleColumnFixedStateChange = React.useCallback(
    (key: string, fixedState: ProTableColumnFixedState) => {
      setInnerColumnFixedStates((prevStates) => ({
        ...prevStates,
        [key]: fixedState,
      }));
    },
    [],
  );

  const handleResetColumnSettings = React.useCallback(() => {
    if (!isVisibleKeysControlled) {
      setInnerVisibleKeys(normalizedDefaultVisibleKeys);
    }
    setInnerColumnFixedStates(normalizeColumnFixedStates(defaultColumnFixedStates));
    onVisibleColumnKeysChange?.(normalizedDefaultVisibleKeys);
  }, [
    defaultColumnFixedStates,
    isVisibleKeysControlled,
    normalizeColumnFixedStates,
    normalizedDefaultVisibleKeys,
    onVisibleColumnKeysChange,
  ]);

  const settingPanelId = createTestId(scope, 'column-setting-panel');

  const settingOverlay = (
    <div
      id={settingPanelId}
      role="group"
      aria-label={locale.columnSettingPanelLabel}
      className={styles.settingPanel}
      data-testid={createTestId(scope, 'column-setting')}
    >
      <div className={styles.settingHeader}>
        <span className={styles.settingTitle}>{locale.columnSettingPanelLabel}</span>
        <ProButton
          type="link"
          size="small"
          onClick={handleResetColumnSettings}
          dataTestid={createTestId(scope, 'column-setting-reset')}
        >
          {locale.columnSettingResetText}
        </ProButton>
      </div>
      <div className={styles.settingList}>
        {normalizedColumns.map((column) => {
          const columnFixedState = innerColumnFixedStates[column.key] ?? 'none';
          const hideDisabled =
            mergedVisibleKeys.length === 1 && mergedVisibleKeys.includes(column.key);

          return (
            <div key={column.key} className={styles.settingItem}>
              <Checkbox
                className={styles.settingCheckbox}
                checked={mergedVisibleKeys.includes(column.key)}
                disabled={hideDisabled}
                onChange={(event) => handleToggleColumn(column.key, event.target.checked)}
              >
                {column.title}
              </Checkbox>
              <div className={styles.settingActions}>
                {(['none', 'left', 'right'] as ProTableColumnFixedState[]).map((fixedState) => {
                  const label =
                    fixedState === 'left'
                      ? locale.columnSettingFixedLeftText
                      : fixedState === 'right'
                        ? locale.columnSettingFixedRightText
                        : locale.columnSettingFixedNoneText;

                  return (
                    <ProButton
                      key={fixedState}
                      className={cx(
                        styles.settingFixedButton,
                        columnFixedState === fixedState && styles.settingFixedButtonActive,
                      )}
                      aria-pressed={columnFixedState === fixedState}
                      aria-label={`${column.title} ${label}`}
                      data-testid={createTestId(
                        scope,
                        `column-setting-fixed-${column.key}-${fixedState}`,
                      )}
                      onClick={() => handleColumnFixedStateChange(column.key, fixedState)}
                    >
                      {label}
                    </ProButton>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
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
      nextRequestReasonRef.current = 'refresh';
      void runRequest(current, pageSize, 'refresh');
    }
    onRefresh?.();
  }, [current, onRefresh, pageSize, request, runRequest]);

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
        nextRequestReasonRef.current = 'reload';
        await runRequest(current, pageSize, 'reload');
      },
      reset: async () => {
        hasManualTriggeredRef.current = true;
        nextRequestReasonRef.current = 'reset';
        if (current === 1) {
          // current 不变，setCurrent(1) 不会触发 effect，需要直接发请求。
          await runRequest(1, pageSize, 'reset');
        } else {
          // 请求由 reset 直接等待，下一轮 current effect 只负责同步状态，避免双请求。
          skipNextEffectRequestRef.current = true;
          setCurrent(1);
          await runRequest(1, pageSize, 'reset');
        }
      },
      clearSelected: clearSelection,
    };

    return () => {
      actionRef.current = undefined;
    };
  }, [actionRef, clearSelection, current, pageSize, runRequest]);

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

  const selectedRowsForAlert = React.useMemo<T[]>(() => {
    if (!mergedSelectedRowKeys.length) {
      return [];
    }

    const recordMap = request ? currentRecordMap : (allLocalRecordMap ?? currentRecordMap);
    return mergedSelectedRowKeys
      .map((key) => recordMap.get(key))
      .filter((record): record is T => record !== undefined);
  }, [allLocalRecordMap, currentRecordMap, mergedSelectedRowKeys, request]);

  const alertRenderContext = React.useMemo<ProTableAlertRenderContext<T>>(
    () => ({
      ...batchActionContext,
      selectedRows: selectedRowsForAlert,
      onCleanSelected: clearSelection,
    }),
    [batchActionContext, clearSelection, selectedRowsForAlert],
  );

  const normalizeAlertNode = React.useCallback(
    (node: React.ReactNode | null | undefined): React.ReactNode | null =>
      typeof node === 'boolean' ? null : (node ?? null),
    [],
  );

  const selectionAlertContent = React.useMemo<React.ReactNode | null>(() => {
    if (tableAlertRender === false) {
      return null;
    }

    if (typeof tableAlertRender === 'function') {
      return normalizeAlertNode(tableAlertRender(alertRenderContext));
    }

    return (
      <span className={styles.selectionAlertText}>
        {locale.selectedCountText(mergedSelectedRowKeys.length)}
      </span>
    );
  }, [
    alertRenderContext,
    locale,
    mergedSelectedRowKeys.length,
    normalizeAlertNode,
    styles.selectionAlertText,
    tableAlertRender,
  ]);

  const selectionAlertOptionContent = React.useMemo<React.ReactNode | null>(() => {
    if (tableAlertOptionRender === false) {
      return null;
    }

    if (typeof tableAlertOptionRender === 'function') {
      return normalizeAlertNode(tableAlertOptionRender(alertRenderContext));
    }

    return (
      <ProButton
        type="link"
        onClick={clearSelection}
        dataTestid={createTestId(scope, 'selection-alert-clear')}
      >
        {locale.clearSelectionText}
      </ProButton>
    );
  }, [
    alertRenderContext,
    clearSelection,
    locale.clearSelectionText,
    normalizeAlertNode,
    scope,
    tableAlertOptionRender,
  ]);

  const shouldRenderSelectionAlert =
    showSelectionAlert &&
    Boolean(rowSelection) &&
    mergedSelectedRowKeys.length > 0 &&
    (selectionAlertContent !== null || selectionAlertOptionContent !== null);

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
      nextRequestReasonRef.current = 'pagination-change';
    }
    setCurrent(page);
    setPageSize(size);
    onPageChange?.(page, size);
  };

  const handleShowSizeChange: PaginationProps['onShowSizeChange'] = (page, size) => {
    if (request) {
      hasManualTriggeredRef.current = true;
      nextRequestReasonRef.current = 'pagination-change';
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
      const normalizedValues = normalizeSearchValues(values, normalizedColumns);
      setSearchFormValues(normalizedValues);
      if (request) {
        hasManualTriggeredRef.current = true;
        nextRequestReasonRef.current = 'search-submit';
      }
      if (meta.resetPage) {
        setCurrent(1);
      }
      resolvedBuiltInSearchForm?.onSearch?.(normalizedValues, meta);
    },
    [normalizedColumns, request, resolvedBuiltInSearchForm],
  );
  const handleSearchFormReset = React.useCallback(
    (values: Record<string, unknown>, meta: SearchFormActionMeta) => {
      const normalizedValues = normalizeSearchValues(values, normalizedColumns);
      setSearchFormValues(normalizedValues);
      if (request) {
        hasManualTriggeredRef.current = true;
        nextRequestReasonRef.current = 'search-reset';
      }
      if (meta.resetPage) {
        setCurrent(1);
      }
      resolvedBuiltInSearchForm?.onReset?.(normalizedValues, meta);
    },
    [normalizedColumns, request, resolvedBuiltInSearchForm],
  );

  const defaultEmptyContent = React.useMemo(
    () => (
      <div className={styles.empty} data-testid={createTestId(scope, 'empty-state')}>
        <ProEmpty
          description={<span className={styles.emptyText}>{locale.emptyText}</span>}
          data-testid={createTestId(scope, 'empty-illustration')}
        />
      </div>
    ),
    [locale.emptyText, scope, styles.empty, styles.emptyText],
  );

  const mergedTableLocale = React.useMemo(
    () => ({
      ...tableLocale,
      emptyText: tableLocale?.emptyText ?? defaultEmptyContent,
    }),
    [defaultEmptyContent, tableLocale],
  );
  const hasHeaderLeft = Boolean(headerExtra) || Boolean(toolbarLeft);
  const hasHeaderRight =
    Boolean(batchActions?.length) ||
    Boolean(toolbar) ||
    mergedOptions.reload ||
    mergedOptions.density ||
    mergedOptions.fullScreen ||
    mergedOptions.setting;
  const showHeader = hasHeaderLeft || hasHeaderRight;
  const tableMainContent = (
    <>
      {showHeader ? (
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            {headerExtra ? <div className={styles.headerExtra}>{headerExtra}</div> : null}
            {toolbarLeft}
          </div>
          {hasHeaderRight ? (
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
                  destroyOnHidden
                  // 注意：此处挂载点改成 trigger.parentElement 是一项真实的运行时行为调整。
                  // 收敛 portal 挂载点不只是为了稳住测试环境中的定位，
                  // 也是为了在生产环境中防止由于 document.body 滚动或局部复杂 z-index/overflow
                  // 导致的弹层错位问题。如果未来遇到容器溢出裁剪现象，请从此处追溯。
                  getPopupContainer={(trigger) => trigger.parentElement ?? document.body}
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
          ) : null}
        </header>
      ) : null}

      {shouldRenderSelectionAlert ? (
        <div className={styles.selectionAlert} data-testid={createTestId(scope, 'selection-alert')}>
          {selectionAlertContent}
          {selectionAlertOptionContent}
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
        scroll={mergedTableScroll}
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
    </>
  );

  return (
    <section
      className={cx(
        'cvicse-pro-table',
        styles.root,
        searchSplitEnabled && styles.rootSplit,
        isFullScreen && styles.fullScreen,
        className,
      )}
      data-testid={testId}
      style={tableCustomStyle}
    >
      {resolvedBuiltInSearchForm ? (
        <div
          className={cx(
            styles.search,
            searchDividerEnabled && styles.searchWithDivider,
            searchSplitEnabled && styles.searchSplit,
          )}
          data-search-divider={searchDividerEnabled ? 'true' : undefined}
          data-search-separator={searchAreaDecorated ? searchSeparatorMode : undefined}
        >
          <SearchForm
            {...resolvedBuiltInSearchForm}
            onSearch={handleSearchFormSubmit}
            onReset={handleSearchFormReset}
            loading={Boolean(mergedLoading)}
            dataTestid={createTestId(scope, 'search-form')}
            className={styles.searchForm}
          />
          {search}
        </div>
      ) : search ? (
        <div
          className={cx(
            styles.search,
            searchDividerEnabled && styles.searchWithDivider,
            searchSplitEnabled && styles.searchSplit,
          )}
          data-search-divider={searchDividerEnabled ? 'true' : undefined}
          data-search-separator={searchAreaDecorated ? searchSeparatorMode : undefined}
        >
          {search}
        </div>
      ) : null}

      {searchSplitEnabled ? (
        <div className={styles.splitMainCard} data-search-separator="split-main">
          {tableMainContent}
        </div>
      ) : (
        tableMainContent
      )}
    </section>
  );
};
