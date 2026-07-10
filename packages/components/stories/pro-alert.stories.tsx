import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProAlert } from '../src/pro-alert';
import { ProConfigProvider } from '../src/pro-config-provider';

const meta: Meta<typeof ProAlert> = {
  title: '反馈/ProAlert-提示',
  component: ProAlert,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'info', 'warning', 'error'],
      description: '【透传】 提示类型',
    },
    message: {
      control: 'text',
      description: '【透传】 核心警告提示内容',
    },
    description: {
      control: 'text',
      description: '【透传】 辅助性文字介绍',
    },
    showIcon: {
      control: 'boolean',
      description: '【透传】 是否显示预设类型的标志图标',
    },
    closable: {
      control: 'boolean',
      description: '【透传】 允许关闭警告框',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProAlert>;

export const 基础提示: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProAlert type="info" message="信息提示" showIcon />
<ProAlert type="success" message="成功提示" showIcon />
<ProAlert type="warning" message="警告提示" showIcon />
<ProAlert type="error" message="错误提示" showIcon />
`,
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <ProAlert type="info" message="信息提示" showIcon />
      <ProAlert type="success" message="成功提示" showIcon />
      <ProAlert type="warning" message="警告提示" showIcon />
      <ProAlert type="error" message="错误提示" showIcon />
    </div>
  ),
};

export const 带描述和关闭: Story = {
  parameters: {
    docs: {
      source: {
        code: `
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
`,
      },
    },
  },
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

export const 自定义图标与关闭: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProAlert
  message="自定义主题图标"
  description="在这个 Alert 左侧放置了一个完全自定义的图标组合来代替默认的 Info 图标。"
  showIcon
  icon={
    <span style={{ display: 'inline-flex', fontSize: '24px', marginRight: '8px' }}>🤖</span>
  }
/>
<ProAlert
  type="warning"
  message="自定义关闭按钮"
  description="不再使用普通的叉号，而是传入了一个纯中文文案来充当关闭按钮。"
  closable
  closeIcon={
    <span style={{ color: '#1890ff', fontSize: '14px', cursor: 'pointer' }}>
      [ 我知道了 ]
    </span>
  }
/>
`,
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <ProAlert
        message="自定义主题图标"
        description="在这个 Alert 左侧放置了一个完全自定义的图标组合来代替默认的 Info 图标。"
        showIcon
        icon={
          <span style={{ display: 'inline-flex', fontSize: '24px', marginRight: '8px' }}>🤖</span>
        }
      />
      <ProAlert
        type="warning"
        message="自定义关闭按钮"
        description="不再使用普通的叉号，而是传入了一个纯中文文案来充当关闭按钮。"
        closable
        closeIcon={
          <span style={{ color: '#1890ff', fontSize: '14px', cursor: 'pointer' }}>
            [ 我知道了 ]
          </span>
        }
      />
    </div>
  ),
};

export const 自定义操作项Action: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProAlert
  message="系统版本更新"
  description="检测到最新的 V2.5.0 系统固件，包含多项性能优化。"
  type="info"
  showIcon
  action={
    <div style={{ display: 'flex', gap: 8, flexDirection: 'column', marginTop: 4 }}>
      <button
        onClick={() => alert('开始更新！')}
        style={{
          padding: '4px 12px',
          cursor: 'pointer',
          background: '#1890ff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
        }}
      >
        立刻更新 (推荐)
      </button>
      <button
        onClick={() => alert('暂不更新！')}
        style={{
          padding: '4px 12px',
          cursor: 'pointer',
          background: 'transparent',
          color: '#1890ff',
          border: '1px solid #1890ff',
          borderRadius: '4px',
        }}
      >
        稍后提醒
      </button>
    </div>
  }
/>
`,
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <ProAlert
        message="系统版本更新"
        description="检测到最新的 V2.5.0 系统固件，包含多项性能优化。更新过程大概需要 3-5 分钟，期间您可以继续处理部分离线数据。"
        type="info"
        showIcon
        action={
          <div style={{ display: 'flex', gap: 8, flexDirection: 'column', marginTop: 4 }}>
            <button
              onClick={() => alert('开始更新！')}
              style={{
                padding: '4px 12px',
                cursor: 'pointer',
                background: '#1890ff',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
              }}
            >
              立刻更新 (推荐)
            </button>
            <button
              onClick={() => alert('暂不更新！')}
              style={{
                padding: '4px 12px',
                cursor: 'pointer',
                background: 'transparent',
                color: '#1890ff',
                border: '1px solid #1890ff',
                borderRadius: '4px',
              }}
            >
              稍后提醒
            </button>
          </div>
        }
      />
    </div>
  ),
};

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  render: () => (
    <ProConfigProvider sizePreset="adaptive-rem">
      <div style={{ display: 'grid', gap: 12, padding: 24 }}>
        <ProAlert
          type="info"
          message="adaptive-rem 提示"
          description="这条示例主要验收 Alert 的 padding、文案字号和 icon size 是否跟随 preset。"
          showIcon
        />
        <ProAlert
          type="warning"
          message="验收说明"
          description="这一类组件目前走 alias 层 preset 回归，不强行挂到现有 action/field/list/surface 语义角色族。"
          showIcon
        />
      </div>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset=\"adaptive-rem\"` 下 ProAlert 的 padding、font-size 与 icon size 都能通过组件库预设统一缩放。',
      },
      source: {
        code: `
<ProConfigProvider sizePreset="adaptive-rem">
  <ProAlert
    type="info"
    message="adaptive-rem 提示"
    description="内容..."
    showIcon
  />
</ProConfigProvider>`,
      },
    },
  },
};
