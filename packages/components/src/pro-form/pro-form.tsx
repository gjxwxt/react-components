import React from 'react';
import {
  AutoComplete,
  Checkbox,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Radio,
  Select,
  Switch,
  TimePicker,
  Tooltip,
} from 'antd';
import type { FormInstance, FormItemProps, FormProps, SelectProps } from 'antd';
import type { NamePath } from 'antd/es/form/interface';
import { QuestionCircleOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button/index.js';
import {
  ProComponentsConfigContext,
  type ProComponentRegistry,
} from '../pro-config-provider/index.js';
import { ProFormList } from '../pro-form-list/index.js';
import {
  getValueAtNamePath,
  hasValueAtNamePath,
  normalizeNamePath,
  serializeNamePath,
} from '../shared/form-path.js';
import { useLocale } from '../locale/useLocale.js';
import { useStyles } from './style/index.js';

/** 内置表单字段类型 */
type ProFormBuiltinFieldType =
  | 'autoComplete'
  | 'input'
  | 'textarea'
  | 'select'
  | 'multiSelect'
  | 'radio'
  | 'checkbox'
  | 'checkboxGroup'
  | 'number'
  | 'switch'
  | 'date'
  | 'time'
  | 'dateRange';

/** 表单字段类型，支持内置类型或通过组件注册表扩展的自定义类型 */
type ProFormFieldType = ProFormBuiltinFieldType | string;
export type ProFormLabelPosition = 'left' | 'right' | 'top';

/** 字段隐藏解析器，支持静态布尔值或根据表单当前值动态计算 */
type HiddenResolver = boolean | ((values: Record<string, unknown>) => boolean);

/** 依赖项隐藏解析器，支持静态布尔值、值映射表或自定义计算函数 */
type DependencyHiddenResolver =
  | boolean
  | Record<string, boolean>
  | ((sourceValue: unknown, values: Record<string, unknown>) => boolean);

/**
 * 表单联动依赖配置
 * 用于在一个字段（源）的值发生变化时，自动控制另一个字段（目标）的属性（如隐藏状态、选项列表）
 */
export interface ProFormDependency {
  /** 触发联动的源字段 key/name */
  source: NamePath;
  /** 被联动控制的目标字段 key/name */
  target: NamePath;
  /** 当源字段值变化时，目标字段对应的 options 字典映射表 */
  optionsMap?: Record<string, NonNullable<SelectProps['options']>>;
  /** 当源字段值变化时，控制目标字段是否隐藏的解析规则 */
  hidden?: DependencyHiddenResolver;
  /** 当源字段值变化时，是否自动清空目标字段的值，默认为 false */
  resetOnSourceChange?: boolean;
}

/** 字段自定义渲染的上下文对象 */
export interface ProFormFieldRenderContext {
  /** 当前正在渲染的字段配置对象 */
  field: ProFormField;
  /** 表单当前所有的内部值快照 */
  values: Record<string, unknown>;
  /** 当前的表单实例（Ant Design FormInstance） */
  form: FormInstance;
  /** 当前字段是否处于只读状态（综合了表单级和字段级的 readonly 计算结果） */
  readonly: boolean;
  /** 可选的行索引（用于 DynamicForm 等行级渲染场景） */
  rowIndex?: number;
}

/**
 * ProForm 表单字段定义
 * 描述如何渲染以及验证单个表单数据项
 *
 * ⚠️ `key` 和 `name` 至少需要提供其一，否则该字段会被跳过并输出开发态 warning。
 * 推荐优先使用 `key`，`name` 作为兼容写法保留。
 */
export interface ProFormField {
  /**
   * 字段唯一标识（推荐写法）。
   * `key` 和 `name` 至少提供其一，同时提供时以 `key` 为准。
   */
  key?: NamePath;
  /**
   * 字段唯一标识（兼容写法，推荐逐步迁移到 `key`）。
   * `key` 和 `name` 至少提供其一，同时提供时以 `key` 为准。
   */
  name?: NamePath;
  /** 字段的显示标签 */
  label: React.ReactNode;
  /** 字段类型标识，可选用内置类型或 componentRegistry 中注册的自定义类型名称 */
  type: ProFormFieldType;
  /** 是否强制当前字段为只读状态。优先级高于表单级的 readonly */
  readonly?: boolean;
  /** 当前字段在轻量网格布局下跨越的列数，默认 1 */
  colSpan?: number;
  /** 标签旁边的提示信息（会自动生成一个 Info 图标） */
  tooltip?: React.ReactNode;
  /** 控制字段是否隐藏（不占据 DOM，值仍保留） */
  hidden?: HiddenResolver;
  /** 输入提示信息（占位符） */
  placeholder?: string;
  /** 当类型为 select 或类似提供多选项组件时的可选项数组 */
  options?: SelectProps['options'];
  /** 针对当前字段覆盖挂载的自定义组件类 */
  component?: React.ComponentType<Record<string, unknown>>;
  /** 传递给 Antd Form.Item 的额外属性（排除了 name 与 label） */
  formItemProps?: Omit<FormItemProps, 'name' | 'label'>;
  /** 传递给实际控件组件（如 Input / Select）内部的额外属性集合 */
  componentProps?: Record<string, unknown>;
  /** 控件收集值的 prop 名称，例如 Switch 默认为 'checked'，一般组件为 'value' */
  valuePropName?: string;
  /** 针对当前字段的全权自定义渲染函数 */
  render?: (context: ProFormFieldRenderContext) => React.ReactNode;
  /** 当前字段根容器的内联样式 */
  style?: React.CSSProperties;
}

/**
 * ProForm 暴露给外部的 Ref 引用方法集合
 */
export interface ProFormRef {
  /** 暴露原始底层的 Ant Design Form 实例 */
  form: FormInstance;
  /** 获取当前表单所有有效的值集合（会应用 normalizeValues） */
  getValues: () => Record<string, unknown>;
  /** 手动为表单多个字段赋值 */
  setValues: (values: Record<string, unknown>) => void;
  /** 重置所有字段到 initialValues 状态 */
  resetFields: () => void;
  /** 触发全表单的校验，验证通过后返回表单数据对象 Promise */
  validate: () => Promise<Record<string, unknown>>;
}

/**
 * ProForm 表单组件属性
 */
export interface ProFormProps extends Omit<FormProps, 'onFinish' | 'fields'> {
  /** 结构化的字段定义数组，将依此顺序自动渲染表单项 */
  fields?: ProFormField[];
  /** 复杂的源、目标字段之间的联动规则配置数组 */
  dependencies?: ProFormDependency[];
  /** 扩展或覆盖局部的自定义组件注册表，通过 type 指定后自动映射渲染 */
  componentRegistry?: ProComponentRegistry;
  /** 将整个表单设置为全局只读模式 */
  readonly?: boolean;
  /** 轻量网格布局列数，仅在非 inline 布局生效。默认 1（关闭网格） */
  columns?: number;
  /** ProForm 根容器的样式 */
  style?: React.CSSProperties;
  /** 透传给内部底层 Form 组件的内联样式 */
  formStyle?: React.CSSProperties;
  /** 统一下发应用到所有 fields (Form.Item) 上的全局样式 */
  formItemStyle?: React.CSSProperties;
  /** horizontal 布局下统一标签宽度；不影响已传入 labelCol 的场景 */
  labelWidth?: number | string;
  /** 兼容 Vue 风格标签位置：left/right 保持 horizontal，top 等价 vertical */
  labelPosition?: ProFormLabelPosition;
  /** 整个表单的初始默认值字典 */
  initialValues?: Record<string, unknown>;
  /** 提交按钮展示的文字，默认为 '确定' */
  submitText?: string;
  /** 取消按钮展示的文字，默认为 '取消' */
  cancelText?: string;
  /** 自定义的底部操作区内容，若配置则覆盖默认的 submit / cancel 按钮组合 */
  operation?: React.ReactNode;
  footerAlign?: 'left' | 'center' | 'right';
  footerStyle?: React.CSSProperties;
  /** 是否显式展示底部的提交按钮区。不传时，编辑模式默认展示，readonly 模式默认隐藏 */
  showFootButton?: boolean;
  submitOnEnter?: boolean;
  /** 数据测试 ID (挂载于外容器的 data-testid 标识前缀) */
  dataTestid?: string;
  /** 单击提交按钮并通过了所有字段校验后触发的回调，参数注入最新校验后的安全值对象 */
  onSubmit?: (values: Record<string, unknown>, form: FormInstance) => void;
  /** 单击取消按钮触发的回调，内部已自动调用 resetFields */
  onCancel?: (values: Record<string, unknown>, form: FormInstance) => void;
  /** 统一值归一化入口，会作用于 onSubmit / onCancel / ref.getValues / ref.validate */
  normalizeValues?: (
    values: Record<string, unknown>,
    form: FormInstance,
  ) => Record<string, unknown>;
}

const renderLabel = (
  label: React.ReactNode,
  tooltip?: React.ReactNode,
  wrapperClassName?: string,
) => {
  if (!tooltip) return label;
  return (
    <span className={wrapperClassName}>
      {label}
      <Tooltip title={tooltip}>
        <QuestionCircleOutlined />
      </Tooltip>
    </span>
  );
};

const resolveFieldName = (field: Pick<ProFormField, 'key' | 'name'>): NamePath | null => {
  const resolved = field.key ?? field.name;
  const normalizedNamePath = normalizeNamePath(resolved);

  if (normalizedNamePath.length === 0 && process.env.NODE_ENV !== 'production') {
    console.warn(
      '[cvicse/react-components] ProFormField is missing both `key` and `name`. ' +
        'This field will be skipped. Please provide at least one identifier.',
    );
  }

  return normalizedNamePath.length > 0 ? (resolved ?? null) : null;
};

const normalizeLabelWidth = (labelWidth: ProFormProps['labelWidth']) => {
  if (labelWidth === undefined || labelWidth === null || labelWidth === '') {
    return undefined;
  }

  return typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth;
};

const PRO_FORM_LABEL_WIDTH_VARIABLE = '--cvicse-pro-form-label-width';
const PRO_FORM_FOOTER_OFFSET_VARIABLE = '--cvicse-pro-form-footer-offset';
const PRO_FORM_PICKER_POPUP_CLASS = 'cvicse-pro-form-picker-popup';

const mergePickerPopupProps = (
  componentProps: Record<string, unknown>,
  scopedPopupClassName: string,
) => {
  const {
    popupClassName: legacyPopupClassName,
    classNames: rawClassNames,
    ...restComponentProps
  } = componentProps as Record<string, unknown> & {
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

type ProFormItemLayoutContextValue = {
  useFixedLabelWidth: boolean;
};

const ProFormItemLayoutContext = React.createContext<ProFormItemLayoutContextValue>({
  useFixedLabelWidth: false,
});

const ProFormItemBase: React.FC<FormItemProps> = (props) => {
  const { useFixedLabelWidth } = React.useContext(ProFormItemLayoutContext);
  const { className, labelCol, label, noStyle } = props;
  const shouldUseFixedLabelWidthForItem =
    useFixedLabelWidth && !labelCol && !noStyle && label !== undefined;
  const mergedClassName = shouldUseFixedLabelWidthForItem
    ? [className, 'cvicse-pro-form-item-fixed-label'].filter(Boolean).join(' ')
    : className;

  return <Form.Item {...props} className={mergedClassName} />;
};

const ProFormItem = Object.assign(ProFormItemBase, {
  useStatus: Form.Item.useStatus,
});

const resolveHidden = (hidden: HiddenResolver | undefined, values: Record<string, unknown>) => {
  if (typeof hidden === 'function') {
    return hidden(values);
  }
  return Boolean(hidden);
};

const resolveDependencyHidden = (
  hidden: DependencyHiddenResolver | undefined,
  sourceValue: unknown,
  values: Record<string, unknown>,
): boolean | undefined => {
  if (hidden === undefined) return undefined;

  if (typeof hidden === 'function') {
    return hidden(sourceValue, values);
  }

  if (typeof hidden === 'object' && hidden !== null) {
    return hidden[String(sourceValue)] ?? false;
  }

  return Boolean(hidden);
};

const isDateLike = (value: unknown): value is { format: (format: string) => string } =>
  Boolean(
    value &&
    typeof value === 'object' &&
    typeof (value as { format?: unknown }).format === 'function',
  );

const findOptionLabel = (
  options: SelectProps['options'],
  value: unknown,
): React.ReactNode | undefined => {
  if (!options || options.length === 0) return undefined;

  for (const option of options) {
    if (!option) continue;

    if ('options' in option && Array.isArray(option.options)) {
      const nested = findOptionLabel(option.options, value);
      if (nested !== undefined) return nested;
      continue;
    }

    if ('value' in option && option.value === value) {
      return option.label ?? option.value;
    }
  }

  return undefined;
};

type ChoiceOptionValue = string | number | boolean;

const toChoiceOptions = (options: SelectProps['options']) => {
  if (!options || options.length === 0) {
    return undefined;
  }

  const result: Array<{ label: React.ReactNode; value: ChoiceOptionValue }> = [];
  const walk = (nodes: SelectProps['options']) => {
    if (!nodes) return;

    nodes.forEach((option) => {
      if (!option) return;

      if ('options' in option && Array.isArray(option.options)) {
        walk(option.options);
        return;
      }

      if (!('value' in option)) {
        return;
      }

      const rawValue = option.value;
      if (
        typeof rawValue !== 'string' &&
        typeof rawValue !== 'number' &&
        typeof rawValue !== 'boolean'
      ) {
        return;
      }

      result.push({
        value: rawValue,
        label: option.label ?? String(rawValue),
      });
    });
  };

  walk(options);
  return result;
};

const formatReadonlyValue = (
  field: ProFormField,
  value: unknown,
  options: SelectProps['options'],
  localeText: { yes: string; no: string },
): React.ReactNode => {
  if (value === null || value === undefined || value === '') return '-';

  if (field.type === 'switch' || field.type === 'checkbox') {
    return value ? localeText.yes : localeText.no;
  }

  if (field.type === 'date' && isDateLike(value)) {
    return value.format('YYYY-MM-DD');
  }

  if (field.type === 'time' && isDateLike(value)) {
    return value.format('HH:mm:ss');
  }

  if (field.type === 'dateRange' && Array.isArray(value)) {
    const [start, end] = value;
    if (!isDateLike(start) || !isDateLike(end)) return '-';
    return `${start.format('YYYY-MM-DD')} ~ ${end.format('YYYY-MM-DD')}`;
  }

  if (
    field.type === 'autoComplete' ||
    field.type === 'select' ||
    field.type === 'multiSelect' ||
    field.type === 'radio' ||
    field.type === 'checkboxGroup'
  ) {
    if (Array.isArray(value)) {
      const labels = value.map((item) => findOptionLabel(options, item) ?? String(item));
      return labels.join(', ');
    }

    const optionLabel = findOptionLabel(options, value);
    return optionLabel ?? String(value);
  }

  if (React.isValidElement(value)) {
    return value;
  }

  if (typeof value === 'object') {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }

  return String(value);
};

const INITIAL_SOURCE_VALUE = Symbol('initial-source-value');

const ProFormInner: React.ForwardRefRenderFunction<ProFormRef, ProFormProps> = (
  {
    fields = [],
    dependencies = [],
    componentRegistry,
    readonly = false,
    columns = 1,
    style,
    formStyle,
    formItemStyle,
    labelWidth,
    labelPosition,
    initialValues,
    submitText,
    cancelText,
    operation,
    footerAlign = 'left',
    footerStyle,
    showFootButton,
    submitOnEnter = true,
    dataTestid,
    children,
    onSubmit,
    onCancel,
    normalizeValues,
    layout: layoutProp,
    labelAlign: labelAlignProp,
    onValuesChange,
    form: propsForm,
    ...formProps
  },
  ref,
) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('ProForm');
  const componentsConfig = React.useContext(ProComponentsConfigContext);
  const mergedSubmitText = submitText ?? locale.okText;
  const mergedCancelText = cancelText ?? locale.cancelText;
  const [localForm] = Form.useForm();
  const form = propsForm || localForm;
  const watchedValues = Form.useWatch([], form) as Record<string, unknown> | undefined;
  const values = React.useMemo(() => watchedValues ?? {}, [watchedValues]);
  const scope = dataTestid ?? 'pro-form';
  const mergedComponentRegistry = React.useMemo(
    () => ({
      ...(componentsConfig.componentRegistry ?? {}),
      ...(componentRegistry ?? {}),
    }),
    [componentRegistry, componentsConfig.componentRegistry],
  );

  const dependencyResult = React.useMemo(() => {
    const hiddenMap = new Map<string, boolean>();
    const optionsMap = new Map<string, NonNullable<SelectProps['options']>>();

    dependencies.forEach((dependency) => {
      const sourceValue = getValueAtNamePath(values, dependency.source);
      const targetKey = serializeNamePath(dependency.target);

      if (dependency.optionsMap) {
        optionsMap.set(targetKey, dependency.optionsMap[String(sourceValue)] ?? []);
      }

      // Dependencies are resolved against current form snapshot in a single pass,
      // so target fields always use the same source state in this render.
      const hidden = resolveDependencyHidden(dependency.hidden, sourceValue, values);
      if (hidden !== undefined) {
        hiddenMap.set(targetKey, hidden);
      }
    });

    return { hiddenMap, optionsMap };
  }, [dependencies, values]);

  const previousSourceValuesRef = React.useRef<Record<string, unknown>>({});

  const applyNormalize = React.useCallback(
    (nextValues: Record<string, unknown>) => {
      const normalizedValues = normalizeValues?.(nextValues, form);
      return (normalizedValues ?? nextValues) as Record<string, unknown>;
    },
    [form, normalizeValues],
  );

  // resetFields / cancel 之后必须清空依赖缓存，
  // 否则下一次选择会和重置前的旧 source 值进行比较。
  const clearSourceValueCache = React.useCallback(() => {
    previousSourceValuesRef.current = {};
  }, []);

  const applyDependencyResets = React.useCallback(
    (changedValues: Record<string, unknown>, allValues: Record<string, unknown>) => {
      dependencies.forEach((dependency) => {
        if (
          !dependency.resetOnSourceChange ||
          !hasValueAtNamePath(changedValues, dependency.source)
        ) {
          return;
        }
        if (hasValueAtNamePath(changedValues, dependency.target)) return;

        const sourceKey = `${serializeNamePath(dependency.source)}->${serializeNamePath(
          dependency.target,
        )}`;
        const previousValue = previousSourceValuesRef.current[sourceKey] ?? INITIAL_SOURCE_VALUE;
        const currentValue = getValueAtNamePath(allValues, dependency.source);

        const shouldReset =
          previousValue === INITIAL_SOURCE_VALUE
            ? currentValue !== undefined
            : previousValue !== currentValue;

        // 第一次从“未设置”切到有值时也要清空 target，
        // 但首屏挂载初始化不能误触发清空。
        if (shouldReset) {
          form.setFieldValue(dependency.target, undefined);
        }

        previousSourceValuesRef.current[sourceKey] = currentValue;
      });
    },
    [dependencies, form],
  );

  React.useImperativeHandle(
    ref,
    () => ({
      form,
      getValues: () => applyNormalize(form.getFieldsValue(true) as Record<string, unknown>),
      setValues: (nextValues) => {
        form.setFieldsValue(nextValues);
        // antd 的 setFieldsValue 不会触发 onValuesChange，
        // 因此命令式赋值需要显式复用同一套联动清空逻辑。
        applyDependencyResets(nextValues, form.getFieldsValue(true) as Record<string, unknown>);
      },
      resetFields: () => {
        clearSourceValueCache();
        form.resetFields();
      },
      validate: async () =>
        applyNormalize((await form.validateFields()) as Record<string, unknown>),
    }),
    [applyDependencyResets, applyNormalize, clearSourceValueCache, form],
  );

  const handleSubmit = async () => {
    const nextValues = (await form.validateFields()) as Record<string, unknown>;
    onSubmit?.(applyNormalize(nextValues), form);
  };

  const handleFinish = (nextValues: Record<string, unknown>) => {
    onSubmit?.(applyNormalize(nextValues), form);
  };

  const handleCancel = () => {
    clearSourceValueCache();
    form.resetFields();
    onCancel?.(applyNormalize(form.getFieldsValue(true) as Record<string, unknown>), form);
  };

  const handleValuesChange = React.useCallback(
    (changedValues: Record<string, unknown>, allValues: Record<string, unknown>) => {
      applyDependencyResets(changedValues, allValues);
      onValuesChange?.(changedValues, allValues);
    },
    [applyDependencyResets, onValuesChange],
  );

  const handleFormKeyDown: React.KeyboardEventHandler<HTMLFormElement> = (event) => {
    if (
      !submitOnEnter ||
      event.key !== 'Enter' ||
      event.shiftKey ||
      Boolean((event.nativeEvent as KeyboardEvent).isComposing)
    ) {
      return;
    }

    const target = event.target as HTMLElement | null;
    const tagName = target?.tagName?.toLowerCase();
    // Keep Enter behavior for multiline editing.
    if (tagName === 'textarea') return;

    event.preventDefault();
    form.submit();
  };

  const mergedShowFootButton = showFootButton ?? !readonly;
  const resolvedLayout: NonNullable<FormProps['layout']> =
    layoutProp ?? (labelPosition === 'top' ? 'vertical' : 'horizontal');
  const resolvedLabelAlign: FormProps['labelAlign'] =
    labelAlignProp ??
    (labelPosition === 'left' ? 'left' : labelPosition === 'right' ? 'right' : undefined);
  const normalizedColumns = Number.isFinite(columns) ? Math.max(1, Math.floor(columns)) : 1;
  const useGridLayout = resolvedLayout !== 'inline' && normalizedColumns > 1;
  const normalizedLabelWidth = normalizeLabelWidth(labelWidth);
  const shouldUseFixedLabelWidth = resolvedLayout === 'horizontal' && Boolean(normalizedLabelWidth);
  const hasGlobalLabelCol = formProps.labelCol !== undefined;
  const fixedLabelWidthContextValue = React.useMemo(
    () => ({
      useFixedLabelWidth: shouldUseFixedLabelWidth && !hasGlobalLabelCol,
    }),
    [hasGlobalLabelCol, shouldUseFixedLabelWidth],
  );
  const rootStyle = React.useMemo(() => {
    if (!shouldUseFixedLabelWidth || !normalizedLabelWidth) {
      return style;
    }

    return {
      ...(style ?? {}),
      [PRO_FORM_LABEL_WIDTH_VARIABLE as string]: normalizedLabelWidth,
      [PRO_FORM_FOOTER_OFFSET_VARIABLE as string]: normalizedLabelWidth,
    } as React.CSSProperties;
  }, [normalizedLabelWidth, shouldUseFixedLabelWidth, style]);
  const shouldUseFooterOffset =
    Boolean(normalizedLabelWidth) && shouldUseFixedLabelWidth && operation === undefined;

  const renderControl = (field: ProFormField, fieldName: NamePath, fieldReadonly: boolean) => {
    const componentProps = field.componentProps ?? {};
    const componentClassName =
      typeof componentProps.className === 'string' ? componentProps.className : undefined;
    const mergedPickerPopupClassName = cx(PRO_FORM_PICKER_POPUP_CLASS, styles.pickerPopup);
    const dependencyOptions = dependencyResult.optionsMap.get(serializeNamePath(fieldName));
    const options = dependencyOptions ?? field.options;

    if (field.render) {
      return field.render({ field, values, form, readonly: fieldReadonly });
    }

    if (fieldReadonly) {
      const currentValue = getValueAtNamePath(values, fieldName);
      return (
        <span className={styles.readonlyValue}>
          {formatReadonlyValue(field, currentValue, options, {
            yes: locale.yesText,
            no: locale.noText,
          })}
        </span>
      );
    }

    const inputLikeProps = {
      ...componentProps,
      ...(field.placeholder ? { placeholder: field.placeholder } : {}),
    };
    const resolvedComponent = field.component ?? mergedComponentRegistry[field.type];

    if (resolvedComponent) {
      return React.createElement(resolvedComponent, {
        ...inputLikeProps,
        ...(options ? { options } : {}),
      });
    }

    if (field.type === 'textarea') {
      return <Input.TextArea rows={4} {...inputLikeProps} />;
    }

    if (field.type === 'autoComplete') {
      return <AutoComplete options={options} {...inputLikeProps} />;
    }

    if (field.type === 'select') {
      return <Select options={options} allowClear {...inputLikeProps} />;
    }

    if (field.type === 'multiSelect') {
      return <Select mode="multiple" options={options} allowClear {...inputLikeProps} />;
    }

    if (field.type === 'radio') {
      return <Radio.Group options={toChoiceOptions(options)} {...componentProps} />;
    }

    if (field.type === 'checkboxGroup') {
      return <Checkbox.Group options={toChoiceOptions(options)} {...componentProps} />;
    }

    if (field.type === 'checkbox') {
      return (
        <Checkbox {...componentProps}>
          {(componentProps as { children?: React.ReactNode }).children ?? field.placeholder}
        </Checkbox>
      );
    }

    if (field.type === 'number') {
      return (
        <InputNumber
          {...inputLikeProps}
          className={cx(styles.fullWidthControl, componentClassName)}
        />
      );
    }

    if (field.type === 'date') {
      const pickerProps = mergePickerPopupProps(inputLikeProps, mergedPickerPopupClassName);

      return (
        <DatePicker {...pickerProps} className={cx(styles.fullWidthControl, componentClassName)} />
      );
    }

    if (field.type === 'time') {
      const pickerProps = mergePickerPopupProps(inputLikeProps, mergedPickerPopupClassName);

      return (
        <TimePicker {...pickerProps} className={cx(styles.fullWidthControl, componentClassName)} />
      );
    }

    if (field.type === 'dateRange') {
      const hasExplicitPlaceholder =
        componentProps.placeholder !== undefined && componentProps.placeholder !== null;
      const rangePlaceholder =
        field.placeholder && !hasExplicitPlaceholder
          ? { placeholder: [field.placeholder, field.placeholder] as [string, string] }
          : {};
      const rangePickerProps = mergePickerPopupProps(componentProps, mergedPickerPopupClassName);

      return (
        <DatePicker.RangePicker
          {...rangePickerProps}
          {...rangePlaceholder}
          className={cx(styles.fullWidthControl, componentClassName)}
        />
      );
    }

    if (field.type === 'switch') {
      return <Switch {...componentProps} />;
    }

    return <Input {...inputLikeProps} />;
  };

  const footerClassName = cx(
    styles.footer,
    shouldUseFooterOffset && 'cvicse-pro-form-footer-offset',
    shouldUseFooterOffset && styles.footerOffset,
    footerAlign === 'center' && styles.footerCenter,
    footerAlign === 'right' && styles.footerRight,
  );

  const footerContent = operation ?? (
    <div className={styles.footerButtons}>
      <ProButton
        type="primary"
        onClick={handleSubmit}
        dataTestid={createTestId(scope, 'submit-button')}
      >
        {mergedSubmitText}
      </ProButton>
      <ProButton onClick={handleCancel} dataTestid={createTestId(scope, 'cancel-button')}>
        {mergedCancelText}
      </ProButton>
    </div>
  );

  const footer = mergedShowFootButton ? (
    <div
      className={cx('cvicse-pro-form-footer', footerClassName)}
      style={footerStyle}
      data-testid={createTestId(scope, 'footer')}
    >
      {footerContent}
    </div>
  ) : null;

  const renderedFields = fields.map((field) => {
    const fieldName = resolveFieldName(field);
    if (!fieldName) {
      return null;
    }
    const fieldKey = serializeNamePath(fieldName);

    const fieldHiddenByDependency = dependencyResult.hiddenMap.get(fieldKey);
    const hidden = fieldHiddenByDependency ?? resolveHidden(field.hidden, values);
    if (hidden) return null;

    const fieldReadonly = readonly || Boolean(field.readonly);
    const valuePropName =
      field.valuePropName ??
      (field.type === 'switch' || field.type === 'checkbox' ? 'checked' : 'value');
    const clampedColSpan = useGridLayout
      ? Math.min(Math.max(1, field.colSpan ?? 1), normalizedColumns)
      : 1;
    const useFixedLabelWidthForItem =
      shouldUseFixedLabelWidth && !hasGlobalLabelCol && !field.formItemProps?.labelCol;

    return (
      <Form.Item
        key={fieldKey}
        name={fieldName}
        label={renderLabel(
          field.label,
          field.tooltip,
          cx('cvicse-pro-form-label-wrap', styles.labelWrap),
        )}
        valuePropName={valuePropName}
        className={cx(
          styles.item,
          useFixedLabelWidthForItem && 'cvicse-pro-form-item-fixed-label',
          useFixedLabelWidthForItem && styles.itemFixedLabel,
          field.formItemProps?.className,
        )}
        {...field.formItemProps}
        style={{
          ...(formItemStyle ?? {}),
          ...(field.formItemProps?.style ?? {}),
          ...(field.style ?? {}),
          ...(useGridLayout ? { gridColumn: `span ${clampedColSpan}` } : {}),
        }}
      >
        {renderControl(field, fieldName, fieldReadonly)}
      </Form.Item>
    );
  });

  const renderedChildren = children
    ? useGridLayout
      ? { content: <div style={{ gridColumn: '1 / -1' }}>{children}</div>, wrapped: true }
      : { content: children, wrapped: false }
    : null;

  return (
    <div
      className={cx('cvicse-pro-form', styles.root)}
      style={rootStyle}
      data-testid={createTestId(scope, 'container')}
    >
      <ProFormItemLayoutContext.Provider value={fixedLabelWidthContextValue}>
        <Form
          form={form}
          initialValues={initialValues}
          layout={resolvedLayout}
          labelAlign={resolvedLabelAlign}
          style={formStyle}
          onFinish={handleFinish}
          onKeyDown={handleFormKeyDown}
          onValuesChange={handleValuesChange}
          {...formProps}
        >
          {useGridLayout ? (
            <div
              className={styles.grid}
              style={{ gridTemplateColumns: `repeat(${normalizedColumns}, minmax(0, 1fr))` }}
            >
              {renderedFields}
              {renderedChildren?.wrapped ? renderedChildren.content : null}
              {footer ? (
                <Form.Item className={styles.operation} style={{ gridColumn: '1 / -1' }}>
                  {footer}
                </Form.Item>
              ) : null}
            </div>
          ) : (
            <>
              {renderedFields}
              {renderedChildren?.wrapped ? null : renderedChildren?.content}
              {footer ? <Form.Item className={styles.operation}>{footer}</Form.Item> : null}
            </>
          )}
        </Form>
      </ProFormItemLayoutContext.Provider>
    </div>
  );
};

export const ProForm = Object.assign(React.forwardRef<ProFormRef, ProFormProps>(ProFormInner), {
  Item: ProFormItem,
  List: ProFormList,
  useForm: Form.useForm,
});

ProForm.displayName = 'ProForm';
