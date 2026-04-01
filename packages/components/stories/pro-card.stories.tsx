import React from 'react';
import { ProCard } from '../src/pro-card';

const meta = {
  title: '数据展示/ProCard-卡片',
  component: ProCard,
  tags: ['autodocs'],
  argTypes: {
    header: {
      control: 'text',
      description: '卡片顶部标题区（替代原生的 title）',
    },
    shadow: {
      control: 'radio',
      options: ['always', 'hover', 'never'],
      defaultValue: ['never'],
      description: '控制卡片阴影的显示时机',
      table: {
        defaultValue: { summary: "'never'" },
      },
    },
    actions: {
      description: `
\`\`\`ts
interface CardAction {
  label?: React.ReactNode;
  render?: (action: CardAction) => React.ReactNode;
  onClick?: () => void;
}
\`\`\``,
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
};

export default meta;

export const Default = {
  name: '基础用法',
  args: {
    header: '基础卡片',
    children:
      '基础卡片的主体内容区域，ProCard 默认附带合适的内边距。如果需要阴影，根据需要设置 shadow 属性即可。例如 shadow="hover"、shadow="always"、shadow="never"。',
  },
};

export const WithActions = {
  name: '带操作菜单',
  render: () => {
    return (
      <ProCard
        header="账单明细"
        showActions
        hoverable={false}
        actions={[
          { label: '导出明细记录', onClick: () => alert('正在打包导出 Excel...') },
          { label: '删除该项', onClick: () => alert('已经发起删除请求') },
        ]}
      >
        <p>点击右上角的三个点，它会呼出企业级组件常带的「更多动作」独立层下拉菜单！</p>
        <p>这对于带有多种操作行为的报表区块极为实用，你不需要再自己写一系列的菜单组件。</p>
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
    { label: '导出明细记录', onClick: () => alert('正在打包导出 Excel...') },
    { label: '删除该项', onClick: () => alert('已经发起删除请求') },
  ]}
>
  <p>点击右上角的三个点，它会呼出企业级组件常带的「更多动作」独立层下拉菜单！</p>
</ProCard>
`.trim(),
      },
    },
  },
};

export const ImageCard = {
  name: '图片展示卡片',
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

export const CustomActionRender = {
  name: '自定义操作渲染',
  render: () => {
    return (
      <ProCard
        header="复杂操作演示"
        showActions
        actions={[
          {
            label: '普通导出',
            onClick: () => alert('导出中...'),
          },
          {
            render: () => (
              <div style={{ color: 'red', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span>危险操作：销毁此项</span>
              </div>
            ),
            onClick: () => confirm('你确定吗？'),
          },
          {
            label: (
              <div
                style={{ display: 'flex', justifyContent: 'space-between', width: '100%', gap: 20 }}
              >
                <span>系统升级</span>
                <span style={{ color: '#aaa', fontSize: '10px' }}>NEW</span>
              </div>
            ),
            onClick: () => alert('升级成功'),
          },
        ]}
      >
        <p>
          我们的操作菜单现在不仅能放文字，还能通过 <code>render</code> 渲染任何你想要的东西！
        </p>
      </ProCard>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProCard header="复杂操作演示" showActions actions={[
  { 
    label: '普通导出', 
    onClick: () => alert('导出中...') 
  },
  { 
    render: () => (
      <div style={{ color: 'red', display: 'flex', alignItems: 'center', gap: 4 }}>
        <span>危险操作：销毁此项</span>
      </div>
    ),
    onClick: () => confirm('你确定吗？')
  },
  {
    label: (
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', gap: 20 }}>
        <span>系统升级</span>
        <span style={{ color: '#aaa', fontSize: '10px' }}>NEW</span>
      </div>
    ),
    onClick: () => alert('升级成功')
  }
]}>
  <p>内容区域...</p>
</ProCard>
`.trim(),
      },
    },
  },
};
export const NestedCard = {
  name: '嵌套卡片',
  render: () => {
    return (
      <ProCard header="父级外层载体卡片，包含背景色区分" style={{ backgroundColor: '#fafafa' }}>
        <p style={{ marginBottom: 16 }}>
          由于 ProCard 的高度封装，它在嵌套展示下依然能维持很好的视觉层次结构：
        </p>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ProCard shadow="hover" header="内部模块甲" bordered={false} style={{ flex: 1 }}>
            内部结构块甲主体信息展示栏位。它移除了边框来进行扁平化布局。
          </ProCard>
          <ProCard shadow="hover" header="内部模块乙" bordered={false} style={{ flex: 1 }}>
            内部结构块乙主体信息展示栏位。
          </ProCard>
        </div>
      </ProCard>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProCard header="父级外层载体卡片，包含背景色区分" style={{ backgroundColor: '#fafafa' }}>
  <p style={{ marginBottom: 16 }}>由于 ProCard 的高度封装，它在嵌套展示下依然能维持很好的视觉层次结构：</p>
  <div style={{ display: 'flex', gap: '16px' }}>
    <ProCard shadow="hover" header="内部模块甲" bordered={false} style={{ flex: 1 }}>
      内部结构块甲主体信息展示栏位。它移除了边框来进行扁平化布局。
    </ProCard>
    <ProCard shadow="hover" header="内部模块乙" bordered={false} style={{ flex: 1 }}>
      内部结构块乙主体信息展示栏位。
    </ProCard>
  </div>
</ProCard>
`.trim(),
      },
    },
  },
};
