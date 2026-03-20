import React from 'react';
import {
  DashboardOutlined,
  DeploymentUnitOutlined,
  ExperimentOutlined,
  FormOutlined,
  PictureOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { SideBar } from '@cvicse/components';
import type { MenuProps } from 'antd';

interface EnterpriseSidebarProps {
  selectedKey: string;
  onSelect: (path: string) => void;
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
}

const sidebarItems: NonNullable<MenuProps['items']> = [
  {
    key: 'group-workbench',
    icon: <DashboardOutlined />,
    label: '组件工作台',
    children: [
      {
        key: '/components',
        icon: <DashboardOutlined />,
        label: '混合演练工位',
      },
      {
        key: '/regression',
        icon: <ExperimentOutlined />,
        label: '回归场景',
      },
      {
        key: '/pro-form-lab',
        icon: <FormOutlined />,
        label: 'ProForm 演示',
      },
      {
        key: '/dynamic-form-lab',
        icon: <FormOutlined />,
        label: 'DynamicForm 演示',
      },
      {
        key: '/pro-table-lab',
        icon: <FormOutlined />,
        label: 'ProTable 演示',
      },
    ],
  },
  {
    key: 'group-assets',
    icon: <PictureOutlined />,
    label: '资产与工具',
    children: [
      {
        key: '/icons',
        icon: <PictureOutlined />,
        label: '图标验证',
      },
      {
        key: '/workflow',
        icon: <DeploymentUnitOutlined />,
        label: '流程引擎（预留）',
        disabled: true,
      },
      {
        key: '/settings',
        icon: <SettingOutlined />,
        label: '系统设置（预留）',
        disabled: true,
      },
    ],
  },
];

const getGroupKeyByPath = (path: string) => {
  if (
    path === '/components' ||
    path === '/regression' ||
    path === '/pro-form-lab' ||
    path === '/dynamic-form-lab' ||
    path === '/pro-table-lab'
  ) {
    return 'group-workbench';
  }
  if (path === '/icons' || path === '/workflow' || path === '/settings') {
    return 'group-assets';
  }
  return 'group-workbench';
};

export const EnterpriseSidebar: React.FC<EnterpriseSidebarProps> = ({
  selectedKey,
  onSelect,
  collapsed,
  onCollapsedChange,
}) => {
  const [openKeys, setOpenKeys] = React.useState<string[]>([getGroupKeyByPath(selectedKey)]);

  React.useEffect(() => {
    setOpenKeys([getGroupKeyByPath(selectedKey)]);
  }, [selectedKey]);

  return (
    <SideBar
      title="CVICSE Console"
      icon={<DeploymentUnitOutlined />}
      items={sidebarItems}
      theme="default"
      selectedKey={selectedKey}
      onSelect={onSelect}
      collapsed={collapsed}
      onCollapsedChange={onCollapsedChange}
      menuProps={{
        openKeys,
        onOpenChange: (keys) => setOpenKeys(keys as string[]),
      }}
      width={236}
      dataTestid="enterprise-sidebar"
    />
  );
};
