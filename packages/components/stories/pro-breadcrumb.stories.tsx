import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RightOutlined, HomeOutlined, UserOutlined } from '@ant-design/icons';
import { Space } from 'antd';

import { ProBreadCrumb } from '../src/pro-breadcrumb';
import { createObjectTypeDetail } from './story-type-detail';

const breadcrumbItemDetail = createObjectTypeDetail({
  name: 'ProBreadCrumbItem',
  fields: [
    {
      name: 'path',
      type: 'string',
      description: '面包屑项的路由路径（唯一标识）',
    },
    {
      name: 'name',
      type: 'ReactNode',
      description: '面包屑项的显示名称',
    },
    {
      name: 'maxWidth',
      type: 'number | string',
      optional: true,
      description: '文本最大显示宽度，超出部分自动显示省略号并配合 Tooltip 展示',
    },
    {
      name: 'className',
      type: 'string',
      optional: true,
      description: '个性化类名',
    },
    {
      name: 'style',
      type: 'CSSProperties',
      optional: true,
      description: '个性化样式',
    },
    {
      name: 'onClick',
      type: '() => void',
      optional: true,
      description: '自定义点击回调',
    },
  ],
  notes: [
    'maxWidth 属性非常实用，它可以防止过长的路径撑破布局，并自动提供 Tooltip 查看完整文字。',
    '通常配合 react-router 或其他路由库在 onClick 中处理跳转逻辑。',
  ],
  example: [
    'const data: ProBreadCrumbItem[] = [',
    "  { name: '首页', path: '/home' },",
    "  { name: '资产管理', path: '/assets' },",
    "  { name: '这是一款名称非常长非常长的资产名称', path: '/assets/123', maxWidth: 120 },",
    '];',
  ],
});

const meta: Meta<typeof ProBreadCrumb> = {
  title: '导航/ProBreadCrumb-面包屑',
  component: ProBreadCrumb,
  tags: ['autodocs'],
  argTypes: {
    data: {
      description: '面包屑的数据源数组',
      table: {
        type: {
          summary: 'ProBreadCrumbItem[]',
          detail: breadcrumbItemDetail,
        },
      },
    },
    separator: {
      control: 'text',
      description: '面包屑分隔符文本，默认为 `/`（受 antd 原生支持）',
    },
    separatorIcon: {
      control: false,
      description: '自定义分隔符图标节点（优先级高于 separator）',
    },
    className: {
      control: 'text',
      description: '根容器附加类名',
    },
    style: {
      control: 'object',
      description: '根容器内联样式',
    },
    dataTestid: {
      control: 'text',
      description: '测试钩子 ID',
    },
  },
};

export default meta;

type Story = StoryObj<typeof ProBreadCrumb>;

const basicData = [
  { path: '/', name: '首页' },
  { path: '/assets', name: '资产中心' },
  { path: '/assets/detail', name: '详情页' },
];

export const 基础用法: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProBreadCrumb
  data={[
    { path: '/', name: '首页' },
    { path: '/assets', name: '资产中心' },
    { path: '/assets/detail', name: '详情页' },
  ]}
/>`,
      },
    },
  },
  render: () => <ProBreadCrumb data={basicData} />,
};

export const 图标分隔符: Story = {
  parameters: {
    docs: {
      source: {
        code: `
import { RightOutlined } from '@ant-design/icons';

<ProBreadCrumb 
  data={basicData} 
  separatorIcon={<RightOutlined />} 
/>`,
      },
    },
  },
  render: () => <ProBreadCrumb data={basicData} separatorIcon={<RightOutlined />} />,
};

export const 超长文本: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProBreadCrumb
  data={[
    { path: '/', name: '首页' },
    { 
      path: '/long', 
      name: '这是一个非常非常长的面包屑节点名称用于测试自动截断', 
      maxWidth: 160 
    },
    { path: '/detail', name: '详情' },
  ]}
/>`,
      },
    },
  },
  render: () => (
    <ProBreadCrumb
      data={[
        { path: '/', name: '首页' },
        {
          path: '/long',
          name: '这是一个非常非常长的面包屑节点名称用于测试自动截断',
          maxWidth: 160,
        },
        { path: '/detail', name: '详情' },
      ]}
    />
  ),
};

export const 自定义样式: Story = {
  parameters: {
    docs: {
      source: {
        code: `
import { HomeOutlined, UserOutlined } from '@ant-design/icons';
import { Space } from 'antd';

<ProBreadCrumb
  data={[
    { 
      path: '/', 
      name: (
        <Space size={4}>
          <HomeOutlined />
          首页
        </Space>
      ),
      style: { color: '#1677ff', fontWeight: 'bold' } 
    },
    { 
      path: '/user', 
      name: (
        <Space size={4}>
          <UserOutlined />
          用户中心
        </Space>
      ),
      className: 'custom-breadcrumb-item'
    },
    { path: '/setting', name: '设置' },
  ]}
/>`,
      },
    },
  },
  render: () => (
    <ProBreadCrumb
      data={[
        {
          path: '/',
          name: (
            <Space size={4}>
              <HomeOutlined />
              首页
            </Space>
          ),
          style: { color: '#1677ff', fontWeight: 'bold' },
        },
        {
          path: '/user',
          name: (
            <Space size={4}>
              <UserOutlined />
              用户中心
            </Space>
          ),
          className: 'custom-breadcrumb-item',
        },
        { path: '/setting', name: '设置' },
      ]}
    />
  ),
};
