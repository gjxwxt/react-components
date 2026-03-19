import React from 'react';
import { Form, Input, InputNumber, Select, Switch, Tooltip } from 'antd';
import type { FormInstance, FormItemProps, FormProps, SelectProps } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

type ProFormFieldType = 'input' | 'textarea' | 'select' | 'number' | 'switch';

type HiddenResolver = boolean | ((values: Record<string, unknown>) => boolean);

export interface ProFormField {
  name: string;
  label: React.ReactNode;
  type: ProFormFieldType;
  tooltip?: React.ReactNode;
  hidden?: HiddenResolver;
  placeholder?: string;
  options?: SelectProps['options'];
  formItemProps?: Omit<FormItemProps, 'name' | 'label'>;
  componentProps?: Record<string, unknown>;
}

export interface ProFormProps extends Omit<FormProps, 'onFinish' | 'form'> {
  fields: ProFormField[];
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

export const ProForm: React.FC<ProFormProps> = ({
  fields,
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
}) => {
  const { styles, cx } = useStyles();
  const [form] = Form.useForm();
  const values = Form.useWatch([], form) ?? {};
  const scope = dataTestid ?? 'pro-form';

  const handleSubmit = async () => {
    const nextValues = (await form.validateFields()) as Record<string, unknown>;
    onSubmit?.(nextValues, form);
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel?.(form.getFieldsValue(true), form);
  };

  const renderControl = (field: ProFormField) => {
    const componentProps = field.componentProps ?? {};
    const inputLikeProps = { placeholder: field.placeholder, ...componentProps };

    if (field.type === 'textarea') {
      return <Input.TextArea rows={4} {...inputLikeProps} />;
    }

    if (field.type === 'select') {
      return <Select options={field.options} allowClear {...inputLikeProps} />;
    }

    if (field.type === 'number') {
      return <InputNumber style={{ width: '100%' }} {...inputLikeProps} />;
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
    <div className={styles.root} data-testid={createTestId(scope, 'container')}>
      <Form form={form} initialValues={initialValues} layout={layout} {...formProps}>
        {fields.map((field) => {
          if (resolveHidden(field.hidden, values)) return null;
          const valuePropName = field.type === 'switch' ? 'checked' : 'value';
          return (
            <Form.Item
              key={field.name}
              name={field.name}
              label={renderLabel(field.label, field.tooltip)}
              valuePropName={valuePropName}
              className={cx(styles.item, field.formItemProps?.className)}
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
