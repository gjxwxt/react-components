import React from 'react';
import { DatePicker, Form, Input, Space } from 'antd';
import type { FormInstance, FormProps, SelectProps } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

import { ProButton } from '../pro-button';
import { ProComponentsConfigContext } from '../pro-config-provider';
import { ProSelect } from '../pro-select';
import { useStyles } from './style';

type SearchFormBuiltinFieldType = 'text' | 'select' | 'date' | 'dateRange';
type SearchFormFieldType = SearchFormBuiltinFieldType | string;

export interface SearchFormFieldRenderContext {
  field: SearchFormField;
  values: Record<string, unknown>;
  form: FormInstance;
}

export type SearchFormField = {
  name: string;
  label: string;
  type: SearchFormFieldType;
  placeholder?: string;
  options?: SelectProps['options'];
  component?: React.ComponentType<Record<string, unknown>>;
  componentProps?: Record<string, unknown>;
  render?: (context: SearchFormFieldRenderContext) => React.ReactNode;
  [key: string]: unknown;
};

export type SearchFormComponentRegistry = Record<string, React.ComponentType<Record<string, unknown>>>;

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

export interface SearchFormProps extends Omit<FormProps, 'onFinish' | 'onReset' | 'form' | 'data-testid'> {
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
  /** 测试钩子 ID */
  dataTestid?: string;
}

const removeEmptyValues = (values: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(values).filter(([, value]) => value !== undefined && value !== null && value !== ''),
  );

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
    collapsible = false,
    collapsed,
    defaultCollapsed = true,
    onCollapsedChange,
    collapseRenderCount = 3,
    expandText = '展开',
    collapseText = '收起',
    componentRegistry,
    dataTestid,
    className,
    ...formProps
  },
  ref,
) => {
  const { styles, cx } = useStyles();
  const componentsConfig = React.useContext(ProComponentsConfigContext);
  const [form] = Form.useForm();
  const values = (Form.useWatch([], form) ?? {}) as Record<string, unknown>;
  const isCollapsedControlled = collapsed !== undefined;
  const [innerCollapsed, setInnerCollapsed] = React.useState(Boolean(collapsible && defaultCollapsed));
  const mergedCollapsed = collapsible && (isCollapsedControlled ? collapsed : innerCollapsed);
  const mergedRegistry = React.useMemo(
    () => ({
      ...(componentsConfig.componentRegistry ?? {}),
      ...(componentRegistry ?? {}),
    }),
    [componentRegistry, componentsConfig.componentRegistry],
  );

  const normalizeResult = React.useCallback(
    (nextValues: Record<string, unknown>) => {
      const normalized = normalizeValues ? normalizeValues(nextValues) : nextValues;
      return stripEmptyValues ? removeEmptyValues(normalized) : normalized;
    },
    [normalizeValues, stripEmptyValues],
  );

  React.useImperativeHandle(
    ref,
    () => ({
      form,
      submit: () => form.submit(),
      reset: () => form.resetFields(),
      getValues: () => form.getFieldsValue(true),
      setValues: (nextValues) => form.setFieldsValue(nextValues),
    }),
    [form],
  );

  const handleFinish = (nextValues: Record<string, unknown>) => {
    onSearch?.(normalizeResult(nextValues), {
      resetPage: resetPageOnSearch,
      page: 1,
      trigger: 'search',
    });
  };

  const handleReset = () => {
    form.resetFields();
    // Defer callback to next microtask so consumers receive post-reset values.
    Promise.resolve().then(() => {
      onReset?.(normalizeResult(form.getFieldsValue(true)), {
        resetPage: resetPageOnReset,
        page: 1,
        trigger: 'reset',
      });
    });
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLFormElement> = (event) => {
    if (submitOnEnter || event.key !== 'Enter') return;
    event.preventDefault();
  };

  const renderField = (field: SearchFormField) => {
    const {
      type,
      name,
      label,
      render,
      component,
      componentProps,
      options,
      placeholder,
      ...restConfig
    } = field;
    const componentClassName =
      typeof (componentProps as { className?: unknown } | undefined)?.className === 'string'
        ? (componentProps as { className: string }).className
        : undefined;

    if (render) return render({ field, values, form });

    const resolvedComponent = component ?? mergedRegistry[type];
    if (resolvedComponent) {
      return React.createElement(resolvedComponent, { ...restConfig, ...componentProps, options });
    }

    if (type === 'select') {
      return (
        <ProSelect
          {...restConfig}
          {...componentProps}
          placeholder={placeholder}
          options={options}
          aria-label={label}
          dataTestid={`search-form-${name}-select`}
        />
      );
    }

    if (type === 'date') {
      return (
        <DatePicker
          placeholder={placeholder}
          aria-label={label}
          {...restConfig}
          {...componentProps}
          className={cx(styles.fullWidthControl, componentClassName)}
        />
      );
    }

    if (type === 'dateRange') {
      const rangePlaceholder =
        Array.isArray((componentProps as { placeholder?: unknown } | undefined)?.placeholder)
          ? (componentProps as { placeholder?: [string, string] }).placeholder
          : placeholder
            ? [placeholder, placeholder] as [string, string]
            : undefined;

      return (
        <DatePicker.RangePicker
          placeholder={rangePlaceholder}
          aria-label={label}
          {...restConfig}
          {...componentProps}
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
        data-testid={`search-form-${name}-input`}
      />
    );
  };

  const testId = dataTestid ?? 'search-form';
  const mergedClassName = cx('cvicse-search-form', className, styles.root);
  const normalizedCollapseCount = Math.max(1, Math.floor(collapseRenderCount));
  const visibleFields = collapsible && mergedCollapsed ? fields.slice(0, normalizedCollapseCount) : fields;
  const canToggleCollapse = collapsible && fields.length > normalizedCollapseCount;
  const actionItemClassName = cx('cvicse-search-form-actions', styles.actionItem, actionsAlign === 'right' && styles.actionItemRight);

  return (
    <div className={mergedClassName} data-testid={testId}>
      <Form form={form} layout="inline" onFinish={handleFinish} onKeyDown={handleKeyDown} {...formProps}>
        {visibleFields.map((field) => (
          <Form.Item key={field.name} name={field.name} label={field.label} className={styles.fieldItem}>
            {renderField(field)}
          </Form.Item>
        ))}

        <Form.Item className={actionItemClassName} data-testid="search-form-actions">
          <Space className={styles.actionSpace}>
            {canToggleCollapse ? (
              <ProButton onClick={() => {
                const next = !mergedCollapsed;
                if (!isCollapsedControlled) setInnerCollapsed(next);
                onCollapsedChange?.(next);
              }} dataTestid="search-form-collapse-toggle">
                {mergedCollapsed ? expandText : collapseText}
              </ProButton>
            ) : null}
            <ProButton type="primary" htmlType="submit" icon={<SearchOutlined />} dataTestid="search-form-submit">
              查询
            </ProButton>
            <ProButton onClick={handleReset} icon={<ReloadOutlined />} dataTestid="search-form-reset">
              重置
            </ProButton>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
};

export const SearchForm = React.forwardRef<SearchFormRef, SearchFormProps>(SearchFormInner);

SearchForm.displayName = 'SearchForm';
