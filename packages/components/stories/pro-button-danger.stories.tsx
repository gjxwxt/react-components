import React from 'react';

import { ProButton } from '../src/pro-button';

const meta = {
  title: '通用/ProButton-按钮',
  component: ProButton,
  tags: ['autodocs'],
};

export default meta;

export const 危险按钮 = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
      <ProButton danger type="primary">
        主要按钮
      </ProButton>
      <ProButton danger>次要按钮</ProButton>
      <ProButton danger dashed>
        虚线按钮
      </ProButton>
      <ProButton danger type="primary" ghost>
        文字按钮
      </ProButton>
    </div>
  ),
};


