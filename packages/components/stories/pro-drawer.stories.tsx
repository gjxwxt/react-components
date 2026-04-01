import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProButton } from '../src/pro-button';
import { ProDrawer } from '../src/pro-drawer';

const meta = {
  title: '反馈/ProDrawer-抽屉',
  component: ProDrawer,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: '抽屉标题',
    },
    placement: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: '抽屉弹出的位置',
    },
    mask: {
      control: 'boolean',
      description: '是否展示遮罩',
    },
    maskClosable: {
      control: 'boolean',
      description: '点击蒙层是否允许关闭',
    },
    keyboard: {
      control: 'boolean',
      description: '是否支持键盘 esc 关闭',
    },
    destroyOnClose: {
      control: 'boolean',
      description: '关闭时销毁里面的子元素',
    },
    size: {
      control: 'radio',
      options: ['default', 'large'],
      description: ' 预设抽屉大小',
    },
  },
} satisfies Meta<typeof ProDrawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  name: '核心参数交互演示',
  args: {
    title: '参数交互演示抽屉',
    placement: 'right',
    mask: true,
    maskClosable: true,
    keyboard: true,
    size: 'default',
    width: 420,
  },
  render: (args) => {
    const [open, setOpen] = React.useState(false);
    return (
      <div
        style={{
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          minHeight: '300px',
        }}
      >
        <div>
          <ProButton type="primary" onClick={() => setOpen(true)}>
            打开抽屉 (测试 Controls 参数)
          </ProButton>
        </div>
        <p style={{ color: '#666' }}>
          请在下方 Controls 选项卡中动态调整 placement、mask 等参数，然后在开启抽屉观察效果。
        </p>
        <ProDrawer {...args} drawerVisible={open} onClose={() => setOpen(false)}>
          <p>这是一个能够完全接收外层配置项的抽屉。</p>
          <p>底层的各项属性均继承自 Ant Design Drawer，表现一致且更可靠。</p>
        </ProDrawer>
      </div>
    );
  },
};

export const Basic: Story = {
  name: '基础用法',
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          打开抽屉
        </ProButton>
        <ProDrawer drawerVisible={open} title="基础抽屉" width={420} onClose={() => setOpen(false)}>
          这里是基础抽屉内容区域。
        </ProDrawer>
      </div>
    );
  },
};

export const Controlled: Story = {
  name: '受控模式',
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <div style={{ padding: 24 }}>
        <ProButton onClick={() => setOpen((prev) => !prev)}>切换抽屉状态</ProButton>
        <ProDrawer drawerVisible={open} title="受控抽屉" width={480} onClose={() => setOpen(false)}>
          这个示例用于演示由外部状态控制抽屉开关。
        </ProDrawer>
      </div>
    );
  },
};

export const EdgeCases: Story = {
  name: '边界场景',
  render: () => {
    const [open, setOpen] = React.useState(false);
    const [innerOpen, setInnerOpen] = React.useState(false);

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          打开外层抽屉
        </ProButton>
        <ProDrawer drawerVisible={open} title="外层抽屉" width={420} onClose={() => setOpen(false)}>
          <p>这个示例用于验证嵌套抽屉下的视觉与滚动稳定性。</p>
          <ProButton onClick={() => setInnerOpen(true)}>打开内层抽屉</ProButton>
          <ProDrawer
            drawerVisible={innerOpen}
            title="内层抽屉"
            width={320}
            onClose={() => setInnerOpen(false)}
          >
            这里是内层抽屉的内容区域。
          </ProDrawer>
        </ProDrawer>
      </div>
    );
  },
};
