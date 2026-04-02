import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tag, message } from 'antd';

import { ProCard } from '../src/pro-card';
import { createObjectTypeDetail } from './story-type-detail';

const cardActionDetail = createObjectTypeDetail({
  name: 'CardAction',
  fields: [
    { name: 'label', type: 'ReactNode', description: '显示文案' },
    {
      name: 'render',
      type: '(action) => ReactNode',
      optional: true,
      description: '自定义渲染函数，优先级高于 label',
    },
    { name: 'onClick', type: '() => void', optional: true, description: '点击回调' },
  ],
  notes: [
    '操作项会以列表形式展示在卡片右上角的下拉菜单中。',
    '如果不传 render，则使用默认的文本样式展示 label。',
  ],
  example: [
    'const actions: CardAction[] = [',
    "  { label: '编辑', onClick: () => console.log('编辑') },",
    "  { label: '删除', onClick: () => console.log('删除'), danger: true },",
    '];',
  ],
});

const proCardPropsDetail = createObjectTypeDetail({
  name: 'ProCardProps',
  fields: [
    { name: 'header', type: 'ReactNode', description: '卡片标题' },
    {
      name: 'shadow',
      type: "'always' | 'hover' | 'never'",
      optional: true,
      description: '阴影显示时机',
    },
    { name: 'showActions', type: 'boolean', optional: true, description: '是否显示右上角更多操作' },
    { name: 'actions', type: 'CardAction[]', optional: true, description: '操作项列表' },
    {
      name: 'hoverable',
      type: 'boolean',
      optional: true,
      description: '鼠标移过时是否浮起（默认随 shadow 状态变化）',
    },
    { name: 'bordered', type: 'boolean', optional: true, description: '是否有边框' },
  ],
  notes: [
    '卡片组件是布局的基础单元，通常配合 Grid 使用以实现响应式排版。',
    'shadow 默认为 "hover"，在复杂背景下建议使用 "always" 以增加层次感。',
  ],
  example: [
    '<ProCard header="项目概览" shadow="always">',
    '  <div>这里是内容区...</div>',
    '</ProCard>',
  ],
});

const meta = {
  title: '布局/ProCard-卡片',
  component: ProCard,
  tags: ['autodocs'],
  argTypes: {
    header: {
      control: 'text',
      description: '卡片顶部标题区。',
      table: {
        type: {
          summary: 'ReactNode',
          detail: proCardPropsDetail,
        },
      },
    },
    shadow: {
      control: 'radio',
      options: ['always', 'hover', 'never'],
      defaultValue: ['never'],
      description: '控制卡片阴影的显示时机',
    },
    actions: {
      description: '右上角更多操作菜单。',
      table: {
        type: {
          summary: 'CardAction[]',
          detail: cardActionDetail,
        },
      },
    },
    showActions: {
      control: 'boolean',
      description: '是否在右上角显示操作下拉菜单',
    },
    hoverable: {
      control: 'boolean',
      description: '鼠标移过时可浮起',
    },
    bordered: {
      control: 'boolean',
      description: '是否有边框',
    },
  },
} satisfies Meta<typeof ProCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '基础用法',
  args: {
    header: '基础卡片',
    children:
      '基础卡片的主体内容区域，ProCard 默认附带合适的内边距。如果需要阴影，根据需要设置 shadow 属性即可。例如 shadow="hover"、shadow="always"、shadow="never"。',
  },
};

export const WithActions: Story = {
  name: '带操作菜单',
  render: () => {
    return (
      <ProCard
        header="账单明细"
        showActions
        hoverable={false}
        actions={[
          { label: '导出明细记录', onClick: () => message.success('正在打包导出...') },
          { label: '删除该项', onClick: () => message.warning('删除请求已发送') },
        ]}
      >
        <p>点击右上角的更多图标，呼出「动作菜单」。</p>
        <p>常用于报表区块或卡片列表，能够大幅节省页面空间。</p>
      </ProCard>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProCard
  header="账单明细"
  showActions
  actions={[
    { label: '导出', onClick: () => {} },
    { label: '删除', onClick: () => {} },
  ]}
>
  内容...
</ProCard>`,
      },
    },
  },
};

export const ImageCard: Story = {
  name: '图片/图表容器',
  render: () => {
    return (
      <ProCard
        style={{ maxWidth: '400px' }}
        header="图片展示卡片"
        showActions
        shadow="hover"
        actions={[
          { label: '收藏', onClick: () => alert('正在收藏...') },
          { label: '分享', onClick: () => alert('正在分享...') },
        ]}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: '100%',
              height: '200px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '14px',
            }}
          >
            图片占位区域
          </div>
          <p style={{ marginTop: '12px', color: '#666' }}>
            这是一个带有图片展示的卡片组件示例，可以用于展示图片、图表等视觉内容。
          </p>
        </div>
      </ProCard>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProCard
  style={{ maxWidth: '400px' }}
  header="图片展示卡片"
  showActions
  shadow="hover"
  actions={[
    { label: '收藏', onClick: () => alert('正在收藏...') },
    { label: '分享', onClick: () => alert('正在分享...') },
  ]}
>
  <div style={{ textAlign: 'center' }}>
    <div
      style={{
        width: '100%',
        height: '200px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '14px',
      }}
    >
      图片占位区域
    </div>
    <p style={{ marginTop: '12px', color: '#666' }}>
      这是一个带有图片展示的卡片组件示例，可以用于展示图片、图表等视觉内容。
    </p>
  </div>
</ProCard>
`.trim(),
      },
    },
  },
};

export const CustomActionRender: Story = {
  name: '自定义操作渲染',
  render: () => {
    return (
      <ProCard
        header="复杂操作演示"
        showActions
        actions={[
          {
            label: '普通导出',
            onClick: () => message.success('导出中...'),
          },
          {
            render: () => (
              <div style={{ color: '#ff4d4f', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span>危险操作：销毁此项</span>
              </div>
            ),
            onClick: () => message.warning('危险操作确认'),
          },
          {
            label: (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                  alignItems: 'center',
                }}
              >
                <span>系统升级</span>
                <Tag color="processing">NEW</Tag>
              </div>
            ),
            onClick: () => message.success('升级成功'),
          },
        ]}
      >
        <p>操作菜单支持 `label` 与 `render` 双模式，复杂业务可直接挂载自定义内容。</p>
      </ProCard>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProCard
  header="复杂操作演示"
  showActions
  actions={[
    { label: '普通导出', onClick: () => {} },
    {
      render: () => <span style={{ color: '#ff4d4f' }}>危险操作：销毁此项</span>,
      onClick: () => {},
    },
    {
      label: (
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <span>系统升级</span>
          <Tag color="processing">NEW</Tag>
        </div>
      ),
      onClick: () => {},
    },
  ]}
>
  内容...
</ProCard>`,
      },
    },
  },
};

export const NestedCard: Story = {
  name: '嵌套布局',
  render: () => {
    return (
      <ProCard header="父容器卡片" style={{ backgroundColor: '#f8fafc' }}>
        <p style={{ marginBottom: 16 }}>在父卡片内部嵌套多个无边框、带悬停效果的子卡片：</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <ProCard shadow="hover" header="模块 A" bordered={false}>
            内部信息块 A
          </ProCard>
          <ProCard shadow="hover" header="模块 B" bordered={false}>
            内部信息块 B
          </ProCard>
        </div>
      </ProCard>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProCard header="外层" style={{ background: '#f5f5f5' }}>
  <div style={{ display: 'flex', gap: 16 }}>
    <ProCard shadow="hover" header="内层 A">内容</ProCard>
    <ProCard shadow="hover" header="内层 B">内容</ProCard>
  </div>
</ProCard>`,
      },
    },
  },
};
