import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space } from 'antd';

import { SvgIcon } from '../src/svg-icon';

const meta: Meta<typeof SvgIcon> = {
  title: '通用/SvgIcon-图标样式类',
  component: SvgIcon,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: '图标名称',
    },
    prefix: {
      control: 'text',
      description: '图标前缀',
    },
    iconStyle: {
      control: 'object',
      description: '图标样式',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SvgIcon>;

export const 基础示例: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 20 }} />
`,
      },
    },
  },
  render: () => <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 20 }} />,
};

export const 不同尺寸: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space size={20}>
  <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 16 }} />
  <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 24 }} />
  <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 32 }} />
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 16 }} />
      <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 24 }} />
      <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 32 }} />
    </Space>
  ),
};

export const 不同颜色: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space size={20}>
  <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 24, color: '#1890ff' }} />
  <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 24, color: '#52c41a' }} />
  <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 24, color: '#f5222d' }} />
</Space>
`,
      },
    },
  },
  render: () => (
    <Space size={20}>
      <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 24, color: '#1890ff' }} />
      <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 24, color: '#52c41a' }} />
      <SvgIcon name="home" prefix="c-iconfont" iconStyle={{ fontSize: 24, color: '#f5222d' }} />
    </Space>
  ),
};
