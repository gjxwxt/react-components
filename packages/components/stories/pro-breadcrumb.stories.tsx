import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RightOutlined, HomeOutlined, UserOutlined } from '@ant-design/icons';
import { Space } from 'antd';

import { ProBreadCrumb } from '../src/pro-breadcrumb';

const meta: Meta<typeof ProBreadCrumb> = {
  title: '数据展示/ProBreadCrumb-面包屑',
  component: ProBreadCrumb,
  tags: ['autodocs'],
  argTypes: {
    data: {
      description: '面包屑的数据源数组',
      table: {
        type: { summary: 'ProBreadCrumbItem[]' },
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
<ProBreadCrumb
  data={[
    { 
      path: '/', 
      name: <><HomeOutlined /> 首页</>,
      style: { color: '#1677ff', fontWeight: 'bold' } 
    },
    { 
      path: '/user', 
      name: <><UserOutlined /> 用户中心</>,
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
