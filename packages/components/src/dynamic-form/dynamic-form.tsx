import React from 'react';
import { DatePicker, Form, Input, InputNumber, Select, Space, Switch, TimePicker } from 'antd';
import type { FormInstance, FormProps, SelectProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import type { ProFormField } from '../pro-form';
import { useStyles } from './style';

export interface DynamicFormProps
  extends Omit<
    FormProps,
    'form' | 'onFinish' | 'onValuesChange' | 'value' | 'defaultValue' | 'initialValues' | 'onChange'
  > {
  fields: ProFormField[];
  value?: Record<string, unknown>[];
  defaultValue?: Record<string, unknown>[];
  minRows?: number;
  maxRows?: number;
  addText?: React.ReactNode;
  removeText?: React.ReactNode;
  submitText?: React.ReactNode;
  dataTestid?: string;
  onChange?: (rows: Record<string, unknown>[], form: FormInstance) => void;
  onSubmit?: (rows: Record<string, unknown>[], form: FormInstance) => void;
}

const getInitialRows = (
  value: Record<string, unknown>[] | undefined,
  defaultValue: Record<string, unknown>[] | undefined,
  minRows: number,
) => {
  const source = value ?? defaultValue;
  if (source && source.length > 0) return source;
  return Array.from({ length: minRows }, () => ({}));
};

const renderControl = (field: ProFormField) => {
  const componentProps = field.componentProps ?? {};
  const inputLikeProps = {
    ...componentProps,
    ...(field.placeholder ? { placeholder: field.placeholder } : {}),
  };

  if (field.component) {
    return React.createElement(field.component, inputLikeProps);
  }

  if (field.type === 'textarea') {
    return <Input.TextArea rows={3} {...inputLikeProps} />;
  }

  if (field.type === 'select') {
    return <Select options={field.options as SelectProps['options']} allowClear {...inputLikeProps} />;
  }

  if (field.type === 'number') {
    return <InputNumber style={{ width: '100%' }} {...inputLikeProps} />;
  }

  if (field.type === 'switch') {
    return <Switch {...componentProps} />;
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

  return <Input {...inputLikeProps} />;
};

export const DynamicForm: React.FC<DynamicFormProps> = ({
  fields,
  value,
  defaultValue,
  minRows = 1,
  maxRows = Number.POSITIVE_INFINITY,
  addText = '新增一行',
  removeText = '删除',
  submitText = '提交',
  dataTestid,
  onChange,
  onSubmit,
  ...formProps
}) => {
  const { styles } = useStyles();
  const [form] = Form.useForm();
  const scope = dataTestid ?? 'dynamic-form';
  const isControlled = value !== undefined;
  const safeMinRows = Math.max(0, Math.floor(minRows));
  const safeMaxRows = Math.max(safeMinRows, Math.floor(maxRows));

  React.useEffect(() => {
    if (!isControlled) return;
    form.setFieldsValue({ rows: value ?? [] });
  }, [form, isControlled, value]);

  const initialRows = React.useMemo(
    () => getInitialRows(value, defaultValue, safeMinRows),
    [defaultValue, safeMinRows, value],
  );

  const handleValuesChange = () => {
    const rows = (form.getFieldValue('rows') ?? []) as Record<string, unknown>[];
    onChange?.(rows, form);
  };

  const handleSubmit = async () => {
    try {
      const values = (await form.validateFields()) as { rows?: Record<string, unknown>[] };
      onSubmit?.(values.rows ?? [], form);
    } catch {
      // validation errors are rendered by Form.Item; swallow promise rejection to keep event handler safe
    }
  };

  return (
    <div className={styles.root} data-testid={createTestId(scope, 'container')}>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ rows: initialRows }}
        onValuesChange={handleValuesChange}
        {...formProps}
      >
        <Form.List name="rows">
          {(listFields, { add, remove }) => (
            <>
              {listFields.map((listField, rowIndex) => (
                <div key={listField.key} className={styles.row} data-testid={createTestId(scope, `row-${rowIndex}`)}>
                  <div className={styles.rowFields}>
                    {fields.map((field) => (
                      <Form.Item
                        key={`${listField.key}-${field.name}`}
                        name={[listField.name, field.name]}
                        label={field.label}
                        valuePropName={field.valuePropName ?? (field.type === 'switch' ? 'checked' : 'value')}
                        rules={field.formItemProps?.rules}
                        style={field.style}
                      >
                        {renderControl(field)}
                      </Form.Item>
                    ))}
                  </div>
                  <ProButton
                    danger
                    disabled={listFields.length <= safeMinRows}
                    onClick={() => remove(listField.name)}
                    dataTestid={createTestId(scope, `remove-row-${rowIndex}-button`)}
                  >
                    {removeText}
                  </ProButton>
                </div>
              ))}

              <Space>
                <ProButton
                  type="dashed"
                  disabled={listFields.length >= safeMaxRows}
                  onClick={() => add({})}
                  dataTestid={createTestId(scope, 'add-row-button')}
                >
                  {addText}
                </ProButton>
                <ProButton type="primary" onClick={handleSubmit} dataTestid={createTestId(scope, 'submit-button')}>
                  {submitText}
                </ProButton>
              </Space>
            </>
          )}
        </Form.List>
      </Form>
    </div>
  );
};
