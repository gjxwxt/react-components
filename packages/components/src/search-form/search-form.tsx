import React from 'react';
import { DatePicker, Form, Input, Space } from 'antd';
import type { FormInstance, FormProps, SelectProps } from 'antd';
import { SearchOutlined, ReloadOutlined, DownOutlined } from '@ant-design/icons';

import { ProButton } from '../pro-button/index.js';
import { ProComponentsConfigContext } from '../pro-config-provider/index.js';
import {
  cancelScheduledFrame,
  getComputedStyleSafe,
  getResizeObserverConstructor,
  scheduleFrame,
} from '../shared/runtime.js';
import { useLocale } from '../locale/useLocale.js';
import { ProSelect } from '../pro-select/index.js';
import { useStyles } from './style/index.js';

type SearchFormBuiltinFieldType = 'text' | 'select' | 'date' | 'dateRange';
type SearchFormFieldType = SearchFormBuiltinFieldType | string;
// 补齐 AntD label 冒号及其右侧留白，保证输入控件起始线稳定对齐。
const LABEL_SUFFIX_OFFSET = 12;
const SEARCH_FORM_PICKER_POPUP_CLASS = 'cvicse-search-form-picker-popup';
const EMPTY_VALUES = {};

export type DependencyStateResolver =
  | boolean
  | Record<string, boolean>
  | ((sourceValue: unknown, values: Record<string, unknown>) => boolean);

export interface SearchFormDependency {
  /** 触发联动的源字段 name */
  source: string;
  /** 被联动控制的目标字段 name */
  target: string;
  /** 当源字段的值匹配 keys 时，更新目标字段的 options */
  optionsMap?: Record<string, SelectProps['options']>;
  /** 控制目标字段的显隐。支持静态 boolean，值映射字典，或自定义函数 */
  hidden?: DependencyStateResolver;
  /** 控制目标字段的禁用状态。支持静态 boolean，值映射字典，或自定义函数 */
  disabled?: DependencyStateResolver;
  /** 当源字段的值发生变化时，自动清空目标字段的值 */
  resetOnSourceChange?: boolean;
}

const resolveDependencyState = (
  resolver: DependencyStateResolver | undefined,
  sourceValue: unknown,
  values: Record<string, unknown>,
): boolean | undefined => {
  if (resolver === undefined) return undefined;
  if (typeof resolver === 'function') {
    return resolver(sourceValue, values);
  }
  if (typeof resolver === 'object' && resolver !== null) {
    return resolver[String(sourceValue)] ?? false;
  }
  return Boolean(resolver);
};

const normalizeCssLength = (value: number | string | undefined): string | undefined => {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
};

const setCssLengthVariable = (
  styleObject: React.CSSProperties,
  variableName: string,
  value: number | string | undefined,
) => {
  const normalizedValue = normalizeCssLength(value);
  if (normalizedValue !== undefined) {
    (styleObject as Record<string, unknown>)[variableName] = normalizedValue;
  }
};

const mergePickerPopupProps = (
  componentProps: Record<string, unknown> | undefined,
  scopedPopupClassName: string,
) => {
  const {
    popupClassName: legacyPopupClassName,
    classNames: rawClassNames,
    ...restComponentProps
  } = (componentProps ?? {}) as Record<string, unknown> & {
    popupClassName?: string;
    classNames?: Record<string, unknown>;
  };
  const resolvedClassNames: Record<string, unknown> =
    typeof rawClassNames === 'object' && rawClassNames !== null ? rawClassNames : {};
  const resolvedPopupClassNames: Record<string, unknown> =
    typeof resolvedClassNames['popup'] === 'object' && resolvedClassNames['popup'] !== null
      ? (resolvedClassNames['popup'] as Record<string, unknown>)
      : {};
  const existingPopupRootClassName =
    typeof resolvedPopupClassNames['root'] === 'string'
      ? resolvedPopupClassNames['root']
      : undefined;

  return {
    ...restComponentProps,
    classNames: {
      ...resolvedClassNames,
      popup: {
        ...resolvedPopupClassNames,
        root: [scopedPopupClassName, existingPopupRootClassName, legacyPopupClassName]
          .filter(Boolean)
          .join(' '),
      },
    },
  };
};

export interface SearchFormFieldRenderContext {
  field: SearchFormField;
  values: Record<string, unknown>;
  form: FormInstance;
}

// 动态 componentProps 的内部读取辅助结构，用于安全提取常见 UI 字段。
type SearchFormComponentPropsLike = Record<string, unknown> & {
  className?: string;
  placeholder?: string | [string, string];
};

export type SearchFormField = {
  name: string;
  label: string;
  type: SearchFormFieldType;
  hidden?: boolean;
  placeholder?: string;
  options?: SelectProps['options'];
  component?: React.ComponentType<Record<string, unknown>>;
  componentProps?: Record<string, unknown>;
  render?: (context: SearchFormFieldRenderContext) => React.ReactNode;
  [key: string]: unknown;
};

export type SearchFormComponentRegistry = Record<
  string,
  React.ComponentType<Record<string, unknown>>
>;

export interface SearchFormActionMeta {
  resetPage: boolean;
  page: number;
  trigger: 'search' | 'reset';
}

export interface SearchFormRef {
  form: FormInstance;
  submit: () => void;
  reset: () => void;
  getValues: () => Record<string, unknown>;
  setValues: (values: Record<string, unknown>) => void;
}

export interface SearchFormProps extends Omit<
  FormProps,
  'onFinish' | 'onReset' | 'form' | 'data-testid' | 'labelAlign'
> {
  /** 搜索表单的字段配置数组 */
  fields: SearchFormField[];
  /** 点击查询或回车时的回调 */
  onSearch?: (values: Record<string, unknown>, meta: SearchFormActionMeta) => void;
  /** 点击重置时的回调 */
  onReset?: (values: Record<string, unknown>, meta: SearchFormActionMeta) => void;
  /** 是否支持在输入框聚焦时按下回车触发搜索（默认 true） */
  submitOnEnter?: boolean;
  /** 是否过滤掉表单结果中的空值（null, undefined, ""） */
  stripEmptyValues?: boolean;
  /** 提交前自定义格式化表单数据钩子 */
  normalizeValues?: (values: Record<string, unknown>) => Record<string, unknown>;
  /** 触发搜索时是否将 meta 中的 resetPage 标志位置为 true */
  resetPageOnSearch?: boolean;
  /** 触发重置时是否将 meta 中的 resetPage 标志位置为 true */
  resetPageOnReset?: boolean;
  /** 操作按钮区的对齐方式（默认 right） */
  actionsAlign?: 'left' | 'right';
  /** 弹性模式下字段最小宽度，未传时由 CSS 变量 --cvicse-search-form-field-min-width 决定 */
  fieldMinWidth?: number | string;
  /**
   * 单个字段的最大宽度（超出后不再伸展）。
   * 支持纯数字（默认 px）或带单位的字符串（如 '320px', '20rem'）。
   */
  fieldMaxWidth?: number | string;
  /**
   * 表单项 Label 的固定宽度。当设置为 `'auto'` 时，表单将自动测量同一层级中最长的 Label 宽度并对齐。
   * 支持纯数字（默认 px）或带单位的字符串（如 '80px', '5em'）。
   */
  labelWidth?: number | string | 'auto';
  /** 标签文字对齐方式，默认 right */
  labelAlign?: 'left' | 'center' | 'right';
  /** 固定列模式，每行列数；传入后忽略 fieldMinWidth / fieldMaxWidth */
  columns?: number;
  /** 是否开启超过行数自动折叠能力 */
  collapsible?: boolean;
  /** 当前是否折叠收起（受控模式） */
  collapsed?: boolean;
  /** 默认是否折叠收起（非受控模式，默认 true） */
  defaultCollapsed?: boolean;
  /** 折叠状态发生变化时的回调 */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** 收起状态下最多展示的表单项数量（默认 3） */
  collapseRenderCount?: number;
  /** 自定义展开按钮文案 */
  expandText?: React.ReactNode;
  /** 自定义收起按钮文案 */
  collapseText?: React.ReactNode;
  /** 局部注册自定义组件，匹配 fields 里的 type */
  componentRegistry?: SearchFormComponentRegistry;
  /** 加载状态，触发时查询按钮显示 loading */
  loading?: boolean;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
  /** 表单项联动依赖配置 */
  dependencies?: SearchFormDependency[];
}

const removeEmptyValues = (values: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(values).filter(
      ([, value]) => value !== undefined && value !== null && value !== '',
    ),
  );

const getComponentClassName = (componentProps?: Record<string, unknown>): string | undefined =>
  typeof (componentProps as SearchFormComponentPropsLike | undefined)?.className === 'string'
    ? (componentProps as SearchFormComponentPropsLike).className
    : undefined;

const getComponentPlaceholder = (componentProps?: Record<string, unknown>): string | undefined =>
  typeof (componentProps as SearchFormComponentPropsLike | undefined)?.placeholder === 'string'
    ? ((componentProps as SearchFormComponentPropsLike).placeholder as string)
    : undefined;

const getRangePlaceholder = (
  componentProps?: Record<string, unknown>,
): [string, string] | undefined => {
  const placeholder = (componentProps as SearchFormComponentPropsLike | undefined)?.placeholder;
  return Array.isArray(placeholder) ? (placeholder as [string, string]) : undefined;
};

const toggleCollapsedState = ({
  mergedCollapsed,
  isCollapsedControlled,
  setInnerCollapsed,
  onCollapsedChange,
}: {
  mergedCollapsed: boolean;
  isCollapsedControlled: boolean;
  setInnerCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  onCollapsedChange?: (collapsed: boolean) => void;
}) => {
  const next = !mergedCollapsed;
  if (!isCollapsedControlled) setInnerCollapsed(next);
  onCollapsedChange?.(next);
};

const createMeasureNode = (document: Document) => {
  const measureNode = document.createElement('span');
  measureNode.style.position = 'absolute';
  measureNode.style.visibility = 'hidden';
  measureNode.style.pointerEvents = 'none';
  measureNode.style.whiteSpace = 'nowrap';
  document.body.appendChild(measureNode);

  return measureNode;
};

const measureLabelTextWidth = (labelElement: HTMLLabelElement, measureNode: HTMLSpanElement) => {
  const computedStyle = getComputedStyleSafe(labelElement);

  if (!computedStyle) {
    return 0;
  }

  measureNode.textContent = labelElement.textContent ?? '';
  measureNode.style.font = computedStyle.font;
  measureNode.style.fontSize = computedStyle.fontSize;
  measureNode.style.fontWeight = computedStyle.fontWeight;
  measureNode.style.fontFamily = computedStyle.fontFamily;
  measureNode.style.letterSpacing = computedStyle.letterSpacing;
  measureNode.style.textTransform = computedStyle.textTransform;
  measureNode.style.lineHeight = computedStyle.lineHeight;

  return measureNode.getBoundingClientRect().width;
};

const resolveAutoLabelWidth = (labels: HTMLLabelElement[]) => {
  if (!labels.length) return 0;

  const document = labels[0]?.ownerDocument;
  if (!document?.body) return 0;

  const measureNode = createMeasureNode(document);

  try {
    // 这里量的是 label 文本的天然宽度，而不是渲染后的 label 盒子宽度，
    // 避免把上一次算出来的统一宽度再次带回本轮计算，造成宽度不断变大。
    const maxLabelTextWidth = labels.reduce((maxWidth, labelElement) => {
      const width = measureLabelTextWidth(labelElement, measureNode);
      return Math.max(maxWidth, width);
    }, 0);

    return maxLabelTextWidth + LABEL_SUFFIX_OFFSET;
  } finally {
    document.body.removeChild(measureNode);
  }
};

const SearchFormInner: React.ForwardRefRenderFunction<SearchFormRef, SearchFormProps> = (
  {
    fields = [],
    onSearch,
    onReset,
    submitOnEnter = true,
    stripEmptyValues = false,
    normalizeValues,
    resetPageOnSearch = true,
    resetPageOnReset = true,
    actionsAlign = 'right',
    fieldMinWidth,
    fieldMaxWidth,
    labelWidth = 'auto',
    labelAlign = 'right',
    columns,
    collapsible = false,
    collapsed,
    defaultCollapsed = true,
    onCollapsedChange,
    collapseRenderCount = 3,
    expandText,
    collapseText,
    componentRegistry,
    loading = false,
    dataTestid,
    ['data-testid']: explicitDataTestid,
    className,
    dependencies,
    onValuesChange,
    ...formProps
  },
  ref,
) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('SearchForm');
  const mergedExpandText = expandText ?? locale.expandText;
  const mergedCollapseText = collapseText ?? locale.collapseText;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const latestValuesRef = React.useRef<Record<string, unknown>>({});
  const componentsConfig = React.useContext(ProComponentsConfigContext);
  const [form] = Form.useForm();
  const [autoLabelWidth, setAutoLabelWidth] = React.useState<number | null>(null);
  /**
   * 用于在 form.resetFields 后强制重新测量 label 宽度，避免 label 位置跳动。
   * 不可删，否则 reset 后 label 可能左移。
   */
  const [resetCount, setResetCount] = React.useState(0);
  const values = (Form.useWatch([], form) ?? EMPTY_VALUES) as Record<string, unknown>;
  const isCollapsedControlled = collapsed !== undefined;
  const [innerCollapsed, setInnerCollapsed] = React.useState(
    Boolean(collapsible && defaultCollapsed),
  );
  const mergedCollapsed = collapsible && (isCollapsedControlled ? collapsed : innerCollapsed);
  const mergedRegistry = React.useMemo(
    () => ({
      ...(componentsConfig.componentRegistry ?? {}),
      ...(componentRegistry ?? {}),
    }),
    [componentRegistry, componentsConfig.componentRegistry],
  );

  const dependencyResult = React.useMemo(() => {
    const optionsMap = new Map<string, SelectProps['options']>();
    const hiddenMap = new Map<string, boolean>();
    const disabledMap = new Map<string, boolean>();

    dependencies?.forEach((dependency) => {
      const sourceValue = values[dependency.source];
      const targetKey = dependency.target;

      if (dependency.optionsMap) {
        optionsMap.set(targetKey, dependency.optionsMap[String(sourceValue)] ?? []);
      }

      const hidden = resolveDependencyState(dependency.hidden, sourceValue, values);
      if (hidden !== undefined) hiddenMap.set(targetKey, hidden);

      const disabled = resolveDependencyState(dependency.disabled, sourceValue, values);
      if (disabled !== undefined) disabledMap.set(targetKey, disabled);
    });

    return { optionsMap, hiddenMap, disabledMap };
  }, [dependencies, values]);

  const previousSourceValuesRef = React.useRef<Record<string, unknown>>({});

  const clearSourceValueCache = React.useCallback(() => {
    previousSourceValuesRef.current = {};
  }, []);

  const applyDependencyResets = React.useCallback(
    (changedValues: Record<string, unknown>, allValues: Record<string, unknown>) => {
      if (!dependencies?.length) return;

      dependencies.forEach((dependency) => {
        if (!dependency.resetOnSourceChange || !(dependency.source in changedValues)) {
          return;
        }

        if (dependency.target in changedValues) return;

        const sourceKey = `${dependency.source}->${dependency.target}`;
        const previousValue = previousSourceValuesRef.current[sourceKey];
        const currentValue = allValues[dependency.source];

        const shouldReset =
          previousValue === undefined ? currentValue !== undefined : previousValue !== currentValue;

        if (shouldReset) {
          form.setFieldValue(dependency.target, undefined);
        }

        previousSourceValuesRef.current[sourceKey] = currentValue;
      });
    },
    [dependencies, form],
  );

  const handleValuesChange = React.useCallback(
    (changedValues: Record<string, unknown>, allValues: Record<string, unknown>) => {
      applyDependencyResets(changedValues, allValues);
      onValuesChange?.(changedValues, allValues);
    },
    [applyDependencyResets, onValuesChange],
  );

  const normalizeResult = React.useCallback(
    (nextValues: Record<string, unknown>) => {
      const normalized = normalizeValues ? normalizeValues(nextValues) : nextValues;
      return stripEmptyValues ? removeEmptyValues(normalized) : normalized;
    },
    [normalizeValues, stripEmptyValues],
  );
  const normalizeIncomingValues = React.useCallback(
    (nextValues: Record<string, unknown>) =>
      normalizeValues ? normalizeValues(nextValues) : nextValues,
    [normalizeValues],
  );

  latestValuesRef.current = {
    ...latestValuesRef.current,
    ...form.getFieldsValue(true),
  };

  const handleFinish = (nextValues: Record<string, unknown>) => {
    onSearch?.(normalizeResult(nextValues), {
      resetPage: resetPageOnSearch,
      page: 1,
      trigger: 'search',
    });
  };

  const handleReset = React.useCallback(() => {
    form.resetFields();
    clearSourceValueCache();
    latestValuesRef.current = form.getFieldsValue(true);
    setResetCount((c) => c + 1);
    onReset?.(normalizeResult(latestValuesRef.current), {
      resetPage: resetPageOnReset,
      page: 1,
      trigger: 'reset',
    });
  }, [form, clearSourceValueCache, normalizeResult, onReset, resetPageOnReset]);

  React.useImperativeHandle(
    ref,
    () => ({
      form,
      submit: () => form.submit(),
      reset: handleReset,
      getValues: () =>
        normalizeResult({ ...form.getFieldsValue(true), ...latestValuesRef.current }),
      setValues: (nextValues) => {
        const normalizedValues = normalizeIncomingValues(nextValues);
        latestValuesRef.current = {
          ...latestValuesRef.current,
          ...normalizedValues,
        };
        form.setFieldsValue(normalizedValues);
        // 命令式赋值也需要显式触发联动依赖
        applyDependencyResets(
          normalizedValues,
          form.getFieldsValue(true) as Record<string, unknown>,
        );
      },
    }),
    [applyDependencyResets, form, handleReset, normalizeIncomingValues, normalizeResult],
  );

  const handleKeyDown: React.KeyboardEventHandler<HTMLFormElement> = (event) => {
    if (!submitOnEnter && event.key === 'Enter') {
      event.preventDefault();
    }
  };

  const renderField = (field: SearchFormField) => {
    const {
      type,
      name,
      label,
      render,
      component,
      componentProps,
      options: staticOptions,
      placeholder,
      ...restConfig
    } = field;
    const componentClassName = getComponentClassName(componentProps);
    const mergedPickerPopupClassName = cx(SEARCH_FORM_PICKER_POPUP_CLASS, styles.pickerPopup);

    const dependencyOptions = dependencyResult.optionsMap.get(name);
    const options = dependencyOptions ?? staticOptions;

    const dependencyDisabled = dependencyResult.disabledMap.get(name);
    const disabled =
      dependencyDisabled !== undefined
        ? dependencyDisabled
        : componentProps?.disabled !== undefined
          ? (componentProps.disabled as boolean)
          : (restConfig.disabled as boolean | undefined);

    if (render) return render({ field, values, form });

    const resolvedComponent = component ?? mergedRegistry[type];
    if (resolvedComponent) {
      return React.createElement(resolvedComponent, {
        ...restConfig,
        ...componentProps,
        options,
        disabled,
      });
    }

    if (type === 'select') {
      const selectPlaceholder =
        placeholder !== undefined ? placeholder : getComponentPlaceholder(componentProps);

      return (
        <ProSelect
          {...restConfig}
          {...componentProps}
          placeholder={selectPlaceholder}
          options={options}
          disabled={disabled}
          aria-label={label}
          data-testid={`search-form-${name}-select`}
        />
      );
    }

    if (type === 'date') {
      const pickerProps = mergePickerPopupProps(componentProps, mergedPickerPopupClassName);

      return (
        <DatePicker
          placeholder={placeholder}
          aria-label={label}
          {...restConfig}
          {...pickerProps}
          disabled={disabled}
          className={cx(styles.fullWidthControl, componentClassName)}
        />
      );
    }

    if (type === 'dateRange') {
      const rangePlaceholder = getRangePlaceholder(componentProps)
        ? getRangePlaceholder(componentProps)
        : placeholder
          ? ([placeholder, placeholder] as [string, string])
          : undefined;
      const rangePickerProps = mergePickerPopupProps(componentProps, mergedPickerPopupClassName);

      return (
        <DatePicker.RangePicker
          placeholder={rangePlaceholder}
          aria-label={label}
          {...restConfig}
          {...rangePickerProps}
          disabled={disabled}
          className={cx(styles.fullWidthControl, componentClassName)}
        />
      );
    }

    return (
      <Input
        placeholder={placeholder}
        aria-label={label}
        {...restConfig}
        {...componentProps}
        disabled={disabled}
        data-testid={`search-form-${name}-input`}
      />
    );
  };

  // 统一与组件库其余组件的约定：显式传入 data-testid 时优先级最高。
  const testId = explicitDataTestid ?? dataTestid ?? 'search-form';
  // 将 scope 前缀统一派生到内部子节点，避免多实例时 testid 碰撞。
  const createScopedTestId = (suffix: string) => `${testId}-${suffix}`;
  const mergedClassName = cx('cvicse-search-form', className, styles.root);
  const normalizedCollapseCount = Math.max(1, Math.floor(collapseRenderCount));
  const renderedFields = React.useMemo(
    () => fields.filter((field) => !field.hidden && !dependencyResult.hiddenMap.get(field.name)),
    [fields, dependencyResult.hiddenMap],
  );
  const visibleFields =
    collapsible && mergedCollapsed
      ? renderedFields.slice(0, normalizedCollapseCount)
      : renderedFields;
  const visibleFieldSignature = React.useMemo(
    () => visibleFields.map((field) => `${field.name}:${field.label}`).join('|'),
    [visibleFields],
  );
  const canToggleCollapse = collapsible && renderedFields.length > normalizedCollapseCount;
  // 显式传 columns 时进入固定列模式；否则默认走弹性布局。
  const isColumnsMode = typeof columns === 'number' && Number.isFinite(columns) && columns > 0;
  const normalizedColumns = isColumnsMode ? Math.max(1, Math.floor(columns)) : 0;

  React.useLayoutEffect(() => {
    if (labelWidth !== 'auto') {
      setAutoLabelWidth(null);
      return;
    }

    const labels = rootRef.current?.querySelectorAll<HTMLLabelElement>(
      '.ant-form-item-label > label',
    );
    if (!labels?.length) {
      setAutoLabelWidth(null);
      return;
    }

    const measure = () => {
      const nextWidth = resolveAutoLabelWidth(Array.from(labels));
      const normalizedWidth = nextWidth > 0 ? nextWidth : null;
      setAutoLabelWidth((prev) => (prev === normalizedWidth ? prev : normalizedWidth));
    };

    // 先在当前布局完成后量一次，再在下一帧补量一次，
    // 可以让表单初次出现在延迟渲染容器里时，auto 宽度更稳定。
    measure();
    const frameHandle = scheduleFrame(() => {
      measure();
    });

    const ResizeObserverCtor = getResizeObserverConstructor();

    if (!ResizeObserverCtor) {
      return () => cancelScheduledFrame(frameHandle);
    }

    const observer = new ResizeObserverCtor(() => {
      measure();
    });
    labels.forEach((labelElement) => observer.observe(labelElement));

    return () => {
      cancelScheduledFrame(frameHandle);
      observer.disconnect();
    };
  }, [labelWidth, visibleFieldSignature, mergedCollapsed, resetCount]);
  const actionItemClassName = cx(
    'cvicse-search-form-actions',
    styles.actionItem,
    actionsAlign === 'right' ? styles.actionItemRight : styles.actionItemLeft,
  );
  const actionSpaceClassName = cx(
    styles.actionSpace,
    actionsAlign === 'right' ? styles.actionSpaceRight : styles.actionSpaceLeft,
  );
  const actionsNode = (
    <Form.Item className={actionItemClassName} data-testid={createScopedTestId('actions')}>
      <Space className={actionSpaceClassName}>
        <ProButton
          type="primary"
          htmlType="submit"
          icon={<SearchOutlined />}
          loading={loading}
          dataTestid={createScopedTestId('submit')}
        >
          {locale.searchText}
        </ProButton>
        <ProButton
          onClick={handleReset}
          icon={<ReloadOutlined />}
          dataTestid={createScopedTestId('reset')}
        >
          {locale.resetText}
        </ProButton>
        {canToggleCollapse ? (
          <ProButton
            type="link"
            size="small"
            className={styles.collapseToggle}
            onClick={() =>
              toggleCollapsedState({
                mergedCollapsed,
                isCollapsedControlled,
                setInnerCollapsed,
                onCollapsedChange,
              })
            }
            icon={
              <DownOutlined
                style={{
                  transition: 'transform 0.2s',
                  transform: mergedCollapsed ? 'rotate(0deg)' : 'rotate(180deg)',
                }}
              />
            }
            iconPosition="end"
            dataTestid={createScopedTestId('collapse-toggle')}
          >
            {mergedCollapsed ? mergedExpandText : mergedCollapseText}
          </ProButton>
        ) : null}
      </Space>
    </Form.Item>
  );
  const rootStyle = {
    ...((formProps.style as React.CSSProperties | undefined) ?? {}),
    ['--cvicse-search-form-label-align' as string]: labelAlign,
    ['--cvicse-search-form-label-justify' as string]:
      labelAlign === 'left' ? 'flex-start' : labelAlign === 'center' ? 'center' : 'flex-end',
  } as React.CSSProperties;

  setCssLengthVariable(rootStyle, '--cvicse-search-form-field-min-width', fieldMinWidth);
  setCssLengthVariable(rootStyle, '--cvicse-search-form-field-max-width', fieldMaxWidth);

  if (labelWidth === 'auto') {
    if (autoLabelWidth) {
      (rootStyle as Record<string, unknown>)['--cvicse-search-form-label-width'] =
        `${autoLabelWidth}px`;
    } else {
      (rootStyle as Record<string, unknown>)['--cvicse-search-form-label-width'] = 'auto';
    }
  } else {
    setCssLengthVariable(rootStyle, '--cvicse-search-form-label-width', labelWidth);
  }

  return (
    <div ref={rootRef} className={mergedClassName} data-testid={testId}>
      <Form
        form={form}
        layout="horizontal"
        onFinish={handleFinish}
        onKeyDown={handleKeyDown}
        onValuesChange={handleValuesChange}
        {...formProps}
        style={rootStyle}
        data-testid={createScopedTestId('form')}
      >
        <div
          className={cx(
            styles.fieldsWrap,
            isColumnsMode ? styles.fieldsWrapColumns : styles.fieldsWrapFlex,
          )}
          data-testid={createScopedTestId('fields')}
          data-layout-mode={isColumnsMode ? 'columns' : 'flex'}
          style={
            isColumnsMode
              ? ({
                  ['--cvicse-search-form-columns' as string]: String(normalizedColumns),
                } as React.CSSProperties)
              : undefined
          }
        >
          {fields
            .filter((field) => field.hidden || dependencyResult.hiddenMap.get(field.name))
            .map((field) => (
              <Form.Item key={field.name} name={field.name} hidden>
                <Input />
              </Form.Item>
            ))}
          {visibleFields.map((field) => (
            <Form.Item
              key={field.name}
              name={field.name}
              label={field.label}
              className={cx(
                styles.fieldItem,
                isColumnsMode ? styles.fieldItemColumns : styles.fieldItemFlex,
              )}
            >
              {renderField(field)}
            </Form.Item>
          ))}
          <div
            className={cx(
              styles.actionsWrap,
              isColumnsMode ? styles.actionsWrapColumns : styles.actionsWrapFlex,
              actionsAlign === 'right' ? styles.actionsWrapRight : styles.actionsWrapLeft,
            )}
            data-testid={createScopedTestId('actions-wrap')}
            data-layout-role="actions"
          >
            {actionsNode}
          </div>
        </div>
      </Form>
    </div>
  );
};

export const SearchForm = React.forwardRef<SearchFormRef, SearchFormProps>(SearchFormInner);

SearchForm.displayName = 'SearchForm';
