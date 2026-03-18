import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProAlert } from '../src/pro-alert';
import { ProButton } from '../src/pro-button';
import { ProConfigProvider } from '../src/pro-config-provider';

const meta = {
  title: '通用/ProConfigProvider-全局配置',
  component: ProConfigProvider,
  tags: ['autodocs'],
} satisfies Meta<typeof ProConfigProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础用法: Story = {
  render: () => (
    <ProConfigProvider>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 520 }}>
        <ProAlert showIcon type="success" message="Provider 已注入，子组件可直接消费 antd 配置。" />
        <div style={{ display: 'flex', gap: 8 }}>
          <ProButton type="primary">主要按钮</ProButton>
          <ProButton dashed>次要按钮</ProButton>
        </div>
      </div>
    </ProConfigProvider>
  ),
};

export const 自定义主题Token: Story = {
  render: () => (
    <ProConfigProvider theme={{ token: { colorPrimary: '#0f766e', borderRadius: 10 } }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <ProButton type="primary">主题主色按钮</ProButton>
        <ProButton>默认按钮</ProButton>
      </div>
    </ProConfigProvider>
  ),
};
