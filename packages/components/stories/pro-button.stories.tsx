import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { EditOutlined, ExportOutlined } from '@ant-design/icons';
import { Space } from 'antd';

import { ProButton } from '../src/pro-button';
import { ProConfigProvider } from '../src/pro-config-provider';

const meta: Meta<typeof ProButton> = {
  title: '通用/ProButton-按钮',
  component: ProButton,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['primary', 'default', 'dashed', 'link', 'text'],
      description: '设置按钮类型',
    },
    danger: {
      control: 'boolean',
      description: '设置危险按钮',
    },
    loading: {
      control: 'boolean',
      description: '设置按钮载入状态',
    },
    shape: {
      control: 'select',
      options: ['default', 'circle', 'round'],
      description: '设置按钮形状',
    },
    size: {
      control: 'select',
      options: ['large', 'middle', 'small'],
      description: '设置按钮大小',
    },
  },
} satisfies Meta<typeof ProButton>;

export default meta;
type Story = StoryObj<typeof ProButton>;

export const 基础按钮: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space wrap>
  <ProButton type="primary">主要按钮</ProButton>
  <ProButton>次要按钮</ProButton>
  <ProButton dashed>虚线按钮</ProButton>
  <ProButton type="text">文字按钮</ProButton>
</Space>`,
      },
    },
  },
  render: () => (
    <Space wrap>
      <ProButton type="primary">主要按钮</ProButton>
      <ProButton>次要按钮</ProButton>
      <ProButton dashed>虚线按钮</ProButton>
      <ProButton type="text">文字按钮</ProButton>
    </Space>
  ),
};

export const 危险按钮: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space wrap>
  <ProButton danger type="primary">主要按钮</ProButton>
  <ProButton danger>次要按钮</ProButton>
  <ProButton danger dashed>虚线按钮</ProButton>
  <ProButton danger type="text">文字按钮</ProButton>
</Space>`,
      },
    },
  },
  render: () => (
    <Space wrap>
      <ProButton danger type="primary">
        主要按钮
      </ProButton>
      <ProButton danger>次要按钮</ProButton>
      <ProButton danger dashed>
        虚线按钮
      </ProButton>
      <ProButton danger type="text">
        文字按钮
      </ProButton>
    </Space>
  ),
};

export const 圆角按钮: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space wrap>
  <ProButton type="primary" shape="round">主要按钮</ProButton>
  <ProButton shape="round">次要按钮</ProButton>
  <ProButton dashed shape="round">虚线按钮</ProButton>
  <ProButton type="text" shape="round">文字按钮</ProButton>
</Space>`,
      },
    },
  },
  render: () => (
    <Space wrap>
      <ProButton type="primary" shape="round">
        主要按钮
      </ProButton>
      <ProButton shape="round">次要按钮</ProButton>
      <ProButton dashed shape="round">
        虚线按钮
      </ProButton>
      <ProButton type="text" shape="round">
        文字按钮
      </ProButton>
    </Space>
  ),
};

export const 其他按钮: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space wrap>
  <ProButton type="primary" icon={<EditOutlined />}>编辑</ProButton>
  <ProButton icon={<EditOutlined />}>修改</ProButton>
  <ProButton dashed icon={<EditOutlined />}>草稿编辑</ProButton>
  <ProButton type="text" icon={<EditOutlined />}>查看详情</ProButton>
</Space>`,
      },
    },
  },
  render: () => (
    <Space wrap>
      <ProButton type="primary" icon={<EditOutlined />}>
        编辑
      </ProButton>
      <ProButton icon={<EditOutlined />}>修改</ProButton>
      <ProButton dashed icon={<EditOutlined />}>
        草稿编辑
      </ProButton>
      <ProButton type="text" icon={<EditOutlined />}>
        查看详情
      </ProButton>
    </Space>
  ),
};

export const 提交中: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProButton type="primary" loading>提交中</ProButton>`,
      },
    },
  },
  render: () => (
    <ProButton type="primary" loading>
      提交中
    </ProButton>
  ),
};

export const 取消或返回: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProButton>取消</ProButton>`,
      },
    },
  },
  render: () => <ProButton>取消</ProButton>,
};

export const 危险操作确认: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<ProButton danger type="primary">删除记录</ProButton>`,
      },
    },
  },
  render: () => (
    <ProButton danger type="primary">
      删除记录
    </ProButton>
  ),
};

export const 带图标快捷动作: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<Space>
  <ProButton type="primary" icon={<EditOutlined />}>编辑详情</ProButton>
  <ProButton icon={<ExportOutlined />}>导出数据</ProButton>
</Space>`,
      },
    },
  },
  render: () => (
    <Space>
      <ProButton type="primary" icon={<EditOutlined />}>
        编辑详情
      </ProButton>
      <ProButton icon={<ExportOutlined />}>导出数据</ProButton>
    </Space>
  ),
};

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  render: () => (
    <ProConfigProvider
      sizePreset="adaptive-rem"
      cssVariables={{
        '--cvicse-action-height-md': '3.6rem',
        '--cvicse-action-padding-inline-md': '1.8rem',
      }}
    >
      <Space wrap size={16}>
        <ProButton type="primary" icon={<EditOutlined />}>
          主操作
        </ProButton>
        <ProButton icon={<ExportOutlined />}>次操作</ProButton>
        <ProButton dashed>虚线动作</ProButton>
      </Space>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProButton 通过 `action-*` 语义角色层统一驱动高度、字号和左右内边距；这里额外覆盖了 `--cvicse-action-height-md` 与 `--cvicse-action-padding-inline-md`，方便观察联动。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-action-height-md': '3.6rem',
    '--cvicse-action-padding-inline-md': '1.8rem',
  }}
>
  <ProButton type="primary">主操作</ProButton>
  <ProButton>次操作</ProButton>
</ProConfigProvider>`,
      },
    },
  },
};
