import React, { useEffect, useMemo, useState } from 'react';
import { Dropdown, Tabs } from 'antd';
import type { MenuProps, TabsProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useLocale } from '../locale/useLocale';
import { useStyles } from './style';

export type HeaderTagsCommand = 'closeOtherstabs' | 'closeLefttabs' | 'closeRighttabs' | 'closeAlltabs';

export interface HeaderTagRoute {
  /** 路由路径（唯一标识） */
  path: string;
  /** 页签标题 */
  title: string;
  /** 页签图标标识（对应 iconMap 中的 key） */
  icon?: string;
  /** 是否固定在左侧不可关闭 */
  affix?: boolean;
}

export interface HeaderTagsProps {
  /** 路由页签数据（受控模式） */
  routes?: HeaderTagRoute[];
  /** 当前激活的页签路径（受控模式） */
  activePath?: string;
  /** 图标组件映射字典，通过路由的 icon 字段匹配 */
  iconMap?: Record<string, React.ReactNode | React.ComponentType>;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 页签被点击时的回调 */
  onTabClick?: (path: string) => void;
  /** 页签数据发生变化时的回调（如关闭、新增页签） */
  onRoutesChange?: (routes: HeaderTagRoute[]) => void;
  /** 执行下拉菜单右键指令（如关闭其他、关闭右侧）时的回调 */
  onCommand?: (command: HeaderTagsCommand, routes: HeaderTagRoute[]) => void;
  /** 附加的 CSS 类名 */
  className?: string;
}

function getIconNode(
  icon: HeaderTagRoute['icon'],
  iconMap: HeaderTagsProps['iconMap'],
): React.ReactNode {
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

export const HeaderTags = React.forwardRef<HTMLDivElement, HeaderTagsProps>(
  (
    {
      routes = [],
      activePath,
      iconMap,
      dataTestid,
      onTabClick,
      onRoutesChange,
      onCommand,
      className,
    },
    ref,
  ) => {
    const { styles, cx } = useStyles();
    const locale = useLocale('HeaderTags');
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

    const setNextPath = (nextRoutes: HeaderTagRoute[]) => {
      const nextPath = nextRoutes[0]?.path ?? '';
      setCurrentPath(nextPath);
      if (nextPath) {
        onTabClick?.(nextPath);
      }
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
        setNextPath(nextRoutes);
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
        setNextPath(nextRoutes);
      }
    };

    const items = useMemo<TabsProps['items']>(
      () =>
        tabsData.map((item, index) => ({
          key: item.path,
          label: (
            <span
              className={styles.tabLabel}
              data-testid={createTestId(scope, `tab-label-${index}`)}
            >
              {getIconNode(item.icon, iconMap)}
              <span className={cx(item.icon && styles.tabLabelWithIcon)}>{item.title}</span>
            </span>
          ),
          closable: !item.affix,
        })),
      [cx, iconMap, scope, styles, tabsData],
    );

    const menuItems = useMemo<MenuProps['items']>(
      () => [
        {
          key: 'closeOtherstabs',
          label: <span data-testid={createTestId(scope, 'close-others')}>{locale.closeOthers}</span>,
        },
        {
          key: 'closeLefttabs',
          label: <span data-testid={createTestId(scope, 'close-left')}>{locale.closeLeft}</span>,
        },
        {
          key: 'closeRighttabs',
          label: <span data-testid={createTestId(scope, 'close-right')}>{locale.closeRight}</span>,
        },
        {
          key: 'closeAlltabs',
          label: <span data-testid={createTestId(scope, 'close-all')}>{locale.closeAll}</span>,
        },
      ],
      [scope],
    );

    return (
      <div
        ref={ref}
        className={cx(styles.root, className)}
        data-testid={createTestId(scope, 'container')}
      >
        <Tabs
          className={styles.tabs}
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
        <Dropdown
          trigger={['click']}
          menu={{
            items: menuItems,
            onClick: ({ key }) => closeByCommand(key as HeaderTagsCommand),
          }}
        >
          <ProButton type="text" size="small" dataTestid={createTestId(scope, 'more-trigger')}>
            {locale.moreActions}
          </ProButton>
        </Dropdown>
      </div>
    );
  },
);

HeaderTags.displayName = 'HeaderTags';
