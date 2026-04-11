import React from 'react';
import { Form } from 'antd';
import type { FormListProps } from 'antd/es/form';

export type ProFormListProps = FormListProps;

export const ProFormList: React.FC<ProFormListProps> = ({ children, ...props }) => {
  return <Form.List {...props}>{children}</Form.List>;
};

ProFormList.displayName = 'ProFormList';
