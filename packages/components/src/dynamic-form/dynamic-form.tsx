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
  Space,
  Switch,
  TimePicker,
} from 'antd';
import type { FormInstance, FormProps, SelectProps } from 'antd';
import type { NamePath } from 'antd/es/form/interface';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button/index.js';
import {
  ProComponentsConfigContext,
  type ProComponentRegistry,
} from '../pro-config-provider/index.js';
import { useLocale } from '../locale/useLocale.js';
import type { ProFormDependency, ProFormField } from '../pro-form/index.js';
import {
  concatNamePaths,
  createValueAtNamePath,
  getValueAtNamePath,
  normalizeNamePath,
  serializeNamePath,
} from '../shared/form-path.js';
import { useStyles } from './style/index.js';

type RowValues = Record<string, unknown>;
type HiddenResolver = boolean | ((values: RowValues) => boolean);
type DependencyHiddenResolver =
  | boolean
  | Record<string, boolean>
  | ((sourceValue: unknown, values: RowValues) => boolean);

export interface DynamicFormRef {
  /** 暴露 antd Form 的底层实例 */
  form: FormInstance;
  /** 获取当前表单的全部行数据 */
  getValues: () => RowValues[];
  /** 覆盖设置表单的全部行数据 */
  setValues: (rows: RowValues[]) => void;
  /** 重置表单的值和校验状态 */
  resetFields: () => void;
  /** 触发表单校验，校验通过返回行数据，失败则抛出异常 */
  validate: () => Promise<RowValues[]>;
  /** 动态在末尾增加一行数据，可指定初始值 */
  addRow: (initialRow?: RowValues) => void;
  /** 动态删除指定索引位置的行数据 */
  removeRow: (index: number) => void;
}

export interface DynamicFormProps extends Omit<
  FormProps,
  | 'form'
  | 'fields'
  | 'onFinish'
  | 'onValuesChange'
  | 'value'
  | 'defaultValue'
  | 'initialValues'
  | 'onChange'
  | 'readonly'
> {
  /** 表单列控件配置数组，决定每列展示什么类型的输入组件 */
  fields: ProFormField[];
  /** Form.List 挂载的数据路径，默认使用 `rows` */
  listName?: NamePath;
  /** 表单字段间的联动规则配置 */
  dependencies?: ProFormDependency[];
  /** 局部组件注册表，用于覆盖或补充全局提供的组件渲染映射 */
  componentRegistry?: ProComponentRegistry;
  /** 表单的值 (受控模式)，为多行记录的数据结构 */
  value?: RowValues[];
  /** 表单的初始默认值 (非受控模式) */
  defaultValue?: RowValues[];
  /** 是否全局只读模式 */
  readonly?: boolean;
  /** 一行内显示的网格列数，默认 2 */
  columns?: number;
  /** 限制的最少数据行数，默认 1 */
  minRows?: number;
  /** 限制的最大数据行数，默认无限制 */
  maxRows?: number;
  /** 是否在表单底部以及各行末尾显示操作栏（删除、新增、提交等按钮），默认情况下在非只读态时展示 */
  showActionBar?: boolean;
  /** 新增按钮的文本 */
  addText?: React.ReactNode;
  /** 删除按钮的文本 */
  removeText?: React.ReactNode;
  /** 提交按钮的文本 */
  submitText?: React.ReactNode;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 当任何表单项值发生改变时的回调 */
  onChange?: (rows: RowValues[], form: FormInstance) => void;
  /** 用户点击默认提交按钮且校验通过时触发的回调 */
  onSubmit?: (rows: RowValues[], form: FormInstance) => void;
}

const normalizeRows = (rows: RowValues[] | undefined, minRows: number, maxRows: number) => {
  const cappedRows = (rows ?? []).slice(0, maxRows);
  if (cappedRows.length >= minRows) return cappedRows;
  return [...cappedRows, ...Array.from({ length: minRows - cappedRows.length }, () => ({}))];
};

const getInitialRows = (
  value: RowValues[] | undefined,
  defaultValue: RowValues[] | undefined,
  minRows: number,
  maxRows: number,
) => normalizeRows(value ?? defaultValue, minRows, maxRows);

const resolveFieldName = (field: Pick<ProFormField, 'key' | 'name'>): NamePath | null => {
  const resolved = field.key ?? field.name;
  return normalizeNamePath(resolved).length > 0 ? (resolved ?? null) : null;
};

const resolveHidden = (hidden: HiddenResolver | undefined, values: RowValues) => {
  if (typeof hidden === 'function') return hidden(values);
  return Boolean(hidden);
};

const resolveDependencyHidden = (
  hidden: DependencyHiddenResolver | undefined,
  sourceValue: unknown,
  values: RowValues,
): boolean | undefined => {
  if (hidden === undefined) return undefined;
  if (typeof hidden === 'function') return hidden(sourceValue, values);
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
): React.ReactNode => {
  if (value === null || value === undefined || value === '') return '-';

  if (field.type === 'switch' || field.type === 'checkbox') return value ? '是' : '否';
  if (field.type === 'date' && isDateLike(value)) return value.format('YYYY-MM-DD');
  if (field.type === 'time' && isDateLike(value)) return value.format('HH:mm:ss');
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

    const label = findOptionLabel(options, value);
    return label ?? String(value);
  }

  if (React.isValidElement(value)) return value;
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }

  return String(value);
};

const buildDependencySourceCache = (rows: RowValues[], dependencies: ProFormDependency[]) => {
  const nextCache: Record<string, unknown> = {};

  rows.forEach((rowValues, rowIndex) => {
    dependencies.forEach((dependency) => {
      nextCache[
        `${rowIndex}:${serializeNamePath(dependency.source)}->${serializeNamePath(
          dependency.target,
        )}`
      ] = getValueAtNamePath(rowValues, dependency.source);
    });
  });

  return nextCache;
};

const DynamicFormInner: React.ForwardRefRenderFunction<DynamicFormRef, DynamicFormProps> = (
  {
    fields,
    listName = 'rows',
    dependencies = [],
    componentRegistry,
    value,
    defaultValue,
    readonly = false,
    columns = 2,
    minRows = 1,
    maxRows = Number.POSITIVE_INFINITY,
    showActionBar,
    addText,
    removeText,
    submitText,
    dataTestid,
    onChange,
    onSubmit,
    layout = 'vertical',
    ...formProps
  },
  ref,
) => {
  const { styles, cx } = useStyles();
  const locale = useLocale('DynamicForm');
  const mergedAddText = addText ?? locale.addText;
  const mergedRemoveText = removeText ?? locale.removeText;
  const mergedSubmitText = submitText ?? locale.submitText;
  const componentsConfig = React.useContext(ProComponentsConfigContext);
  const [form] = Form.useForm();
  const scope = dataTestid ?? 'dynamic-form';
  const isControlled = value !== undefined;
  const safeMinRows = Math.max(0, Math.floor(minRows));
  const safeMaxRows = Math.max(safeMinRows, Math.floor(maxRows));
  const mergedShowActionBar = showActionBar ?? !readonly;
  const normalizedColumns = Number.isFinite(columns) ? Math.max(1, Math.floor(columns)) : 1;
  const watchedRows = Form.useWatch(listName, form) as RowValues[] | undefined;
  const rows = React.useMemo(() => watchedRows ?? [], [watchedRows]);

  const mergedComponentRegistry = React.useMemo(
    () => ({
      ...(componentsConfig.componentRegistry ?? {}),
      ...(componentRegistry ?? {}),
    }),
    [componentRegistry, componentsConfig.componentRegistry],
  );

  const previousSourceValuesRef = React.useRef<Record<string, unknown>>({});
  const skipNextDependencyResetRef = React.useRef(true);

  const markNextDependencySyncAsSilent = React.useCallback(() => {
    // 结构性同步（受控值覆盖、增删行、reset、命令式 setValues）应以外部值为准，
    // 这里只重建依赖缓存，不把它误判成“用户改了 source，需要清空 target”。
    skipNextDependencyResetRef.current = true;
  }, []);

  React.useEffect(() => {
    if (!isControlled) return;
    markNextDependencySyncAsSilent();
    form.setFieldValue(listName, normalizeRows(value, safeMinRows, safeMaxRows));
  }, [
    form,
    isControlled,
    listName,
    markNextDependencySyncAsSilent,
    safeMaxRows,
    safeMinRows,
    value,
  ]);

  const initialRows = React.useMemo(
    () => getInitialRows(value, defaultValue, safeMinRows, safeMaxRows),
    [defaultValue, safeMaxRows, safeMinRows, value],
  );

  const handleValuesChange = React.useCallback(() => {
    const currentRows = (form.getFieldValue(listName) ?? []) as RowValues[];
    onChange?.(currentRows, form);
  }, [form, listName, onChange]);
  React.useEffect(() => {
    const shouldSkipDependencyReset = skipNextDependencyResetRef.current;
    const nextSourceCache = buildDependencySourceCache(rows, dependencies);

    rows.forEach((rowValues, rowIndex) => {
      dependencies.forEach((dependency) => {
        if (dependency.resetOnSourceChange !== true || shouldSkipDependencyReset) {
          return;
        }

        // 依赖缓存按行索引隔离，确保每一行的 source 变化只影响当前行 target。
        const sourceKey = `${rowIndex}:${serializeNamePath(dependency.source)}->${serializeNamePath(
          dependency.target,
        )}`;
        const previousValue = previousSourceValuesRef.current[sourceKey];
        const currentValue = getValueAtNamePath(rowValues, dependency.source);
        if (previousValue !== undefined && previousValue !== currentValue) {
          form.setFieldValue(concatNamePaths(listName, rowIndex, dependency.target), undefined);
        }
      });
    });
    previousSourceValuesRef.current = nextSourceCache;
    skipNextDependencyResetRef.current = false;
  }, [dependencies, form, listName, rows]);

  const addRow = React.useCallback(
    (initialRow?: RowValues) => {
      const currentRows = (form.getFieldValue(listName) ?? []) as RowValues[];
      if (currentRows.length >= safeMaxRows) return;
      markNextDependencySyncAsSilent();
      form.setFieldValue(listName, [...currentRows, initialRow ?? {}]);
      onChange?.((form.getFieldValue(listName) ?? []) as RowValues[], form);
    },
    [form, listName, markNextDependencySyncAsSilent, onChange, safeMaxRows],
  );

  const removeRow = React.useCallback(
    (index: number) => {
      const currentRows = (form.getFieldValue(listName) ?? []) as RowValues[];
      if (currentRows.length <= safeMinRows) return;
      markNextDependencySyncAsSilent();
      form.setFieldValue(
        listName,
        currentRows.filter((_, rowIndex) => rowIndex !== index),
      );
      onChange?.((form.getFieldValue(listName) ?? []) as RowValues[], form);
    },
    [form, listName, markNextDependencySyncAsSilent, onChange, safeMinRows],
  );

  React.useImperativeHandle(
    ref,
    () => ({
      form,
      getValues: () => (form.getFieldValue(listName) ?? []) as RowValues[],
      setValues: (nextRows) => {
        markNextDependencySyncAsSilent();
        form.setFieldValue(listName, normalizeRows(nextRows, safeMinRows, safeMaxRows));
      },
      resetFields: () => {
        markNextDependencySyncAsSilent();
        form.resetFields();
      },
      validate: async () => {
        await form.validateFields();
        return (form.getFieldValue(listName) ?? []) as RowValues[];
      },
      addRow,
      removeRow,
    }),
    [addRow, form, listName, markNextDependencySyncAsSilent, removeRow, safeMaxRows, safeMinRows],
  );

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      onSubmit?.((form.getFieldValue(listName) ?? []) as RowValues[], form);
    } catch {
      // validation errors are rendered by Form.Item
    }
  };

  const renderControl = (
    field: ProFormField,
    fieldName: string,
    rowIndex: number,
    rowValues: RowValues,
    fieldReadonly: boolean,
    options: SelectProps['options'],
  ) => {
    if (field.render) {
      return field.render({
        field,
        values: rowValues,
        form,
        readonly: fieldReadonly,
        rowIndex,
      });
    }

    if (fieldReadonly) {
      return (
        <span className={styles.readonlyValue}>
          {formatReadonlyValue(field, getValueAtNamePath(rowValues, fieldName), options)}
        </span>
      );
    }

    const componentProps = field.componentProps ?? {};
    const componentClassName =
      typeof componentProps.className === 'string' ? componentProps.className : undefined;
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

    if (field.type === 'textarea') return <Input.TextArea rows={3} {...inputLikeProps} />;
    if (field.type === 'autoComplete') {
      return <AutoComplete options={options} {...inputLikeProps} />;
    }
    if (field.type === 'select') return <Select options={options} allowClear {...inputLikeProps} />;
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
    if (field.type === 'switch') return <Switch {...componentProps} />;
    if (field.type === 'date') {
      return (
        <DatePicker
          {...inputLikeProps}
          className={cx(styles.fullWidthControl, componentClassName)}
        />
      );
    }
    if (field.type === 'time') {
      return (
        <TimePicker
          {...inputLikeProps}
          className={cx(styles.fullWidthControl, componentClassName)}
        />
      );
    }
    if (field.type === 'dateRange') {
      return (
        <DatePicker.RangePicker
          {...componentProps}
          className={cx(styles.fullWidthControl, componentClassName)}
        />
      );
    }
    return <Input {...inputLikeProps} />;
  };

  const getRowDependencyResult = (rowValues: RowValues) => {
    const hiddenMap = new Map<string, boolean>();
    const optionsMap = new Map<string, NonNullable<SelectProps['options']>>();

    dependencies.forEach((dependency) => {
      const sourceValue = getValueAtNamePath(rowValues, dependency.source);
      const targetKey = serializeNamePath(dependency.target);
      if (dependency.optionsMap) {
        optionsMap.set(targetKey, dependency.optionsMap[String(sourceValue)] ?? []);
      }
      const hidden = resolveDependencyHidden(
        dependency.hidden as DependencyHiddenResolver | undefined,
        sourceValue,
        rowValues,
      );
      if (hidden !== undefined) hiddenMap.set(targetKey, hidden);
    });

    return { hiddenMap, optionsMap };
  };

  const buildItemStyle = (field: ProFormField): React.CSSProperties => {
    const formItemStyle = (field.formItemProps?.style as React.CSSProperties | undefined) ?? {};
    // Clamp colSpan to current grid columns to avoid broken layout in dynamic schemas.
    const colSpan = Math.min(Math.max(1, field.colSpan ?? 1), normalizedColumns);
    return {
      ...formItemStyle,
      ...(field.style ?? {}),
      ...(normalizedColumns > 1 ? { gridColumn: `span ${colSpan}` } : {}),
    };
  };

  return (
    <div className={styles.root} data-testid={createTestId(scope, 'container')}>
      <Form
        form={form}
        layout={layout}
        initialValues={createValueAtNamePath(listName, initialRows) as FormProps['initialValues']}
        onValuesChange={handleValuesChange}
        {...formProps}
      >
        <Form.List name={listName}>
          {(listFields) => (
            <>
              {listFields.map((listField, rowIndex) => {
                const rowValues = rows[rowIndex] ?? {};
                const dependencyResult = getRowDependencyResult(rowValues);
                return (
                  <div
                    key={listField.key}
                    className={styles.row}
                    data-testid={createTestId(scope, `row-${rowIndex}`)}
                  >
                    <div
                      className={styles.rowFields}
                      style={
                        {
                          '--cvicse-dynamic-form-columns': normalizedColumns,
                        } as React.CSSProperties
                      }
                    >
                      {fields.map((field) => {
                        const fieldName = resolveFieldName(field);
                        if (!fieldName) {
                          return null;
                        }
                        const fieldKey = serializeNamePath(fieldName);

                        const fieldHiddenByDependency = dependencyResult.hiddenMap.get(fieldKey);
                        const fieldHiddenBySelf = resolveHidden(
                          field.hidden as HiddenResolver | undefined,
                          rowValues,
                        );
                        const hidden = fieldHiddenByDependency ?? fieldHiddenBySelf;
                        if (hidden) return null;

                        const fieldReadonly = readonly || Boolean(field.readonly);
                        const valuePropName =
                          field.valuePropName ??
                          (field.type === 'switch' || field.type === 'checkbox'
                            ? 'checked'
                            : 'value');
                        const options = dependencyResult.optionsMap.get(fieldKey) ?? field.options;

                        return (
                          <Form.Item
                            key={`${listField.key}-${fieldKey}`}
                            name={concatNamePaths(listField.name, fieldName)}
                            label={field.label}
                            valuePropName={valuePropName}
                            {...field.formItemProps}
                            style={buildItemStyle(field)}
                          >
                            {renderControl(
                              field,
                              fieldName,
                              rowIndex,
                              rowValues,
                              fieldReadonly,
                              options,
                            )}
                          </Form.Item>
                        );
                      })}
                    </div>
                    {mergedShowActionBar ? (
                      <ProButton
                        danger
                        disabled={listFields.length <= safeMinRows}
                        onClick={() => removeRow(rowIndex)}
                        dataTestid={createTestId(scope, `remove-row-${rowIndex}-button`)}
                      >
                        {mergedRemoveText}
                      </ProButton>
                    ) : null}
                  </div>
                );
              })}

              {mergedShowActionBar ? (
                <Space>
                  <ProButton
                    type="dashed"
                    disabled={listFields.length >= safeMaxRows}
                    onClick={() => addRow({})}
                    dataTestid={createTestId(scope, 'add-row-button')}
                  >
                    {mergedAddText}
                  </ProButton>
                  <ProButton
                    type="primary"
                    onClick={handleSubmit}
                    dataTestid={createTestId(scope, 'submit-button')}
                  >
                    {mergedSubmitText}
                  </ProButton>
                </Space>
              ) : null}
            </>
          )}
        </Form.List>
      </Form>
    </div>
  );
};

export const DynamicForm = React.forwardRef<DynamicFormRef, DynamicFormProps>(DynamicFormInner);

DynamicForm.displayName = 'DynamicForm';
