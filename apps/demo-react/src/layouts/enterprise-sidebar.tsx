import React from 'react';
import {
  DashboardOutlined,
  DeploymentUnitOutlined,
  ExperimentOutlined,
  FormOutlined,
  PictureOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { SideBar } from '@cvicse/react-components';
import type { MenuProps } from 'antd';
import { useDemoI18n } from '../i18n';

interface EnterpriseSidebarProps {
  selectedKey: string;
  onSelect: (path: string) => void;
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
}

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
  const { t } = useDemoI18n();
  const [openKeys, setOpenKeys] = React.useState<string[]>([getGroupKeyByPath(selectedKey)]);

  const sidebarItems: NonNullable<MenuProps['items']> = React.useMemo(
    () => [
      {
        key: 'group-workbench',
        icon: <DashboardOutlined />,
        label: t.groupWorkbench,
        children: [
          {
            key: '/components',
            icon: <DashboardOutlined />,
            label: t.menuMixedLab,
          },
          {
            key: '/regression',
            icon: <ExperimentOutlined />,
            label: t.menuRegression,
          },
          {
            key: '/pro-form-lab',
            icon: <FormOutlined />,
            label: t.menuProForm,
          },
          {
            key: '/dynamic-form-lab',
            icon: <FormOutlined />,
            label: t.menuDynamicForm,
          },
          {
            key: '/pro-table-lab',
            icon: <FormOutlined />,
            label: t.menuProTable,
          },
        ],
      },
      {
        key: 'group-assets',
        icon: <PictureOutlined />,
        label: t.groupAssets,
        children: [
          {
            key: '/icons',
            icon: <PictureOutlined />,
            label: t.menuIcons,
          },
          {
            key: '/workflow',
            icon: <DeploymentUnitOutlined />,
            label: t.menuWorkflow,
            disabled: true,
          },
          {
            key: '/settings',
            icon: <SettingOutlined />,
            label: t.menuSettings,
            disabled: true,
          },
        ],
      },
    ],
    [t],
  );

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
      openKeys={openKeys}
      onOpenChange={(keys) => setOpenKeys(keys as string[])}
      width={236}
      dataTestid="enterprise-sidebar"
    />
  );
};
