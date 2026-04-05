import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Dropdown, Tabs } from 'antd';
import type { MenuProps, TabsProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button/index.js';
import { useLocale } from '../locale/useLocale.js';
import { cancelScheduledFrame, getRuntimeDocument, scheduleFrame } from '../shared/runtime.js';
import { useStyles } from './style/index.js';

export type HeaderTagsCommand =
  | 'closeOtherTabs'
  | 'closeLeftTabs'
  | 'closeRightTabs'
  | 'closeAllTabs';

export type HeaderTagIcon = React.ReactNode | React.ComponentType;

export interface HeaderTagRoute {
  /** 路由路径（唯一标识） */
  path: string;
  /** 页签标题 */
  title: string;
  /** 页签图标，支持 React 节点 / 图标组件 */
  icon?: HeaderTagIcon;
  /** 是否固定在左侧不可关闭 */
  affix?: boolean;
}

export interface HeaderTagsProps {
  /** 路由页签数据；不传时组件内部维护 */
  routes?: HeaderTagRoute[];
  /** 非受控模式下的初始路由页签 */
  defaultRoutes?: HeaderTagRoute[];
  /** 当前激活的页签路径；不传时组件内部维护 */
  activePath?: string;
  /** 非受控模式下的初始激活页签 */
  defaultActivePath?: string;
  /** 页签标题最大宽度，默认 220 */
  tabMaxWidth?: number | string;
  /** 关闭按钮展示策略，默认 always */
  closeIconVisibility?: 'always' | 'hover';
  /** 横向溢出处理模式，默认 native */
  overflowMode?: 'native' | 'buttons';
  /** 两侧滚动按钮每次滚动距离，默认 160 */
  overflowStep?: number;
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
  /** 是否开启右键菜单；默认 true */
  enableContextMenu?: boolean;
  /** 自定义渲染更多操作区域 */
  renderMore?: (nodes: {
    /** 默认的菜单项配置 */
    menuItems: MenuProps['items'];
    /** 默认的操作执行函数 */
    closeByCommand: (command: HeaderTagsCommand) => void;
    /** 默认的按钮节点 */
    defaultNode: React.ReactNode;
  }) => React.ReactNode;
}

function toCssSize(value?: number | string): string | undefined {
  if (value === undefined) {
    return undefined;
  }
  return typeof value === 'number' ? `${value}px` : value;
}

function createSafeTabKey(path: string): string {
  return `tab-${Array.from(path)
    .map((char) => char.charCodeAt(0).toString(16).padStart(2, '0'))
    .join('')}`;
}

function getIconNode(icon: HeaderTagRoute['icon']): React.ReactNode {
  if (!icon) {
    return null;
  }

  if (React.isValidElement(icon)) {
    return icon;
  }

  if (typeof icon === 'function') {
    const IconComponent = icon as React.ComponentType;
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
    {
      routes,
      defaultRoutes,
      activePath,
      defaultActivePath,
      tabMaxWidth = 220,
      closeIconVisibility = 'always',
      overflowMode = 'native',
      overflowStep,
      dataTestid,
      onTabClick,
      onRoutesChange,
      onCommand,
      className,
      enableContextMenu = true,
      renderMore,
    },
    ref,
  ) => {
    const { styles, cx } = useStyles();
    const locale = useLocale('HeaderTags');
    const scope = dataTestid ?? 'header-tags';
    const [innerRoutes, setInnerRoutes] = useState<HeaderTagRoute[]>(routes ?? defaultRoutes ?? []);
    const [innerCurrentPath, setInnerCurrentPath] = useState<string>(
      activePath ?? defaultActivePath ?? routes?.[0]?.path ?? defaultRoutes?.[0]?.path ?? '',
    );
    const mergedRoutes = routes ?? innerRoutes;
    const isRoutesControlled = routes !== undefined;
    const isActiveControlled = activePath !== undefined;
    const currentPath = isActiveControlled ? activePath : innerCurrentPath;
    const currentPathRef = useRef(currentPath);
    const tabsHostRef = useRef<HTMLDivElement>(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [contextMenuState, setContextMenuState] = useState<{
      path: string;
      x: number;
      y: number;
    } | null>(null);
    const contextMenuOverlayClassName = `${scope.replace(/[^a-zA-Z0-9_-]/g, '-')}-context-menu`;
    const tabTitleMaxWidth = useMemo(() => toCssSize(tabMaxWidth), [tabMaxWidth]);

    const tabKeyEntries = useMemo(
      () => mergedRoutes.map((item) => ({ path: item.path, key: createSafeTabKey(item.path) })),
      [mergedRoutes],
    );
    const pathToKey = useMemo(
      () => new Map(tabKeyEntries.map((item) => [item.path, item.key])),
      [tabKeyEntries],
    );
    const keyToPath = useMemo(
      () => new Map(tabKeyEntries.map((item) => [item.key, item.path])),
      [tabKeyEntries],
    );
    const activeKey =
      pathToKey.get(currentPath) ?? pathToKey.get(mergedRoutes[0]?.path ?? '') ?? undefined;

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
      (command: HeaderTagsCommand, refPath?: string) => {
        const referencePath = refPath ?? currentPath;
        const currentIndex = mergedRoutes.findIndex((item) => item.path === referencePath);
        let nextRoutes = mergedRoutes;

        if (command === 'closeOtherTabs') {
          nextRoutes = mergedRoutes.filter((item) => item.affix || item.path === referencePath);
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

        const preferredPath =
          nextRoutes.some((item) => item.path === currentPath) && !refPath
            ? currentPath
            : referencePath;
        const nextPath = resolveAdjacentPath(mergedRoutes, nextRoutes, preferredPath);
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

        const targetPath = keyToPath.get(String(targetKey));
        if (!targetPath) {
          return;
        }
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
      (nextKey: string) => {
        const nextPath = keyToPath.get(nextKey);
        if (!nextPath) {
          return;
        }
        applyActivePath(nextPath);
      },
      [applyActivePath, keyToPath],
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

    const readNavWrap = useCallback(
      () => tabsHostRef.current?.querySelector<HTMLElement>('.ant-tabs-nav-wrap') ?? null,
      [],
    );

    const getScrollDistance = useCallback(() => {
      const navWrap = readNavWrap();
      if (!navWrap) {
        return Math.abs(overflowStep ?? 0);
      }

      return Math.abs(overflowStep ?? navWrap.clientWidth);
    }, [overflowStep, readNavWrap]);

    const syncScrollButtonsState = useCallback(() => {
      if (overflowMode !== 'buttons') {
        setCanScrollPrev(false);
        setCanScrollNext(false);
        return;
      }

      const navWrap = readNavWrap();
      if (!navWrap) {
        setCanScrollPrev(false);
        setCanScrollNext(false);
        return;
      }

      const { scrollLeft, clientWidth, scrollWidth } = navWrap;
      const threshold = 1;
      setCanScrollPrev(scrollLeft > threshold);
      setCanScrollNext(scrollLeft + clientWidth < scrollWidth - threshold);
    }, [overflowMode, readNavWrap]);

    const scrollTabsBy = useCallback(
      (direction: 1 | -1) => {
        const navWrap = readNavWrap();
        if (!navWrap) {
          return;
        }

        const delta = getScrollDistance() * direction;

        if (typeof navWrap.scrollBy === 'function') {
          navWrap.scrollBy({ left: delta, behavior: 'smooth' });
        } else {
          navWrap.scrollLeft += delta;
        }

        scheduleFrame(syncScrollButtonsState);
      },
      [getScrollDistance, readNavWrap, syncScrollButtonsState],
    );

    useEffect(() => {
      const frameHandle = scheduleFrame(syncScrollButtonsState);
      if (overflowMode !== 'buttons') {
        return () => cancelScheduledFrame(frameHandle);
      }

      const navWrap = readNavWrap();
      if (!navWrap) {
        return () => cancelScheduledFrame(frameHandle);
      }

      const handleScroll = () => syncScrollButtonsState();
      const handleWheel = (event: WheelEvent) => {
        const deltaX = Math.abs(event.deltaX);
        const deltaY = Math.abs(event.deltaY);
        const nextDelta = deltaX > 0 ? event.deltaX : event.deltaY;

        if (nextDelta === 0) {
          return;
        }

        if (deltaX > deltaY || deltaY > 0) {
          event.preventDefault();
          navWrap.scrollLeft += nextDelta;
          scheduleFrame(syncScrollButtonsState);
        }
      };
      navWrap.addEventListener('scroll', handleScroll, { passive: true });
      navWrap.addEventListener('wheel', handleWheel, { passive: false });
      window.addEventListener('resize', handleScroll);

      return () => {
        cancelScheduledFrame(frameHandle);
        navWrap.removeEventListener('scroll', handleScroll);
        navWrap.removeEventListener('wheel', handleWheel);
        window.removeEventListener('resize', handleScroll);
      };
    }, [mergedRoutes, currentPath, overflowMode, readNavWrap, syncScrollButtonsState]);

    useEffect(() => {
      const tabNodes = tabsHostRef.current?.querySelectorAll<HTMLElement>('.ant-tabs-tab');
      if (!tabNodes?.length) {
        return;
      }

      tabNodes.forEach((node, index) => {
        const route = mergedRoutes[index];
        if (route) {
          node.dataset.headerTagPath = route.path;
        }
      });
    }, [mergedRoutes]);

    useEffect(() => {
      if (!contextMenuState) {
        return;
      }

      const runtimeDocument = getRuntimeDocument();
      const addDocumentListener = runtimeDocument?.addEventListener?.bind(runtimeDocument);
      const removeDocumentListener = runtimeDocument?.removeEventListener?.bind(runtimeDocument);
      if (!addDocumentListener || !removeDocumentListener) {
        return;
      }

      const handlePointerDown = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null;
        if (target?.closest(`.${contextMenuOverlayClassName}`)) {
          return;
        }

        setContextMenuState(null);
      };

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setContextMenuState(null);
        }
      };

      addDocumentListener('mousedown', handlePointerDown);
      addDocumentListener('keydown', handleKeyDown);

      return () => {
        removeDocumentListener('mousedown', handlePointerDown);
        removeDocumentListener('keydown', handleKeyDown);
      };
    }, [contextMenuOverlayClassName, contextMenuState]);

    const items = useMemo<TabsProps['items']>(
      () =>
        mergedRoutes.map((item, index) => {
          const tabKey = pathToKey.get(item.path) ?? createSafeTabKey(item.path);
          const label = (
            <span
              className={cx(
                styles.tabLabel,
                closeIconVisibility === 'hover' && !item.affix
                  ? styles.tabLabelHoverClosable
                  : undefined,
              )}
              data-hover-close-balance={
                closeIconVisibility === 'hover' && !item.affix ? 'true' : undefined
              }
              data-testid={createTestId(scope, `tab-label-${index}`)}
            >
              {getIconNode(item.icon)}
              <span
                className={cx(styles.tabTitle, item.icon ? styles.tabLabelWithIcon : undefined)}
                data-testid={createTestId(scope, `tab-title-${index}`)}
                style={tabTitleMaxWidth ? { maxWidth: tabTitleMaxWidth } : undefined}
                title={item.title}
              >
                {item.title}
              </span>
            </span>
          );

          return {
            key: tabKey,
            label,
            closable: !item.affix,
          };
        }),
      [cx, mergedRoutes, pathToKey, scope, styles, tabTitleMaxWidth, closeIconVisibility],
    );

    const defaultMoreNode = (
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
    );

    const scrollButtonsNode =
      overflowMode === 'buttons' ? (
        <div className={styles.scrollActions}>
          <ProButton
            type="text"
            size="small"
            icon={<LeftOutlined />}
            aria-label={locale.scrollPrev}
            disabled={!canScrollPrev}
            onClick={() => scrollTabsBy(-1)}
            dataTestid={createTestId(scope, 'scroll-prev')}
          />
          <ProButton
            type="text"
            size="small"
            icon={<RightOutlined />}
            aria-label={locale.scrollNext}
            disabled={!canScrollNext}
            onClick={() => scrollTabsBy(1)}
            dataTestid={createTestId(scope, 'scroll-next')}
          />
        </div>
      ) : null;

    const contextMenuNode =
      enableContextMenu && contextMenuState ? (
        <Dropdown
          open
          trigger={[]}
          overlayClassName={contextMenuOverlayClassName}
          onOpenChange={(open) => {
            if (!open) {
              setContextMenuState(null);
            }
          }}
          menu={{
            items: menuItems,
            onClick: ({ key }) => {
              closeByCommand(key as HeaderTagsCommand, contextMenuState.path);
              setContextMenuState(null);
            },
          }}
        >
          <span
            style={{
              position: 'fixed',
              left: contextMenuState.x,
              top: contextMenuState.y,
              width: 1,
              height: 1,
            }}
          />
        </Dropdown>
      ) : null;
    const runtimeDocument = getRuntimeDocument();

    return (
      <div
        ref={ref}
        className={cx(styles.root, className)}
        data-testid={createTestId(scope, 'container')}
        data-close-icon-visibility={closeIconVisibility}
        data-overflow-mode={overflowMode}
        onContextMenuCapture={
          enableContextMenu
            ? (event) => {
                const tabNode = (event.target as HTMLElement | null)?.closest<HTMLElement>(
                  '.ant-tabs-tab[data-header-tag-path]',
                );
                const tabPath = tabNode?.dataset.headerTagPath;

                if (!tabPath) {
                  return;
                }

                event.preventDefault();
                setContextMenuState({
                  path: tabPath,
                  x: event.clientX,
                  y: event.clientY,
                });
              }
            : undefined
        }
      >
        <div ref={tabsHostRef} className={styles.tabsHost}>
          <Tabs
            className={cx(
              styles.tabs,
              overflowMode === 'buttons' && styles.tabsWithScrollButtons,
              closeIconVisibility === 'hover' && styles.tabsCloseIconOnHover,
            )}
            hideAdd
            type="editable-card"
            activeKey={activeKey}
            onChange={handleTabChange}
            onEdit={handleRemove}
            items={items}
            data-testid={createTestId(scope, 'tabs')}
          />
        </div>
        {scrollButtonsNode}
        {renderMore
          ? renderMore({
              menuItems,
              closeByCommand: (cmd) => closeByCommand(cmd),
              defaultNode: defaultMoreNode,
            })
          : defaultMoreNode}
        {contextMenuNode && runtimeDocument?.body
          ? ReactDOM.createPortal(contextMenuNode, runtimeDocument.body)
          : null}
      </div>
    );
  },
);

HeaderTags.displayName = 'HeaderTags';
