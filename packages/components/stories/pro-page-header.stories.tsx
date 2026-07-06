import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProButton } from '../src/pro-button';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProPageHeader } from '../src/pro-page-header';

const meta = {
  title: '导航/ProPageHeader-页头',
  component: ProPageHeader,
  tags: ['autodocs'],
  args: {
    title: '资产中心',
    subTitle: '统一查看资产清单、归属人和状态分布',
  },
} satisfies Meta<typeof ProPageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础用法: Story = {
  args: {
    extra: <ProButton type="primary">新建资产</ProButton>,
  },
  parameters: {
    docs: {
      source: {
        code: `
<ProPageHeader
  title="资产中心"
  subTitle="统一查看资产清单、归属人和状态分布"
  extra={<ProButton type="primary">新建资产</ProButton>}
/>`,
      },
    },
  },
};

export const 尺寸预设AdaptiveRem: Story = {
  name: '尺寸预设 adaptive-rem',
  render: () => (
    <ProConfigProvider
      sizePreset="adaptive-rem"
      cssVariables={{
        '--cvicse-pro-page-header-gap': '1.2rem',
      }}
    >
      <ProPageHeader
        title="资产中心"
        subTitle="统一查看资产清单、归属人和状态分布"
        onBack={() => undefined}
        extra={<ProButton type="primary">新建资产</ProButton>}
      />
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '验证 `sizePreset="adaptive-rem"` 下 ProPageHeader 的最小高度、返回按钮与标题区间距、副标题字号都会跟随组件 alias 缩放；这里额外覆盖了左右间距，便于观察 alias 单点覆盖。',
      },
      source: {
        code: `
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{
    '--cvicse-pro-page-header-gap': '1.2rem',
  }}
>
  <ProPageHeader
    title="资产中心"
    subTitle="统一查看资产清单、归属人和状态分布"
    onBack={() => undefined}
    extra={<ProButton type="primary">新建资产</ProButton>}
  />
</ProConfigProvider>`,
      },
    },
  },
};
