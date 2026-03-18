import React from 'react';

import { ProDescription } from '../src/pro-description';

const meta = {
  title: '数据展示/ProDescription-描述列表',
  component: ProDescription,
  tags: ['autodocs'],
};

export default meta;

export const 基础示例 = {
  render: () => (
    <ProDescription
      title="资产信息"
      data={{ name: '主机A', status: '运行中', owner: '' }}
      schema={[
        { label: '名称', prop: 'name' },
        { label: '状态', prop: 'status' },
        { label: '负责人', prop: 'owner', default: '-' },
      ]}
    />
  ),
};

