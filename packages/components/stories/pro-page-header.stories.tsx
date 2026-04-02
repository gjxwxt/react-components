import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space, Tag } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProBreadCrumb } from '../src/pro-breadcrumb';
import { ProPageHeader } from '../src/pro-page-header';
import { createObjectTypeDetail } from './story-type-detail';

const proPageHeaderPropsDetail = createObjectTypeDetail({
  name: 'ProPageHeaderProps',
  fields: [
    {
      name: 'onBack',
      type: '() => void',
      optional: true,
      description: '返回按钮回调。传入后会自动显示左侧返回箭头。',
    },
  ],
  notes: [
    '页头组件标准放置于内容区顶部，通常包含面包屑、标题、副标题及其右上角的操作按钮。',
    '标题区支持嵌入 Tag 或其他 ReactNode 以展示状态信息。',
  ],
  example: [
    '<ProPageHeader',
    "  title='用户详情'",
    "  subTitle='管理系统内所有注册用户的基本信息'",
    "  extra={<ProButton type='primary'>编辑</ProButton>}",
    '  onBack={() => history.back()}',
    '/>',
  ],
});

const meta = {
  title: '布局/ProPageHeader-页头',
  component: ProPageHeader,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: '页头主要标题。',
      table: {
        type: {
          summary: 'ReactNode',
          detail: proPageHeaderPropsDetail,
        },
      },
    },
    subTitle: { control: 'text' },
    extra: { control: false },
  },
} satisfies Meta<typeof ProPageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础示例: Story = {
  name: '基础页头',
  args: {
    title: '资产中心',
    subTitle: '资源总览与统计信息',
    onBack: () => console.log('back clicked'),
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProPageHeader
  title="资产中心"
  subTitle="资源总览与统计信息"
  onBack={() => console.log('back')}
/>`,
      },
    },
  },
};

export const 业务场景集成: Story = {
  name: '业务场景集成',
  render: () => (
    <div style={{ background: '#f5f7fa', padding: 24, minHeight: 200 }}>
      <ProPageHeader
        title="审批流程引擎改造"
        subTitle="编号：ORD-2026-001"
        onBack={() => {}}
        extra={
          <Space>
            <Tag color="blue">进行中</Tag>
            <ProButton>取消</ProButton>
            <ProButton type="primary">保存修改</ProButton>
          </Space>
        }
      />
      <div style={{ marginTop: 16, padding: 24, background: '#fff', borderRadius: 8 }}>
        此处是主内容区域，顶部的 ProPageHeader 提供了清晰的上下文。
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProPageHeader
  title="订单详情"
  subTitle="ORD-2026-001"
  onBack={() => {}}
  extra={
    <Space>
      <Tag color="blue">进行中</Tag>
      <ProButton>取消</ProButton>
      <ProButton type="primary">提交</ProButton>
    </Space>
  }
/>`,
      },
    },
  },
};

export const 配合面包屑使用: Story = {
  name: '配合面包屑使用',
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <ProBreadCrumb
        data={[
          { path: '/', name: '首页' },
          { path: '/assets', name: '资产管理' },
          { path: '/assets/detail', name: '资源详情' },
        ]}
      />
      <ProPageHeader
        title="云服务器 ECS-01"
        subTitle="所属实例：ins-8x2cc"
        extra={
          <ProButton type="primary" danger>
            释放资源
          </ProButton>
        }
      />
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `
<>
  <ProBreadCrumb
    data={[
      { path: '/', name: '首页' },
      { path: '/assets', name: '资产管理' },
      { path: '/assets/detail', name: '资源详情' },
    ]}
  />
  <ProPageHeader
    title="资源详情"
    subTitle="ID: 12345"
    extra={<ProButton type="primary">操作</ProButton>}
  />
</>`,
      },
    },
  },
};
