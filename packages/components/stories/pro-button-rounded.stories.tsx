import React from 'react';

import { ProButton } from '../src/pro-button';

const meta = {
  title: '通用/ProButton-按钮',
  component: ProButton,
  tags: ['autodocs'],
};

export default meta;

export const 圆角按钮 = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
      <ProButton type="primary" shape="round">
        主要按钮
      </ProButton>
      <ProButton shape="round">次要按钮</ProButton>
      <ProButton dashed shape="round">
        虚线按钮
      </ProButton>
      <ProButton type="primary" ghost shape="round">
        文字按钮
      </ProButton>
    </div>
  ),
};


