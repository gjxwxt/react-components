import React from 'react';

import { ProEllipsis, ProEllipsisProps } from '../src/pro-ellipsis';

const meta = {
  title: '数据展示/ProEllipsis-文本省略',
  component: ProEllipsis,
  tags: ['autodocs'],
  argTypes: {
    width: {
      control: 'text',
      description: '文本容器宽度',
    },
    lineClamp: {
      control: 'number',
      description: '最大显示行数',
    },
    placement: {
      control: 'select',
      options: [
        'top',
        'left',
        'right',
        'bottom',
        'topLeft',
        'topRight',
        'bottomLeft',
        'bottomRight',
        'leftTop',
        'leftBottom',
        'rightTop',
        'rightBottom',
      ],
      description: '气泡框位置',
    },
    color: {
      control: 'color',
      description: '气泡框背景色',
    },
    mouseEnterDelay: {
      control: 'number',
      description: '鼠标移入后延时多少秒才显示气泡',
    },
    zIndex: {
      control: 'number',
      description: '气泡的 z-index',
    },
  },
};

export default meta;

const longText =
  '这是一段用于演示省略效果的长文本，这是一段用于演示省略效果的长文本，这是一段用于演示省略效果的长文本。';

export const 基础演示 = {
  args: {
    width: '400px',
    lineClamp: 1,
    placement: 'top',
    children: longText,
  },
  render: (args: ProEllipsisProps) => (
    <div
      style={{ padding: '24px', backgroundColor: '#fafafa', width: '600px', borderRadius: '4px' }}
    >
      <ProEllipsis {...args} />
    </div>
  ),
};

export const 单行省略 = {
  render: () => (
    <div style={{ width: '400px' }}>
      <ProEllipsis lineClamp={1}>{longText}</ProEllipsis>
    </div>
  ),
};

export const 多行省略 = {
  render: () => (
    <div style={{ width: '280px' }}>
      <ProEllipsis lineClamp={2}>{longText}</ProEllipsis>
    </div>
  ),
};

export const 透传Tooltip属性 = {
  render: () => (
    <div style={{ width: '400px' }}>
      <ProEllipsis
        lineClamp={1}
        color="purple"
        placement="bottomLeft"
        overlayInnerStyle={{ maxWidth: '500px', fontSize: '14px' }}
      >
        {longText}
      </ProEllipsis>
    </div>
  ),
};

export const 文本未截断则无提示 = {
  render: () => (
    <div
      style={{ width: '400px', backgroundColor: '#f5f5f5', padding: '12px', borderRadius: '4px' }}
    >
      <ProEllipsis lineClamp={1}>
        这是一段只占几个字的极短文本，不会被截断，所以绝不触发气泡。
      </ProEllipsis>
    </div>
  ),
};
