import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Divider, Input, Radio, Space } from 'antd';

import { ProAlert } from '../src/pro-alert';
import { ProButton } from '../src/pro-button';
import { ProCard } from '../src/pro-card';
import { ProConfigProvider } from '../src/pro-config-provider';
import { ProEmpty } from '../src/pro-empty';
import { ProForm, type ProFormField } from '../src/pro-form';
import { ProSelect } from '../src/pro-select';
import { SearchForm } from '../src/search-form';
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
      name: 'sizePreset',
      type: "'adaptive-rem'",
      optional: true,
      description: '当前尺寸预设标识，用于一次性注入组件库尺寸 CSS 变量',
    },
    {
      name: 'sizePresets',
      type: 'Record<string, ProSizePreset>',
      optional: true,
      description: '尺寸预置表，业务可覆盖或追加自定义尺寸变量集合',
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
    '推荐放在应用根节点统一承接主题、国际化、CSS 变量和业务组件注册表。',
    '局部包裹更适合子应用隔离或 Storybook 演示场景，而不是在页面内分散挂载。',
  ],
  example: [
    '<ProConfigProvider locale="zh-CN" themeKey="brand" sizePreset="adaptive-rem">',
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

const bootstrapFields: ProFormField[] = [
  {
    name: 'taskName',
    label: '任务名称',
    type: 'input',
    placeholder: '请输入任务名称',
  },
  {
    name: 'owner',
    label: '负责人',
    type: 'owner-picker',
    componentProps: {
      placeholder: '来自 componentRegistry 的扩展字段',
    },
  },
];

const OwnerPickerInput: React.FC<React.ComponentProps<typeof Input>> = (props) => {
  return <Input {...props} />;
};

const sizePresetFields = [
  { type: 'text', name: 'keyword', label: '任务名称', placeholder: '请输入' },
  {
    type: 'select',
    name: 'status',
    label: '状态',
    placeholder: '请选择',
    options: [
      { value: 'running', label: '运行中' },
      { value: 'done', label: '已完成' },
    ],
  },
  { type: 'date', name: 'createdAt', label: '创建时间' },
];

const rootBootstrapCode = `
import '@cvicse/react-style-base/index.css';

import { ProConfigProvider } from '@cvicse/react-components';

const componentRegistry = {
  'owner-picker': OwnerPickerInput,
};

export function AppRoot() {
  return (
    <ProConfigProvider
      locale="zh-CN"
      themeKey="brand"
      sizePreset="adaptive-rem"
      cssVariables={{ '--cvicse-theme-navigation-bg': '#10243f' }}
      componentRegistry={componentRegistry}
    >
      <AppRouter />
    </ProConfigProvider>
  );
}
`.trim();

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
  parameters: {
    docs: {
      description: {
        component:
          '推荐在应用入口先引入 `@cvicse/react-style-base/index.css`，再使用 `ProConfigProvider` 统一挂载 `locale`、`themeKey`、`cssVariables` 和 `componentRegistry`。这样组件库与 antd 的主题、文案和扩展字段能力都能在根节点统一收口。',
      },
    },
  },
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
    sizePreset: {
      control: 'select',
      options: ['adaptive-rem'],
      description: '尺寸预设，用于注入组件库尺寸 CSS 变量',
    },
    sizePresets: {
      control: false,
      description: '自定义尺寸预设表',
    },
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

export const 标准接入骨架: Story = {
  name: '标准接入骨架',
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <ProAlert
        type="info"
        showIcon
        message="推荐把业务根入口的接入职责收口到 ProConfigProvider"
        description="1. 入口先引入 @cvicse/react-style-base/index.css；2. 用 ProConfigProvider 包住 Router / App；3. 在 Provider 上统一挂 locale、themeKey、cssVariables、componentRegistry。"
      />

      <CardWrapper title="推荐根入口职责">
        <div style={{ display: 'grid', gap: 12 }}>
          <div>
            <strong>样式入口：</strong>
            <code style={{ marginLeft: 8 }}>@cvicse/react-style-base/index.css</code>
          </div>
          <div>
            <strong>全局主题：</strong>在 <code>themeKey</code> 和 <code>cssVariables</code>{' '}
            上统一管理，不在页面内分散覆写。
          </div>
          <div>
            <strong>国际化：</strong>用 <code>locale</code> 同步组件库与 antd
            文案，不再让页面各自维护。
          </div>
          <div>
            <strong>业务扩展：</strong>
            通过 <code>componentRegistry</code> 给 ProForm / SearchForm 注入自定义字段类型。
          </div>
        </div>
      </CardWrapper>

      <ProConfigProvider
        locale="zh-CN"
        themeKey="brand"
        sizePreset="adaptive-rem"
        cssVariables={{ '--cvicse-theme-navigation-bg': '#10243f' }}
        componentRegistry={{ 'owner-picker': OwnerPickerInput }}
      >
        <CardWrapper title="Provider 内部预览">
          <div style={{ display: 'grid', gap: 12 }}>
            <ProAlert
              type="success"
              showIcon
              message="当前预览已经通过根 Provider 接管主题、文案和扩展字段注册"
            />
            <ProForm
              layout="vertical"
              fields={bootstrapFields}
              showFootButton={false}
              initialValues={{ taskName: 'API 网关升级试点', owner: '平台负责人' }}
            />
          </div>
        </CardWrapper>
      </ProConfigProvider>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '这条故事主推试点项目的根接入方式：样式入口、Provider 包裹、主题与国际化收口、以及 componentRegistry 的统一注册。',
      },
      source: {
        code: rootBootstrapCode,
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

export const 尺寸预设: Story = {
  name: '尺寸预设 adaptive-rem',
  render: () => {
    const [enabled, setEnabled] = useState(true);

    return (
      <div style={{ display: 'grid', gap: 24 }}>
        <Radio.Group
          value={enabled ? 'adaptive-rem' : 'default'}
          onChange={(e) => setEnabled(e.target.value === 'adaptive-rem')}
        >
          <Radio.Button value="default">默认 px token</Radio.Button>
          <Radio.Button value="adaptive-rem">adaptive-rem</Radio.Button>
        </Radio.Group>

        <ProConfigProvider sizePreset={enabled ? 'adaptive-rem' : undefined}>
          <CardWrapper title="原子组件尺寸预设预览">
            <div style={{ display: 'grid', gap: 16 }}>
              <Space wrap>
                <ProButton size="small">Small</ProButton>
                <ProButton type="primary">Default</ProButton>
                <ProButton size="large">Large</ProButton>
                <ProSelect
                  style={{ width: 180 }}
                  placeholder="请选择"
                  options={[
                    { value: 'running', label: '运行中' },
                    { value: 'done', label: '已完成' },
                  ]}
                />
              </Space>
              <ProAlert
                type="info"
                showIcon
                message="Alert padding、字号、图标尺寸来自 size token"
              />
              <div
                style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 180px', gap: 16 }}
              >
                <ProCard header="ProCard">默认 body padding 由 CSS 变量控制。</ProCard>
                <ProEmpty description="暂无数据" />
              </div>
            </div>
          </CardWrapper>
          <CardWrapper title="SearchForm 尺寸预设预览">
            <SearchForm fields={sizePresetFields} collapsible />
          </CardWrapper>
        </ProConfigProvider>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          '`sizePreset="adaptive-rem"` 会通过 Provider 注入与 CSS preset 同源的尺寸变量。它不新增 DOM wrapper，也不修改 `document.documentElement`，用户仍可通过 `cssVariables` 覆盖局部变量。',
      },
      source: {
        code: `
<ProConfigProvider sizePreset="adaptive-rem">
  <App />
</ProConfigProvider>

// 用户变量优先级更高
<ProConfigProvider
  sizePreset="adaptive-rem"
  cssVariables={{ '--cvicse-sidebar-width': '24rem' }}
>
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
