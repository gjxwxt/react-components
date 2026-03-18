import React from 'react';
import { EditOutlined } from '@ant-design/icons';

import { ProButton } from '../src/pro-button';

const meta = {
  title: '通用/ProButton-按钮',
  component: ProButton,
  tags: ['autodocs'],
};

export default meta;

export const 其他按钮 = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
      <ProButton type="primary" icon={<EditOutlined />}>
        主要按钮
      </ProButton>
      <ProButton icon={<EditOutlined />}>次要按钮</ProButton>
      <ProButton dashed icon={<EditOutlined />}>
        虚线按钮
      </ProButton>
      <ProButton type="primary" ghost icon={<EditOutlined />}>
        文字按钮
      </ProButton>
    </div>
  ),
};


