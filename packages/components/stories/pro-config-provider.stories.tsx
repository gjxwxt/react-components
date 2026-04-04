import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Space, Radio, Divider } from 'antd';

import { ProAlert } from '../src/pro-alert';
import { ProButton } from '../src/pro-button';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProForm, type ProFormField } from '../src/pro-form';
import { createObjectTypeDetail } from './story-type-detail';

const proConfigProviderPropsDetail = createObjectTypeDetail({
  name: 'ProConfigProviderProps',
  fields: [
    {
      name: 'themeKey',
      type: "'light' | 'dark' | 'brand'",
      optional: true,
      description: '当前主题标识，根据该 key 从 themePresets 自动获取配置',
    },
    {
      name: 'themePresets',
      type: 'Record<string, ProThemePreset>',
      optional: true,
      description: '主题预置表，业务可覆盖或追加自定义主题',
    },
    {
      name: 'locale',
      type: "'zh-CN' | 'en-US' | ProLocale",
      optional: true,
      description: '国际化配置。支持内置语言 Key 或自定义语言包对象。同时作用于组件库和 antd。',
    },
    {
      name: 'theme',
      type: 'ThemeConfig',
      optional: true,
      description: '原生 antd 主题配置，优先级最高（透传给内部 ConfigProvider）',
    },
    {
      name: 'cssVariables',
      type: 'Record<string, string>',
      optional: true,
      description: '全局 CSS 变量注入，用于覆盖设计 Token',
    },
    {
      name: 'componentRegistry',
      type: 'ProComponentRegistry',
      optional: true,
      description: '全局业务组件注册表，用于 ProForm 类型扩展',
    },
  ],
  notes: [
    '这是整个应用的最外层容器，负责全局主题切换、国际化同步以及 CSS 变量注入。',
    '它支持嵌套使用，子级 Provider 的配置会与父级进行深合并。',
  ],
  example: [
    '<ProConfigProvider locale="zh-CN" themeKey="brand">',
    '  <App />',
    '</ProConfigProvider>',
  ],
});

const themePresetsDetail = createObjectTypeDetail({
  name: 'ProThemePreset',
  fields: [
    {
      name: 'theme',
      type: 'ThemeConfig',
      optional: true,
      description: '原生 antd 主题配置项（如 token, components）',
    },
    {
      name: 'cssVariables',
      type: 'Record<string, string>',
      optional: true,
      description: '与该主题强绑定的定制级 CSS 变量',
    },
  ],
  notes: [
    '内置包含了 light、dark、brand 三种预设。',
    '你可以通过传入 themePresets 追加或覆盖默认的预设定义。',
  ],
  example: [
    'const customPresets = {',
    "  'ocean': {",
    "    theme: { token: { colorPrimary: '#005bb5' } },",
    "    cssVariables: { '--cvicse-theme-navigation-bg': '#003366' }",
    '  }',
    '};',
    '<ProConfigProvider themePresets={customPresets} themeKey="ocean" />',
  ],
});

const basicFields: ProFormField[] = [
  {
    key: 'username',
    label: '用户名',
    type: 'input',
    placeholder: '请输入用户名',
  },
];

const recommendedSemanticVariables = [
  { key: '--cvicse-theme-navigation-bg', description: '顶部导航背景色（ProNavigation）' },
  { key: '--cvicse-theme-navigation-text', description: '顶部导航文字色（ProNavigation）' },
  {
    key: '--cvicse-theme-navigation-active-text',
    description: '顶部导航激活态文字色（ProNavigation）',
  },
  { key: '--cvicse-theme-sidebar-bg', description: '侧边栏背景色（SideBar）' },
  {
    key: '--cvicse-theme-sidebar-menu-child-selected-text',
    description: '侧边栏子菜单选中文字（SideBar）',
  },
  { key: '--cvicse-card-shadow', description: '卡片阴影（ProCard）' },
] as const;

const meta = {
  title: '通用/ProConfigProvider-全局配置',
  component: ProConfigProvider,
  tags: ['autodocs'],
  argTypes: {
    locale: {
      control: 'select',
      options: ['zh-CN', 'en-US'],
      description: '国际化语言包。支持内置语言 Key 或自定义语言包对象。',
      table: {
        type: {
          summary: "'zh-CN' | 'en-US' | ProLocale",
          detail: proConfigProviderPropsDetail,
        },
      },
    },
    themeKey: {
      control: 'select',
      options: ['light', 'dark', 'brand'],
      description: '内置主题预设',
    },
    themePresets: {
      control: false,
      description: '预设配置项',
      table: {
        type: {
          summary: 'Record<string, ProThemePreset>',
          detail: themePresetsDetail,
        },
      },
    },
    theme: { control: false },
    cssVariables: { control: false },
  },
} satisfies Meta<typeof ProConfigProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const 基础用法: Story = {
  name: '基础用法',
  render: () => (
    <ProConfigProvider>
      <div style={{ padding: 24, background: '#f5f7fa', borderRadius: 8 }}>
        <ProAlert type="success" message="默认配置已生效（中文 + 浅色主题）" showIcon />
        <Divider />
        <ProForm layout="vertical" fields={basicFields} showFootButton={false} />
        <div style={{ marginTop: 16 }}>
          <Space>
            <ProButton type="primary">提交</ProButton>
            <ProButton>取消</ProButton>
          </Space>
        </div>
      </div>
    </ProConfigProvider>
  ),
  parameters: {
    docs: {
      source: {
        code: `
<ProConfigProvider>
  <App />
</ProConfigProvider>`,
      },
    },
  },
};

export const 国际化多语言切换: Story = {
  name: '国际化多语言切换',
  render: () => {
    const [locale, setLocale] = useState<'zh-CN' | 'en-US'>('zh-CN');
    const localeFields: ProFormField[] =
      locale === 'zh-CN'
        ? [
            {
              key: 'projectName',
              label: '项目名称',
              type: 'input',
              placeholder: '请输入项目名称',
            },
          ]
        : [
            {
              key: 'projectName',
              label: 'Project Name',
              type: 'input',
              placeholder: 'Please enter project name',
            },
          ];

    return (
      <div style={{ display: 'grid', gap: 24 }}>
        <Radio.Group value={locale} onChange={(e) => setLocale(e.target.value)}>
          <Radio.Button value="zh-CN">🇨🇳 中文</Radio.Button>
          <Radio.Button value="en-US">🇺🇸 English</Radio.Button>
        </Radio.Group>

        <ProConfigProvider locale={locale}>
          <CardWrapper title={locale === 'zh-CN' ? '实时预览' : 'Live Preview'}>
            <ProForm layout="vertical" fields={localeFields} />
            <Divider />
            <ProAlert
              type="info"
              message={locale === 'zh-CN' ? '这是一条信息提示' : 'This is an information message'}
            />
          </CardWrapper>
        </ProConfigProvider>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [locale, setLocale] = useState('zh-CN');

<ProConfigProvider locale={locale}>
  <App />
</ProConfigProvider>`,
      },
    },
  },
};

export const 自定义主题Token: Story = {
  name: '主题预设切换',
  render: () => {
    const [theme, setTheme] = useState<'light' | 'dark' | 'brand'>('light');
    return (
      <div style={{ display: 'grid', gap: 24 }}>
        <Radio.Group value={theme} onChange={(e) => setTheme(e.target.value)}>
          <Radio.Button value="light">浅色 (Light)</Radio.Button>
          <Radio.Button value="dark">深色 (Dark)</Radio.Button>
          <Radio.Button value="brand">品牌 (Brand)</Radio.Button>
        </Radio.Group>

        <ProConfigProvider themeKey={theme}>
          <div
            style={{
              padding: 24,
              background: 'var(--cvicse-fill-color-blank, #fff)',
              border: '1px solid var(--cvicse-border-color, #dcdfe6)',
              borderRadius: 8,
              minHeight: 200,
            }}
          >
            <h4 style={{ color: 'var(--cvicse-text-color-primary)' }}>当前主题：{theme}</h4>
            <p style={{ color: 'var(--cvicse-text-color-regular)' }}>
              ProConfigProvider 会自动将主题预设的颜色值注入为全局 CSS 变量。
            </p>
            <Space>
              <ProButton type="primary">Primary</ProButton>
              <ProButton>Default</ProButton>
            </Space>
            <Divider />
            <div style={{ display: 'grid', gap: 8 }}>
              <div style={{ fontWeight: 600 }}>推荐优先覆盖的语义变量（业务接入）</div>
              {recommendedSemanticVariables.map((item) => (
                <div key={item.key} style={{ display: 'grid', gap: 2 }}>
                  <code>{item.key}</code>
                  <span style={{ color: '#5f6b7a', fontSize: 12 }}>{item.description}</span>
                </div>
              ))}
            </div>
          </div>
        </ProConfigProvider>
      </div>
    );
  },
  parameters: {
    docs: {
      source: {
        code: `
const [theme, setTheme] = useState('light');

<ProConfigProvider themeKey={theme}>
  {/* 业务建议优先覆写语义层变量 */}
  {/* cssVariables={{ '--cvicse-theme-navigation-bg': '#0f1f35' }} */}
  <App />
</ProConfigProvider>`,
      },
    },
  },
};

const CardWrapper = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ padding: 24, border: '1px solid #f0f0f0', borderRadius: 8 }}>
    <h4 style={{ marginBottom: 16 }}>{title}</h4>
    {children}
  </div>
);
