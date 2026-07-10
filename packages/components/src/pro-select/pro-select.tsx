import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Select, Spin, Tooltip } from 'antd';
import type { SelectProps } from 'antd';
import type { DefaultOptionType, LabeledValue, RefSelectProps } from 'antd/es/select';
import { createTestId } from '@cvicse/react-utils';
import { useLocale } from '../locale/index.js';
import { useStyles } from './style/index.js';

type ProSelectRef = HTMLSpanElement | RefSelectProps;
type SelectOption = DefaultOptionType;
type SelectOptions = NonNullable<SelectProps['options']>;
type ResolvedFieldNames = {
  label: string;
  value: string;
  options: string;
};
type SelectOptionRecord = Record<string, unknown>;
type InternalProps = ProSelectProps & { 'data-testid'?: string };

const EMPTY_OPTIONS: SelectOptions = [];
const READONLY_EMPTY_TEXT = '-';
const DEFAULT_FIELD_NAMES: ResolvedFieldNames = {
  label: 'label',
  value: 'value',
  options: 'options',
};

export interface ProSelectProps extends Omit<SelectProps, 'mode' | 'data-testid'> {
  /**
   * 下拉框模式，屏蔽了 combobox 外部不可用模式
   * 默认值：未设置
   */
  mode?: 'multiple' | 'tags';
  /**
   * 只读模式，仅显示文本标签
   * 开启时 ref 指向外层 span，Select 实例方法不可用
   * 默认值：`false`
   */
  readonly?: boolean;
  /**
   * 远程搜索函数，返回 options 数组。开启后内置 debounce 逻辑
   */
  onRemoteSearch?: (keyword: string) => Promise<SelectProps['options']>;
  /**
   * 远程搜索防抖延迟（毫秒）
   * 默认值：`300`
   */
  searchDebounce?: number;
  /**
   * 远程搜索发生错误时的回调
   */
  onSearchError?: (error: unknown) => void;
  /**
   * 当选中项文字因宽度受限而省略时，自动显示 Tooltip
   * 仅对单选模式下的 label 生效（基于 antd 5.11+ labelRender）
   * 默认值：`false`
   */
  ellipsisTooltip?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
  /** 只读态宿主元素隐藏控制 */
  hidden?: boolean;
}

// ─── 省略 Tooltip label 渲染器 ─────────────────────────────────────────────────

interface EllipsisLabelRendererProps {
  label: React.ReactNode;
}

/**
 * 检测文字是否溢出，溢出时才展示 Tooltip。
 * 仅用于单选 labelRender 场景。
 */
const EllipsisLabelRenderer: React.FC<EllipsisLabelRendererProps> = ({ label }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [isOverflow, setIsOverflow] = useState(false);

  const handleMouseEnter = useCallback(() => {
    const el = spanRef.current;
    if (el) {
      setIsOverflow(el.scrollWidth > el.clientWidth);
    }
  }, []);

  return (
    <Tooltip title={isOverflow ? label : null} placement="top">
      <span
        ref={spanRef}
        onMouseEnter={handleMouseEnter}
        style={{
          display: 'block',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </Tooltip>
  );
};

// ─── 工具函数 ──────────────────────────────────────────────────────────────────

const defaultGetPopupContainer = (triggerNode: HTMLElement) =>
  triggerNode.parentElement ?? document.body;

function getMergedFieldNames(fieldNames?: SelectProps['fieldNames']): ResolvedFieldNames {
  return {
    ...DEFAULT_FIELD_NAMES,
    ...(fieldNames ?? {}),
  };
}

function isLabeledValue(value: unknown): value is LabeledValue {
  return value !== null && value !== undefined && typeof value === 'object' && 'value' in value;
}

function getOptionRecord(option: SelectOption): SelectOptionRecord {
  return option as SelectOptionRecord;
}

function isOptionGroup(option: SelectOption, fieldNames: ResolvedFieldNames): boolean {
  const optionRecord = getOptionRecord(option);
  return Array.isArray(optionRecord[fieldNames.options]);
}

function getOptionChildren(option: SelectOption, fieldNames: ResolvedFieldNames): SelectOption[] {
  const optionRecord = getOptionRecord(option);
  const children = optionRecord[fieldNames.options];
  return Array.isArray(children) ? (children as SelectOption[]) : EMPTY_OPTIONS;
}

function getOptionValue(option: SelectOption, fieldNames: ResolvedFieldNames): unknown {
  return getOptionRecord(option)[fieldNames.value];
}

function getOptionLabel(
  option: SelectOption,
  fieldNames: ResolvedFieldNames,
): React.ReactNode | undefined {
  return getOptionRecord(option)[fieldNames.label] as React.ReactNode | undefined;
}

function findOptionLabel(
  options: SelectOptions,
  rawValue: unknown,
  fieldNames: ResolvedFieldNames,
): React.ReactNode | undefined {
  for (const option of options) {
    if (!option) {
      continue;
    }

    if (isOptionGroup(option, fieldNames)) {
      const nestedLabel = findOptionLabel(
        getOptionChildren(option, fieldNames),
        rawValue,
        fieldNames,
      );
      if (nestedLabel !== undefined) {
        return nestedLabel;
      }
      continue;
    }

    if (getOptionValue(option, fieldNames) === rawValue) {
      return getOptionLabel(option, fieldNames);
    }
  }

  return undefined;
}

function resolveReadonlyItemLabel(
  item: unknown,
  options: SelectOptions,
  fieldNames: ResolvedFieldNames,
): React.ReactNode {
  if (isLabeledValue(item) && item.label !== undefined && item.label !== null) {
    return item.label;
  }

  const rawValue = isLabeledValue(item) ? item.value : item;
  const optionLabel = findOptionLabel(options, rawValue, fieldNames);
  if (optionLabel !== undefined && optionLabel !== null) {
    return optionLabel;
  }

  return rawValue ?? READONLY_EMPTY_TEXT;
}

function renderReadonlyValue(
  value: SelectProps['value'],
  options: SelectOptions,
  fieldNames: ResolvedFieldNames,
): React.ReactNode {
  if (value === undefined || value === null) {
    return READONLY_EMPTY_TEXT;
  }

  const items = Array.isArray(value) ? value : [value];
  const labels = items.map((item) => resolveReadonlyItemLabel(item, options, fieldNames));

  return labels.map((label, index) => {
    const item = items[index];
    const rawValue = isLabeledValue(item) ? item.value : item;
    const key = `${String(rawValue ?? 'empty')}-${index}`;
    return (
      <React.Fragment key={key}>
        {label}
        {index < labels.length - 1 ? ', ' : null}
      </React.Fragment>
    );
  });
}

// ─── 主组件 ────────────────────────────────────────────────────────────────────

export const ProSelect = forwardRef<ProSelectRef, ProSelectProps>((rawProps, ref) => {
  const props = rawProps as InternalProps;
  const {
    className,
    dataTestid,
    options: propsOptions,
    getPopupContainer,
    mode,
    readonly = false,
    onRemoteSearch,
    searchDebounce = 300,
    ellipsisTooltip = false,
    value,
    loading: propsLoading,
    onSearch: propsOnSearch,
    notFoundContent: propsNotFoundContent,
    virtual: propsVirtual,
    filterOption: propsFilterOption,
    showSearch: propsShowSearch,
    onSearchError,
    fieldNames,
    style,
    id,
    hidden,
    title,
    classNames,
    popupClassName,
    dropdownClassName,
    ...restProps
  } = props;

  const { styles, cx } = useStyles();
  const locale = useLocale('ProSelect');
  const mergedFieldNames = useMemo(() => getMergedFieldNames(fieldNames), [fieldNames]);
  const [remoteOptions, setRemoteOptions] = useState<SelectProps['options']>(undefined);
  const [loading, setLoading] = useState(false);
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);
  const searchVersionRef = useRef(0);

  const clearPendingSearch = useCallback((invalidateInFlight: boolean) => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
      searchTimerRef.current = null;
    }
    if (invalidateInFlight) {
      searchVersionRef.current += 1;
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearPendingSearch(true);
    };
  }, [clearPendingSearch]);

  useEffect(() => {
    if (!onRemoteSearch) {
      clearPendingSearch(true);
      setRemoteOptions(undefined);
      setLoading(false);
    }
  }, [clearPendingSearch, onRemoteSearch]);

  const mergedClassName = cx('cvicse-pro-select', styles.root, className);
  const readonlyClassName = cx(mergedClassName, 'cvicse-pro-select-readonly', styles.readonly);
  const popupRootClassName = cx(
    'cvicse-pro-select-popup',
    styles.popup,
    classNames?.popup?.root,
    popupClassName,
    dropdownClassName,
  );
  const mergedClassNames = useMemo(
    () => ({
      ...classNames,
      popup: {
        ...(classNames?.popup ?? {}),
        root: popupRootClassName,
      },
    }),
    [classNames, popupRootClassName],
  );
  const testId = props['data-testid'] ?? createTestId(dataTestid ?? 'pro-select', 'select');
  const mergedGetPopupContainer = getPopupContainer ?? defaultGetPopupContainer;
  const mergedOptions =
    (onRemoteSearch ? (remoteOptions ?? propsOptions) : propsOptions) ?? EMPTY_OPTIONS;
  const searchEnabled = Boolean(onRemoteSearch || propsShowSearch);

  const handleSearch = useCallback(
    (keyword: string) => {
      propsOnSearch?.(keyword);

      if (!onRemoteSearch) {
        return;
      }

      clearPendingSearch(false);

      if (!keyword) {
        clearPendingSearch(true);
        if (mountedRef.current) {
          setRemoteOptions(undefined);
          setLoading(false);
        }
        return;
      }

      searchTimerRef.current = setTimeout(async () => {
        searchTimerRef.current = null;
        const currentVersion = searchVersionRef.current + 1;
        searchVersionRef.current = currentVersion;

        if (mountedRef.current) {
          setLoading(true);
        }

        try {
          const results = await onRemoteSearch(keyword);
          if (mountedRef.current && currentVersion === searchVersionRef.current) {
            setRemoteOptions(results);
          }
        } catch (error) {
          if (mountedRef.current && currentVersion === searchVersionRef.current) {
            onSearchError?.(error);
          }
        } finally {
          if (mountedRef.current && currentVersion === searchVersionRef.current) {
            setLoading(false);
          }
        }
      }, searchDebounce);
    },
    [clearPendingSearch, onRemoteSearch, onSearchError, propsOnSearch, searchDebounce],
  );

  // 单选 ellipsisTooltip 的 labelRender（仅在非多选模式下生效）
  const ellipsisLabelRender = useCallback(
    (option: { label?: React.ReactNode }) => <EllipsisLabelRenderer label={option.label} />,
    [],
  );

  if (readonly) {
    return (
      <span
        ref={ref as React.Ref<HTMLSpanElement>}
        id={id}
        hidden={hidden}
        title={title}
        className={readonlyClassName}
        style={style}
        data-testid={testId}
        aria-readonly="true"
      >
        {renderReadonlyValue(value, mergedOptions, mergedFieldNames)}
      </span>
    );
  }

  return (
    <Select
      ref={ref as React.Ref<RefSelectProps>}
      id={id}
      title={title}
      className={mergedClassName || undefined}
      classNames={mergedClassNames}
      style={style}
      data-testid={testId}
      options={mergedOptions}
      getPopupContainer={mergedGetPopupContainer}
      mode={mode}
      onSearch={searchEnabled ? handleSearch : undefined}
      filterOption={onRemoteSearch ? false : propsFilterOption}
      showSearch={onRemoteSearch ? true : propsShowSearch}
      loading={loading || propsLoading}
      notFoundContent={
        loading ? (
          <Spin size="small" />
        ) : propsNotFoundContent !== undefined ? (
          propsNotFoundContent
        ) : (
          locale.emptyText
        )
      }
      virtual={propsVirtual}
      value={value}
      fieldNames={fieldNames}
      labelRender={ellipsisTooltip && !mode ? ellipsisLabelRender : undefined}
      {...restProps}
    />
  );
});

ProSelect.displayName = 'ProSelect';
