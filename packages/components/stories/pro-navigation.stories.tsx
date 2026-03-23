import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

import { ProNavigation } from '../src/pro-navigation';

const meta = {
  title: '导航/ProNavigation-顶部导航',
  component: ProNavigation,
  tags: ['autodocs'],
  args: {
    activeKey: '/assets/overview',
    userName: '管理员',
    data: [
      { title: '首页', url: '/home' },
      {
        title: '资产中心',
        url: '/assets',
        children: [
          { title: '资源总览', url: '/assets/overview' },
          { title: '实例列表', url: '/assets/list' },
        ],
      },
      { title: '流程引擎', url: '/flow' },
    ],
  },
} satisfies Meta<typeof ProNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础示例: Story = {};

export const 带操作区: Story = {
  args: {
    buttonConfig: {
      showAlertButton: true,
      showSearchButton: true,
      showRefreshButton: true,
      showDivider: true,
      showUserInfo: true,
      showSwitchButton: true,
    },
  },
  render: (args) => <ProNavigation {...args} />,
};
