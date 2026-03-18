import React from 'react';
import { Form, Input, Space } from 'antd';
import type { FormProps, SelectProps } from 'antd';
import { ProButton } from '../pro-button';
import { ProSelect } from '../pro-select';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import { useStyles } from './style';

export type SearchFormField = {
  name: string;
  label: string;
  type: 'text' | 'select';
  placeholder?: string;
  options?: SelectProps['options']; // For select type
  [key: string]: unknown; // Other props to pass to Input/Select
};

export interface SearchFormProps extends Omit<FormProps, 'onFinish' | 'onReset'> {
  /**
   * Fields configuration
   */
  fields: SearchFormField[];
  /**
   * Search callback
   */
  onSearch?: (values: Record<string, unknown>) => void;
  /**
   * Reset callback
   */
  onReset?: (values: Record<string, unknown>) => void;
  /**
   * Data testing ID
   */
  dataTestid?: string;
  'data-testid'?: string;
}

export const SearchForm: React.FC<SearchFormProps> = ({
  fields = [],
  onSearch,
  onReset,
  dataTestid,
  'data-testid': explicitTestId,
  className,
  ...formProps
}) => {
  const { styles, cx } = useStyles();
  const [form] = Form.useForm();

  const handleFinish = (values: Record<string, unknown>) => {
    onSearch?.(values);
  };

  const handleReset = () => {
    form.resetFields();
    Promise.resolve().then(() => {
      onReset?.(form.getFieldsValue(true));
    });
  };

  const renderField = (field: SearchFormField) => {
    const { type, name, ...restConfig } = field;

    if (type === 'select') {
      return (
        <ProSelect
          {...restConfig}
          dataTestid={`search-form-${name}-select`}
        />
      );
    }

    if (type === 'text') {
      return (
        <Input
          {...restConfig}
          data-testid={`search-form-${name}-input`}
        />
      );
    }

    return null;
  };

  const testId = explicitTestId ?? dataTestid ?? 'search-form';
  const mergedClassName = cx(className, styles.root);

  return (
    <div className={mergedClassName} data-testid={testId}>
      <Form
        form={form}
        layout="inline"
        onFinish={handleFinish}
        {...formProps}
      >
        {fields.map((field) => (
          <Form.Item
            key={field.name}
            name={field.name}
            label={field.label}
            className={styles.fieldItem}
          >
            {renderField(field)}
          </Form.Item>
        ))}

        <Form.Item className={styles.actionItem}>
          <Space className={styles.actionSpace}>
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
