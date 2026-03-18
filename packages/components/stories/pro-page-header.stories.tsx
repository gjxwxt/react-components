import React from 'react';

import { ProPageHeader } from '../src/pro-page-header';

const meta = {
  title: '导航/ProPageHeader-页头',
  component: ProPageHeader,
  tags: ['autodocs'],
};

export default meta;

export const 基础示例 = {
  render: () => <ProPageHeader title="资产中心" subTitle="资源总览" onBack={() => {}} />,
};

