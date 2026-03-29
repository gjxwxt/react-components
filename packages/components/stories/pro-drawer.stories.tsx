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
} satisfies Meta<typeof ProDrawer>;

export default meta;
type Story = StoryObj<typeof meta>;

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
        <ProButton onClick={() => setOpen((prev) => !prev)}>
          切换抽屉状态
        </ProButton>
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
