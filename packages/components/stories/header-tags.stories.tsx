import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { HeaderTags } from '../src/header-tags';

const meta = {
  title: '导航/HeaderTags-标签导航',
  component: HeaderTags,
  tags: ['autodocs'],
  args: {
    activePath: '/assets',
    routes: [
      { path: '/home', title: '首页', affix: true },
      { path: '/assets', title: '资产中心' },
      { path: '/detail', title: '详情页' },
    ],
  },
} satisfies Meta<typeof HeaderTags>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础示例: Story = {};

export const 可关闭标签: Story = {
  render: (args) => <HeaderTags {...args} />,
};
