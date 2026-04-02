import React, { useEffect, useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { HomeOutlined, SettingOutlined, ApiOutlined } from '@ant-design/icons';
import { Alert, Space, Tag } from 'antd';

import { HeaderTags } from '../src/header-tags';
import type { HeaderTagRoute, HeaderTagsProps } from '../src/header-tags';

const defaultRoutes: HeaderTagRoute[] = [
  { path: '/home', title: '首页', affix: true, icon: HomeOutlined },
  { path: '/assets', title: '资产中心', icon: ApiOutlined },
  { path: '/detail', title: '详情页', icon: SettingOutlined },
];

function ControlledHeaderTagsDemo(args: HeaderTagsProps): React.ReactElement {
  const initialRoutes = args.routes && args.routes.length ? args.routes : defaultRoutes;
  const [routes, setRoutes] = useState<HeaderTagRoute[]>(initialRoutes);
  const [activePath, setActivePath] = useState<string>(
    args.activePath ?? initialRoutes[0]?.path ?? '',
  );

  useEffect(() => {
    if (args.routes && args.routes.length) {
      setRoutes(args.routes);
      if (!args.activePath) {
        setActivePath(args.routes[0]?.path ?? '');
      }
    }
  }, [args.routes, args.activePath]);

  useEffect(() => {
    if (args.activePath) {
      setActivePath(args.activePath);
    }
  }, [args.activePath]);

  return (
    <HeaderTags
      {...args}
      routes={routes}
      activePath={activePath}
      onTabClick={(path) => {
        setActivePath(path);
        args.onTabClick?.(path);
      }}
      onRoutesChange={(nextRoutes) => {
        setRoutes(nextRoutes);
        if (!nextRoutes.some((item) => item.path === activePath)) {
          setActivePath(nextRoutes[0]?.path ?? '');
        }
        args.onRoutesChange?.(nextRoutes);
      }}
    />
  );
}

const meta: Meta<typeof HeaderTags> = {
  title: '数据展示/HeaderTags-标签导航',
  component: HeaderTags,
  tags: ['autodocs'],
  argTypes: {
    routes: {
      description: '受控模式下的页签路由数据',
      table: {
        type: {
          summary: 'HeaderTagRoute[]',
          detail: `type HeaderTagRoute = {
  path: string;
  title: string;
  icon?: ReactNode | ComponentType;
  affix?: boolean;
};`,
        },
      },
    },
    defaultRoutes: {
      description: '非受控模式下的初始页签路由数据',
      table: {
        type: {
          summary: 'HeaderTagRoute[]',
        },
      },
    },
    activePath: {
      control: 'text',
      description: '受控模式下的当前激活页签路径',
    },
    defaultActivePath: {
      control: 'text',
      description: '非受控模式下的初始激活页签路径',
    },
    tabMaxWidth: {
      control: 'text',
      description: '页签标题最大宽度，默认 220',
    },
    closeIconVisibility: {
      control: 'radio',
      options: ['always', 'hover'],
      description: '关闭按钮展示策略',
    },
    overflowMode: {
      control: 'radio',
      options: ['native', 'buttons'],
      description: '横向溢出处理模式',
    },
    overflowStep: {
      control: 'number',
      description: '两侧按钮每次滚动距离；不传时默认按当前可视区域宽度整页滚动',
    },
    enableContextMenu: {
      control: 'boolean',
      description: '是否开启右键菜单',
    },
    renderMore: {
      control: false,
      description: '自定义渲染更多操作区域',
    },
    onTabClick: {
      action: 'tab-click',
      description: '切换页签回调',
    },
    onRoutesChange: {
      action: 'routes-change',
      description: '页签数组变化回调',
    },
    onCommand: {
      action: 'command',
      description: '操作菜单回调',
    },
  },
};

export default meta;
type Story = StoryObj<typeof HeaderTags>;

export const 受控交互示例: Story = {
  args: {
    routes: defaultRoutes,
    activePath: '/assets',
    tabMaxWidth: 220,
    enableContextMenu: true,
  },
  parameters: {
    docs: {
      source: {
        code: `
const [routes, setRoutes] = useState(defaultRoutes);
const [activePath, setActivePath] = useState('/assets');

<HeaderTags
  routes={routes}
  activePath={activePath}
  onTabClick={setActivePath}
  onRoutesChange={setRoutes}
/>;
`,
      },
    },
  },
  render: (args) => <ControlledHeaderTagsDemo {...args} />,
};

export const 非受控初始化示例: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<HeaderTags
  defaultRoutes={[
    { path: '/home', title: '首页', affix: true },
    { path: '/assets', title: '资产中心' },
    { path: '/detail', title: '详情页' },
  ]}
  defaultActivePath="/assets"
/>;
`,
      },
    },
  },
  render: () => (
    <HeaderTags
      defaultRoutes={[
        { path: '/home', title: '首页', affix: true, icon: <HomeOutlined /> },
        { path: '/assets', title: '资产中心', icon: <ApiOutlined /> },
        { path: '/detail', title: '详情页', icon: <SettingOutlined /> },
      ]}
      defaultActivePath="/assets"
    />
  ),
};

export const 长标签最大宽度: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<HeaderTags
  routes={[
    { path: '/overview', title: '概览', affix: true },
    { path: '/long', title: '这是一个非常非常非常长的业务页签标题，会被最大宽度限制并省略' },
  ]}
  tabMaxWidth={160}
/>;
`,
      },
    },
  },
  render: () => (
    <HeaderTags
      routes={[
        { path: '/overview', title: '概览', affix: true },
        { path: '/long', title: '这是一个非常非常非常长的业务页签标题，会被最大宽度限制并省略' },
      ]}
      activePath="/overview"
      tabMaxWidth={160}
    />
  ),
};

export const 大量标签配合两侧按钮: Story = {
  parameters: {
    docs: {
      source: {
        code: `
const manyRoutes = Array.from({ length: 24 }, (_, i) => ({
  path: \`/page-\${i}\`,
  title: \`业务页面 \${i + 1}\`,
  affix: i === 0,
}));

<HeaderTags
  routes={manyRoutes}
  activePath="/page-8"
  overflowMode="buttons"
/>;
`,
      },
    },
  },
  render: () => {
    const manyRoutes = useMemo<HeaderTagRoute[]>(
      () =>
        Array.from({ length: 24 }, (_, index) => ({
          path: `/page-${index}`,
          title: `业务页面 ${index + 1}`,
          affix: index === 0,
        })),
      [],
    );

    return (
      <Space direction="vertical" style={{ width: '100%' }}>
        <Alert
          type="info"
          showIcon
          message="支持按钮翻页和鼠标滚轮横向滚动；未传 overflowStep 时默认整页滚动。"
        />
        <HeaderTags routes={manyRoutes} activePath="/page-8" overflowMode="buttons" />
      </Space>
    );
  },
};

export const Hover显示关闭按钮: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<HeaderTags
  routes={defaultRoutes}
  activePath="/assets"
  closeIconVisibility="hover"
/>;
`,
      },
    },
  },
  render: () => (
    <HeaderTags routes={defaultRoutes} activePath="/assets" closeIconVisibility="hover" />
  ),
};

export const RouteIcon直传组件: Story = {
  parameters: {
    docs: {
      source: {
        code: `
<HeaderTags
  routes={[
    { path: '/home', title: '首页', affix: true, icon: <HomeOutlined /> },
    { path: '/api', title: '接口管理', icon: <ApiOutlined /> },
    { path: '/setting', title: '设置', icon: <SettingOutlined /> },
  ]}
/>;
`,
      },
    },
  },
  render: () => (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Tag color="blue">routes.icon 可直接传组件或节点</Tag>
      <HeaderTags
        routes={[
          { path: '/home', title: '首页', affix: true, icon: <HomeOutlined /> },
          { path: '/api', title: '接口管理', icon: <ApiOutlined /> },
          { path: '/setting', title: '设置', icon: <SettingOutlined /> },
        ]}
        activePath="/api"
      />
    </Space>
  ),
};
