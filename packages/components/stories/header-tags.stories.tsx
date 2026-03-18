import React from 'react';

import { HeaderTags } from '../src/header-tags';

const meta = {
  title: '导航/HeaderTags-标签导航',
  component: HeaderTags,
  tags: ['autodocs'],
};

export default meta;

export const 基础示例 = {
  render: () => (
    <HeaderTags
      activePath="/assets"
      routes={[
        { path: '/home', title: '首页', affix: true },
        { path: '/assets', title: '资产中心' },
        { path: '/detail', title: '详情页' },
      ]}
    />
  ),
};

