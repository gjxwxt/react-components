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
  fields: SearchFormField[];
  onSearch?: (values: Record<string, unknown>, meta: SearchFormActionMeta) => void;
  onReset?: (values: Record<string, unknown>, meta: SearchFormActionMeta) => void;
  submitOnEnter?: boolean;
  stripEmptyValues?: boolean;
  normalizeValues?: (values: Record<string, unknown>) => Record<string, unknown>;
  resetPageOnSearch?: boolean;
  resetPageOnReset?: boolean;
  actionsAlign?: 'left' | 'right';
  collapsible?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  collapseRenderCount?: number;
  expandText?: React.ReactNode;
  collapseText?: React.ReactNode;
  componentRegistry?: SearchFormComponentRegistry;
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
          style={{ width: '100%' }}
          placeholder={placeholder}
          aria-label={label}
          {...restConfig}
          {...componentProps}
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
          style={{ width: '100%' }}
          placeholder={rangePlaceholder}
          aria-label={label}
          {...restConfig}
          {...componentProps}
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
  const mergedClassName = cx(className, styles.root);
  const normalizedCollapseCount = Math.max(1, Math.floor(collapseRenderCount));
  const visibleFields = collapsible && mergedCollapsed ? fields.slice(0, normalizedCollapseCount) : fields;
  const canToggleCollapse = collapsible && fields.length > normalizedCollapseCount;
  const actionItemClassName = cx(styles.actionItem, actionsAlign === 'right' && styles.actionItemRight);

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
