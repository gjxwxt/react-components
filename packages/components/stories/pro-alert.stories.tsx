import React from 'react';

import { ProAlert } from '../src/pro-alert';

const meta = {
  title: '数据展示/ProAlert-提示',
  component: ProAlert,
  tags: ['autodocs'],
};

export default meta;

export const 基础提示 = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <ProAlert type="info" message="信息提示" showIcon />
      <ProAlert type="success" message="成功提示" showIcon />
      <ProAlert type="warning" message="警告提示" showIcon />
      <ProAlert type="error" message="错误提示" showIcon />
    </div>
  ),
};

export const 带描述和关闭 = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <ProAlert
        type="info"
        message="系统维护通知"
        description="系统将于今晚 23:00-24:00 进行维护升级。"
        closable
        showIcon
      />
      <ProAlert
        type="warning"
        message="配额临近上限"
        description="当前使用率已达到 85%，建议提前扩容。"
        closable
        showIcon
      />
    </div>
  ),
};


