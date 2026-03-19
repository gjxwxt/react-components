import React from 'react';
import { DatePicker, Form, Input, InputNumber, Select, Switch, TimePicker, Tooltip } from 'antd';
import type { FormInstance, FormItemProps, FormProps, SelectProps } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { ProComponentsConfigContext, type ProComponentRegistry } from '../pro-config-provider';
import { useStyles } from './style';

type ProFormBuiltinFieldType =
  | 'input'
  | 'textarea'
  | 'select'
  | 'number'
  | 'switch'
  | 'date'
  | 'time'
  | 'dateRange';
type ProFormFieldType = ProFormBuiltinFieldType | string;

type HiddenResolver = boolean | ((values: Record<string, unknown>) => boolean);

type DependencyHiddenResolver =
  | boolean
  | Record<string, boolean>
  | ((sourceValue: unknown, values: Record<string, unknown>) => boolean);

export interface ProFormDependency {
  source: string;
  target: string;
  optionsMap?: Record<string, NonNullable<SelectProps['options']>>;
  hidden?: DependencyHiddenResolver;
  resetOnSourceChange?: boolean;
}

export interface ProFormFieldRenderContext {
  field: ProFormField;
  values: Record<string, unknown>;
  form: FormInstance;
}

export interface ProFormField {
  name: string;
  label: React.ReactNode;
  type: ProFormFieldType;
  tooltip?: React.ReactNode;
  hidden?: HiddenResolver;
  placeholder?: string;
  options?: SelectProps['options'];
  component?: React.ComponentType<any>;
  formItemProps?: Omit<FormItemProps, 'name' | 'label'>;
  componentProps?: Record<string, unknown>;
  valuePropName?: string;
  render?: (context: ProFormFieldRenderContext) => React.ReactNode;
  style?: React.CSSProperties;
}

export interface ProFormRef {
  form: FormInstance;
  getValues: () => Record<string, unknown>;
  setValues: (values: Record<string, unknown>) => void;
  resetFields: () => void;
  validate: () => Promise<Record<string, unknown>>;
}

export interface ProFormProps extends Omit<FormProps, 'onFinish' | 'form'> {
  fields: ProFormField[];
  dependencies?: ProFormDependency[];
  componentRegistry?: ProComponentRegistry;
  style?: React.CSSProperties;
  formStyle?: React.CSSProperties;
  formItemStyle?: React.CSSProperties;
  initialValues?: Record<string, unknown>;
  submitText?: string;
  cancelText?: string;
  operation?: React.ReactNode;
  showFootButton?: boolean;
  dataTestid?: string;
  onSubmit?: (values: Record<string, unknown>, form: FormInstance) => void;
  onCancel?: (values: Record<string, unknown>, form: FormInstance) => void;
}

const renderLabel = (label: React.ReactNode, tooltip?: React.ReactNode) => {
  if (!tooltip) return label;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      {label}
      <Tooltip title={tooltip}>
        <InfoCircleOutlined />
      </Tooltip>
    </span>
  );
};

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

const ProFormInner: React.ForwardRefRenderFunction<ProFormRef, ProFormProps> = (
  {
    fields,
    dependencies = [],
    componentRegistry,
    style,
    formStyle,
    formItemStyle,
    initialValues,
    submitText = '确定',
    cancelText = '取消',
    operation,
    showFootButton = true,
    dataTestid,
    onSubmit,
    onCancel,
    layout = 'vertical',
    ...formProps
  },
  ref,
) => {
  const { styles, cx } = useStyles();
  const componentsConfig = React.useContext(ProComponentsConfigContext);
  const [form] = Form.useForm();
  const values = (Form.useWatch([], form) ?? {}) as Record<string, unknown>;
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
      const sourceValue = values[dependency.source];

      if (dependency.optionsMap) {
        optionsMap.set(dependency.target, dependency.optionsMap[String(sourceValue)] ?? []);
      }

      const hidden = resolveDependencyHidden(dependency.hidden, sourceValue, values);
      if (hidden !== undefined) {
        hiddenMap.set(dependency.target, hidden);
      }
    });

    return { hiddenMap, optionsMap };
  }, [dependencies, values]);

  const previousSourceValuesRef = React.useRef<Record<string, unknown>>({});
  React.useEffect(() => {
    dependencies.forEach((dependency) => {
      if (!dependency.optionsMap || dependency.resetOnSourceChange === false) return;

      const sourceKey = `${dependency.source}->${dependency.target}`;
      const previousValue = previousSourceValuesRef.current[sourceKey];
      const currentValue = values[dependency.source];

      if (previousValue !== undefined && previousValue !== currentValue) {
        form.setFieldValue(dependency.target, undefined);
      }

      previousSourceValuesRef.current[sourceKey] = currentValue;
    });
  }, [dependencies, form, values]);

  React.useImperativeHandle(
    ref,
    () => ({
      form,
      getValues: () => form.getFieldsValue(true),
      setValues: (nextValues) => form.setFieldsValue(nextValues),
      resetFields: () => form.resetFields(),
      validate: async () => (await form.validateFields()) as Record<string, unknown>,
    }),
    [form],
  );

  const handleSubmit = async () => {
    const nextValues = (await form.validateFields()) as Record<string, unknown>;
    onSubmit?.(nextValues, form);
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel?.(form.getFieldsValue(true), form);
  };

  const renderControl = (field: ProFormField) => {
    if (field.render) {
      return field.render({ field, values, form });
    }

    const componentProps = field.componentProps ?? {};
    const dependencyOptions = dependencyResult.optionsMap.get(field.name);
    const options = dependencyOptions ?? field.options;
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

    if (field.type === 'select') {
      return <Select options={options} allowClear {...inputLikeProps} />;
    }

    if (field.type === 'number') {
      return <InputNumber style={{ width: '100%' }} {...inputLikeProps} />;
    }

    if (field.type === 'date') {
      return <DatePicker style={{ width: '100%' }} {...inputLikeProps} />;
    }

    if (field.type === 'time') {
      return <TimePicker style={{ width: '100%' }} {...inputLikeProps} />;
    }

    if (field.type === 'dateRange') {
      return <DatePicker.RangePicker style={{ width: '100%' }} {...componentProps} />;
    }

    if (field.type === 'switch') {
      return <Switch {...componentProps} />;
    }

    return <Input {...inputLikeProps} />;
  };

  const footer = showFootButton
    ? operation ?? (
        <div className={styles.footerButtons}>
          <ProButton type="primary" onClick={handleSubmit} dataTestid={createTestId(scope, 'submit-button')}>
            {submitText}
          </ProButton>
          <ProButton onClick={handleCancel} dataTestid={createTestId(scope, 'cancel-button')}>
            {cancelText}
          </ProButton>
        </div>
      )
    : null;

  return (
    <div className={styles.root} style={style} data-testid={createTestId(scope, 'container')}>
      <Form form={form} initialValues={initialValues} layout={layout} style={formStyle ?? style} {...formProps}>
        {fields.map((field) => {
          const fieldHiddenByDependency = dependencyResult.hiddenMap.get(field.name);
          const hidden = fieldHiddenByDependency ?? resolveHidden(field.hidden, values);
          if (hidden) return null;

          const valuePropName = field.valuePropName ?? (field.type === 'switch' ? 'checked' : 'value');
          return (
            <Form.Item
              key={field.name}
              name={field.name}
              label={renderLabel(field.label, field.tooltip)}
              valuePropName={valuePropName}
              className={cx(styles.item, field.formItemProps?.className)}
              style={{
                ...(formItemStyle ?? {}),
                ...(field.formItemProps?.style ?? {}),
                ...(field.style ?? {}),
              }}
              {...field.formItemProps}
            >
              {renderControl(field)}
            </Form.Item>
          );
        })}
        {footer ? <Form.Item className={styles.operation}>{footer}</Form.Item> : null}
      </Form>
    </div>
  );
};

export const ProForm = React.forwardRef<ProFormRef, ProFormProps>(ProFormInner);

ProForm.displayName = 'ProForm';
