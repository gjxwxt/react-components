import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Dropdown, Tabs } from 'antd';
import type { MenuProps, TabsProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button';
import { useLocale } from '../locale/useLocale';
import { useStyles } from './style';

export type HeaderTagsCommand =
  | 'closeOtherTabs'
  | 'closeLeftTabs'
  | 'closeRightTabs'
  | 'closeAllTabs';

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
  /** 路由页签数据；不传时组件内部维护 */
  routes?: HeaderTagRoute[];
  /** 当前激活的页签路径；不传时组件内部维护 */
  activePath?: string;
  /** 图标组件映射字典，通过路由的 icon 字段匹配 */
  iconMap?: Record<string, React.ReactNode | React.ComponentType>;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 页签被点击时的回调 */
  onTabClick?: (path: string) => void;
  /** 页签数据发生变化时的回调（如关闭、新增页签） */
  onRoutesChange?: (routes: HeaderTagRoute[]) => void;
  /** 执行下拉菜单指令（如关闭其他、关闭右侧）时的回调 */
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

function resolveAdjacentPath(
  previousRoutes: HeaderTagRoute[],
  nextRoutes: HeaderTagRoute[],
  targetPath: string,
): string {
  if (!nextRoutes.length) {
    return '';
  }

  if (nextRoutes.some((item) => item.path === targetPath)) {
    return targetPath;
  }

  const targetIndex = previousRoutes.findIndex((item) => item.path === targetPath);
  if (targetIndex < 0) {
    return nextRoutes[0]?.path ?? '';
  }

  for (let index = targetIndex - 1; index >= 0; index -= 1) {
    const fallbackPath = previousRoutes[index]?.path;
    if (fallbackPath && nextRoutes.some((item) => item.path === fallbackPath)) {
      return fallbackPath;
    }
  }

  for (let index = targetIndex + 1; index < previousRoutes.length; index += 1) {
    const fallbackPath = previousRoutes[index]?.path;
    if (fallbackPath && nextRoutes.some((item) => item.path === fallbackPath)) {
      return fallbackPath;
    }
  }

  return nextRoutes[0]?.path ?? '';
}

export const HeaderTags = React.forwardRef<HTMLDivElement, HeaderTagsProps>(
  (
    { routes, activePath, iconMap, dataTestid, onTabClick, onRoutesChange, onCommand, className },
    ref,
  ) => {
    const { styles, cx } = useStyles();
    const locale = useLocale('HeaderTags');
    const scope = dataTestid ?? 'header-tags';
    const [innerRoutes, setInnerRoutes] = useState<HeaderTagRoute[]>(routes ?? []);
    const [innerCurrentPath, setInnerCurrentPath] = useState<string>(
      activePath ?? routes?.[0]?.path ?? '',
    );
    const mergedRoutes = routes ?? innerRoutes;
    const isRoutesControlled = routes !== undefined;
    const isActiveControlled = activePath !== undefined;
    const currentPath = isActiveControlled ? activePath : innerCurrentPath;
    const currentPathRef = useRef(currentPath);

    useEffect(() => {
      currentPathRef.current = currentPath;
    }, [currentPath]);

    useEffect(() => {
      if (isActiveControlled) {
        return;
      }

      if (!mergedRoutes.length) {
        if (currentPathRef.current) {
          setInnerCurrentPath('');
        }
        return;
      }

      if (
        !currentPathRef.current ||
        !mergedRoutes.some((item) => item.path === currentPathRef.current)
      ) {
        setInnerCurrentPath(mergedRoutes[0]?.path ?? '');
      }
    }, [isActiveControlled, mergedRoutes]);

    const applyRoutesChange = useCallback(
      (nextRoutes: HeaderTagRoute[]) => {
        if (!isRoutesControlled) {
          setInnerRoutes(nextRoutes);
        }
        onRoutesChange?.(nextRoutes);
      },
      [isRoutesControlled, onRoutesChange],
    );

    const applyActivePath = useCallback(
      (nextPath: string) => {
        if (!isActiveControlled) {
          setInnerCurrentPath(nextPath);
        }
        if (nextPath) {
          onTabClick?.(nextPath);
        }
      },
      [isActiveControlled, onTabClick],
    );

    const closeByCommand = useCallback(
      (command: HeaderTagsCommand) => {
        const currentIndex = mergedRoutes.findIndex((item) => item.path === currentPath);
        let nextRoutes = mergedRoutes;

        if (command === 'closeOtherTabs') {
          nextRoutes = mergedRoutes.filter((item) => item.affix || item.path === currentPath);
        }
        if (command === 'closeLeftTabs') {
          nextRoutes = mergedRoutes.filter((item, index) => item.affix || index >= currentIndex);
        }
        if (command === 'closeRightTabs') {
          nextRoutes = mergedRoutes.filter((item, index) => item.affix || index <= currentIndex);
        }
        if (command === 'closeAllTabs') {
          nextRoutes = mergedRoutes.filter((item) => item.affix);
        }

        const nextPath = resolveAdjacentPath(mergedRoutes, nextRoutes, currentPath);
        onCommand?.(command, nextRoutes);
        applyRoutesChange(nextRoutes);

        if (nextPath !== currentPath) {
          applyActivePath(nextPath);
        }
      },
      [applyActivePath, applyRoutesChange, currentPath, mergedRoutes, onCommand],
    );

    const handleRemove = useCallback(
      (
        targetKey: string | React.MouseEvent<Element> | React.KeyboardEvent<Element>,
        action: 'add' | 'remove',
      ) => {
        if (action !== 'remove') {
          return;
        }

        const targetPath = String(targetKey);
        const nextRoutes = mergedRoutes.filter((item) => item.path !== targetPath || item.affix);
        const nextPath = resolveAdjacentPath(mergedRoutes, nextRoutes, targetPath);

        applyRoutesChange(nextRoutes);
        if (targetPath === currentPath) {
          applyActivePath(nextPath);
        }
      },
      [applyActivePath, applyRoutesChange, currentPath, mergedRoutes],
    ) as TabsProps['onEdit'];

    const handleTabChange = useCallback(
      (nextPath: string) => {
        applyActivePath(nextPath);
      },
      [applyActivePath],
    );

    const items = useMemo<TabsProps['items']>(
      () =>
        mergedRoutes.map((item, index) => ({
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
      [cx, iconMap, mergedRoutes, scope, styles],
    );

    const menuItems = useMemo<MenuProps['items']>(
      () => [
        {
          key: 'closeOtherTabs',
          label: (
            <span data-testid={createTestId(scope, 'close-others')}>{locale.closeOthers}</span>
          ),
        },
        {
          key: 'closeLeftTabs',
          label: <span data-testid={createTestId(scope, 'close-left')}>{locale.closeLeft}</span>,
        },
        {
          key: 'closeRightTabs',
          label: <span data-testid={createTestId(scope, 'close-right')}>{locale.closeRight}</span>,
        },
        {
          key: 'closeAllTabs',
          label: <span data-testid={createTestId(scope, 'close-all')}>{locale.closeAll}</span>,
        },
      ],
      [locale, scope],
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
          onChange={handleTabChange}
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
