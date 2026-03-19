import React from 'react';
import { DashboardOutlined, DeploymentUnitOutlined, ExperimentOutlined, FormOutlined, PictureOutlined, SettingOutlined } from '@ant-design/icons';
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
    key: '/components',
    icon: <DashboardOutlined />,
    label: '混合演练工位',
  },
  {
    key: '/icons',
    icon: <PictureOutlined />,
    label: '图标验证',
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
    type: 'divider',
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
];

export const EnterpriseSidebar: React.FC<EnterpriseSidebarProps> = ({
  selectedKey,
  onSelect,
  collapsed,
  onCollapsedChange,
}) => (
  <SideBar
    title="CVICSE Console"
    icon={<DeploymentUnitOutlined />}
    items={sidebarItems}
    selectedKey={selectedKey}
    onSelect={onSelect}
    collapsed={collapsed}
    onCollapsedChange={onCollapsedChange}
    width={236}
    menuBackgroundColor="#f5f7fb"
    dataTestid="enterprise-sidebar"
  />
);
