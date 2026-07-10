import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tag, message } from 'antd';

import { ProCard } from '../src/pro-card';
import { ProConfigProvider } from '../src/pro-config-provider';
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
    {
      name: 'wrapperStyle',
      type: 'CSSProperties',
      optional: true,
      description: '外层定位容器样式；style 会透传到底层 Card',
    },
  ],
  notes: [
    '卡片组件是布局的基础单元，通常配合 Grid 使用以实现响应式排版。',
    'shadow 默认为 "hover"，在复杂背景下建议使用 "always" 以增加层次感。',
    'style 和 className 会作用到底层 antd Card；如需定制外层定位容器，请使用 wrapperStyle。',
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

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  render: () => (
    <ProConfigProvider
      sizePreset="adaptive-rem"
      cssVariables={{
        '--cvicse-surface-padding-md': '2rem',
      }}
    >
      <div style={{ display: 'grid', gap: 24, padding: 24 }}>
        <ProCard header="adaptive-rem 卡片" showActions actions={[{ label: '编辑' }, { label: '导出' }]}>
          <p>body padding 和右上角 action offset 现在都默认引用 surface 语义角色层。</p>
          <p>这里额外把 `--cvicse-surface-padding-md` 改成 2rem，用来观察卡片内容区与 action 锚点是否联动。</p>
        </ProCard>
      </div>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProCard 的 body padding 与 action offset 同时挂在 `surface-*` 语义角色层上。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{ '--cvicse-surface-padding-md': '2rem' }}
>
  <ProCard header="adaptive-rem 卡片" showActions actions={[{ label: '编辑' }]}>
    内容...
  </ProCard>
</ProConfigProvider>`,
      },
    },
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

export const ThemeCustomizeGuide: Story = {
  name: '主题变量示例（阴影）',
  render: () => {
    const [themeKey, setThemeKey] = React.useState<'light' | 'dark' | 'brand'>('light');
    const [overrideScope, setOverrideScope] = React.useState<'global' | 'local'>('local');
    const [cardShadow, setCardShadow] = React.useState('0 2px 8px rgba(0, 0, 0, 0.15)');

    const globalCssVariables =
      overrideScope === 'global'
        ? ({ '--cvicse-card-shadow': cardShadow } as Record<`--${string}`, string>)
        : undefined;
    const localStyle =
      overrideScope === 'local'
        ? ({ '--cvicse-card-shadow': cardShadow } as unknown as React.CSSProperties)
        : undefined;

    const snippet = `<ProConfigProvider
  themeKey="${themeKey}"
  cssVariables={${JSON.stringify(globalCssVariables ?? {}, null, 2)}}
>
  <div style={${JSON.stringify(localStyle ?? {}, null, 2)}}>
    <ProCard shadow="always" header="指标卡">内容</ProCard>
  </div>
</ProConfigProvider>`;

    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <div style={{ display: 'grid', gap: 8 }}>
          <div style={{ fontWeight: 600 }}>
            `--cvicse-card-shadow`：控制 ProCard 的 always 阴影。
          </div>
          <div style={{ color: '#5f6b7a', fontSize: 12 }}>
            建议：需要全局统一就用 <code>ProConfigProvider cssVariables</code>
            ；仅当前区域就放外层容器
            <code>style</code>。
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {(['light', 'dark', 'brand'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setThemeKey(item)}
              style={{
                border: '1px solid #d0d7e2',
                borderRadius: 6,
                padding: '4px 10px',
                background: item === themeKey ? '#1677ff' : '#fff',
                color: item === themeKey ? '#fff' : '#1f2329',
                cursor: 'pointer',
              }}
            >
              {item}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOverrideScope('global')}
            style={{
              border: '1px solid #d0d7e2',
              borderRadius: 6,
              padding: '4px 10px',
              background: overrideScope === 'global' ? '#13c2c2' : '#fff',
              color: overrideScope === 'global' ? '#fff' : '#1f2329',
              cursor: 'pointer',
            }}
          >
            全局覆盖
          </button>
          <button
            type="button"
            onClick={() => setOverrideScope('local')}
            style={{
              border: '1px solid #d0d7e2',
              borderRadius: 6,
              padding: '4px 10px',
              background: overrideScope === 'local' ? '#722ed1' : '#fff',
              color: overrideScope === 'local' ? '#fff' : '#1f2329',
              cursor: 'pointer',
            }}
          >
            局部覆盖
          </button>
        </div>

        <div style={{ display: 'grid', gap: 8 }}>
          <label style={{ fontSize: 12, color: '#5f6b7a' }}>
            阴影变量值（支持 box-shadow 语法）
          </label>
          <input
            type="text"
            value={cardShadow}
            onChange={(e) => setCardShadow(e.currentTarget.value)}
            style={{
              border: '1px solid #d0d7e2',
              borderRadius: 6,
              fontFamily: 'monospace',
              fontSize: 12,
              padding: '6px 8px',
            }}
          />
        </div>

        <ProConfigProvider themeKey={themeKey} cssVariables={globalCssVariables}>
          <div style={{ display: 'grid', gap: 12, ...(localStyle ?? {}) }}>
            <ProCard shadow="always" header="阴影变量实时预览">
              当前阴影：<code>{cardShadow}</code>
            </ProCard>
            <ProCard shadow="never" header="对照卡（shadow=never）">
              该卡不受 <code>--cvicse-card-shadow</code> 影响。
            </ProCard>
          </div>
        </ProConfigProvider>

        <ProCard header="可复制接入代码" shadow="never">
          <pre
            style={{
              margin: 0,
              padding: 12,
              borderRadius: 8,
              background: '#0f172a',
              color: '#e2e8f0',
              overflowX: 'auto',
              whiteSpace: 'pre',
              fontSize: 12,
              lineHeight: 1.6,
            }}
          >
            {snippet}
          </pre>
        </ProCard>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProConfigProvider
  themeKey="light"
  cssVariables={{
    '--cvicse-card-shadow': '0 12px 28px rgba(15, 23, 42, 0.18)',
  }}
>
  <ProCard shadow="always" header="指标卡">内容</ProCard>
</ProConfigProvider>`,
      },
    },
  },
};
