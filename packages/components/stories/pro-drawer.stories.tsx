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
    drawerVisible: { control: 'boolean' },
    autoWidth: { control: 'text' },
    placement: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
    },
    title: { description: '抽屉标题' },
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
    size: 'default',
    width: 420,
  },
  render: (args) => {
    const [open, setOpen] = React.useState(false);
    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          打开抽屉 (测试 Controls 参数)
        </ProButton>
        <ProDrawer {...args} drawerVisible={open} onClose={() => setOpen(false)}>
          <p>这是一个能够完全接收外层配置项的抽屉。</p>
          <p>请尝试在下方 Controls 面板修改参数后重新开启。</p>
        </ProDrawer>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [open, setOpen] = useState(false);

return (
  <>
    <ProButton onClick={() => setOpen(true)}>打开抽屉</ProButton>
    <ProDrawer
      drawerVisible={open}
      title="交互演示"
      onClose={() => setOpen(false)}
    >
      内容...
    </ProDrawer>
  </>
);`,
      },
    },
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
  parameters: {
    docs: {
      source: {
        code: `
<ProDrawer
  drawerVisible={open}
  title="基础抽屉"
  width={420}
  onClose={() => setOpen(false)}
>
  内容...
</ProDrawer>`,
      },
    },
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
  parameters: {
    docs: {
      source: {
        code: `
const [open, setOpen] = useState(true);

<>
  <ProButton onClick={() => setOpen((prev) => !prev)}>切换</ProButton>
  <ProDrawer drawerVisible={open} title="受控抽屉" onClose={() => setOpen(false)}>
    内容...
  </ProDrawer>
</>`,
      },
    },
  },
};

export const EdgeCases: Story = {
  name: '嵌套抽屉与自动调宽',
  render: () => {
    const [open, setOpen] = React.useState(false);
    const [innerOpen, setInnerOpen] = React.useState(false);

    return (
      <div style={{ padding: 24 }}>
        <ProButton type="primary" onClick={() => setOpen(true)}>
          打开外层抽屉
        </ProButton>
        <ProDrawer
          drawerVisible={open}
          title="外层抽屉"
          width={500}
          autoWidth="15%" // 内层开启时，外层自动增加 15% 宽度
          onClose={() => setOpen(false)}
        >
          <p>这个界面用于验证嵌套抽屉下的视觉与稳定性。</p>
          <ProButton onClick={() => setInnerOpen(true)}>打开内层抽屉</ProButton>
          <ProDrawer
            drawerVisible={innerOpen}
            title="内层详细信息"
            width={400}
            onClose={() => setInnerOpen(false)}
          >
            这里是内层抽屉的内容区域。
          </ProDrawer>
        </ProDrawer>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProDrawer
  drawerVisible={open1}
  title="外层"
  autoWidth="15%" // 关键属性：当内层子抽屉打开时，外层会自动变宽 15% 避免视觉拥挤
>
  <ProButton onClick={() => setOpen2(true)}>打开二级</ProButton>
  <ProDrawer drawerVisible={open2} title="内层">
    内容...
  </ProDrawer>
</ProDrawer>`,
      },
    },
  },
};
