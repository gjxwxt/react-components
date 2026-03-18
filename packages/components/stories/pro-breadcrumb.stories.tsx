import React from 'react';
import { RightOutlined } from '@ant-design/icons';

import { ProBreadCrumb } from '../src/pro-breadcrumb';

const meta = {
  title: '布局/ProBreadCrumb-面包屑',
  component: ProBreadCrumb,
  tags: ['autodocs'],
};

export default meta;

const data = [
  { path: '/', name: '首页' },
  { path: '/assets', name: '资产中心' },
  { path: '/assets/detail', name: '详情页' },
];

export const 默认分隔符 = {
  render: () => <ProBreadCrumb data={data} />,
};

export const 图标分隔符 = {
  render: () => <ProBreadCrumb data={data} separatorIcon={<RightOutlined />} />,
};


