import React, { useEffect, useMemo, useState } from 'react';
import { Dropdown, Menu, Tabs } from 'antd';
import type { TabsProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export type HeaderTagsCommand = 'closeOtherstabs' | 'closeLefttabs' | 'closeRighttabs' | 'closeAlltabs';

export interface HeaderTagRoute {
  path: string;
  title: string;
  icon?: string;
  affix?: boolean;
}

export interface HeaderTagsProps {
  routes?: HeaderTagRoute[];
  activePath?: string;
  iconMap?: Record<string, React.ReactNode | React.ComponentType>;
  dataTestid?: string;
  onTabClick?: (path: string) => void;
  onRoutesChange?: (routes: HeaderTagRoute[]) => void;
  onCommand?: (command: HeaderTagsCommand, routes: HeaderTagRoute[]) => void;
}

function getIconNode(icon: HeaderTagRoute['icon'], iconMap: HeaderTagsProps['iconMap']): React.ReactNode {
  if (!icon || !iconMap?.[icon]) {
    return null;
  }

  const mappedIcon = iconMap[icon];
  if (React.isValidElement(mappedIcon)) {
    return mappedIcon;
  }

  if (typeof mappedIcon === 'function') {
    const IconComponent = mappedIcon as React.ComponentType;
    return <IconComponent />;
  }

  return null;
}

export const HeaderTags: React.FC<HeaderTagsProps> = ({
  routes = [],
  activePath,
  iconMap,
  dataTestid,
  onTabClick,
  onRoutesChange,
  onCommand,
}) => {
  const scope = dataTestid ?? 'header-tags';
  const [tabsData, setTabsData] = useState<HeaderTagRoute[]>(routes);
  const [currentPath, setCurrentPath] = useState<string>(activePath ?? routes[0]?.path ?? '');

  useEffect(() => {
    setTabsData(routes);
  }, [routes]);

  useEffect(() => {
    if (activePath) {
      setCurrentPath(activePath);
    } else if (!tabsData.find((item) => item.path === currentPath)) {
      setCurrentPath(tabsData[0]?.path ?? '');
    }
  }, [activePath, currentPath, tabsData]);

  const notifyRoutes = (nextRoutes: HeaderTagRoute[]) => {
    setTabsData(nextRoutes);
    onRoutesChange?.(nextRoutes);
  };

  const closeByCommand = (command: HeaderTagsCommand) => {
    const currentIndex = tabsData.findIndex((item) => item.path === currentPath);
    let nextRoutes = tabsData;

    if (command === 'closeOtherstabs') {
      nextRoutes = tabsData.filter((item) => item.affix || item.path === currentPath);
    }
    if (command === 'closeLefttabs') {
      nextRoutes = tabsData.filter((item, index) => item.affix || index >= currentIndex);
    }
    if (command === 'closeRighttabs') {
      nextRoutes = tabsData.filter((item, index) => item.affix || index <= currentIndex);
    }
    if (command === 'closeAlltabs') {
      nextRoutes = tabsData.filter((item) => item.affix);
    }

    notifyRoutes(nextRoutes);
    onCommand?.(command, nextRoutes);

    if (!nextRoutes.find((item) => item.path === currentPath)) {
      setCurrentPath(nextRoutes[0]?.path ?? '');
    }
  };

  const handleRemove: TabsProps['onEdit'] = (targetKey, action) => {
    if (action !== 'remove') {
      return;
    }
    const targetPath = String(targetKey);
    const nextRoutes = tabsData.filter((item) => item.path !== targetPath || item.affix);
    notifyRoutes(nextRoutes);
    if (targetPath === currentPath) {
      setCurrentPath(nextRoutes[0]?.path ?? '');
    }
  };

  const items = useMemo<TabsProps['items']>(
    () =>
      tabsData.map((item, index) => ({
        key: item.path,
        label: (
          <span data-testid={createTestId(scope, `tab-label-${index}`)}>
            {getIconNode(item.icon, iconMap)}
            <span style={{ marginLeft: item.icon ? 6 : 0 }}>{item.title}</span>
          </span>
        ),
        closable: !item.affix,
      })),
    [iconMap, scope, tabsData],
  );

  const menu = (
    <Menu>
      <Menu.Item
        key="closeOtherstabs"
        data-testid={createTestId(scope, 'close-others')}
        onClick={() => closeByCommand('closeOtherstabs')}
      >
        关闭其他
      </Menu.Item>
      <Menu.Item
        key="closeLefttabs"
        data-testid={createTestId(scope, 'close-left')}
        onClick={() => closeByCommand('closeLefttabs')}
      >
        关闭左侧
      </Menu.Item>
      <Menu.Item
        key="closeRighttabs"
        data-testid={createTestId(scope, 'close-right')}
        onClick={() => closeByCommand('closeRighttabs')}
      >
        关闭右侧
      </Menu.Item>
      <Menu.Item
        key="closeAlltabs"
        data-testid={createTestId(scope, 'close-all')}
        onClick={() => closeByCommand('closeAlltabs')}
      >
        关闭全部
      </Menu.Item>
    </Menu>
  );

  return (
    <div data-testid={createTestId(scope, 'container')}>
      <Tabs
        hideAdd
        type="editable-card"
        activeKey={currentPath}
        onChange={(key) => {
          setCurrentPath(key);
          onTabClick?.(key);
        }}
        onEdit={handleRemove}
        items={items}
        data-testid={createTestId(scope, 'tabs')}
      />
      <Dropdown overlay={menu} trigger={['click']}>
        <button type="button" data-testid={createTestId(scope, 'more-trigger')}>
          更多操作
        </button>
      </Dropdown>
    </div>
  );
};

