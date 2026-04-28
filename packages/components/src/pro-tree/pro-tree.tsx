import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { Tree, Input } from 'antd';
import type { GetRef } from 'antd';
import type { TreeProps, TreeDataNode } from 'antd';
import type { SearchProps } from 'antd/es/input';

import { createTestId } from '@cvicse/react-utils';
import { getExpandKeysByLevel, searchTree, highlightKeyword } from './utils.js';
import { useStyles } from './style/index.js';
import { useLocale } from '../locale/index.js';
import { ProEmpty } from '../pro-empty/index.js';

type ProTreeRef = GetRef<typeof Tree>;
type ProTreeComponent = React.ForwardRefExoticComponent<
  ProTreeProps & React.RefAttributes<ProTreeRef>
>;

export interface ProTreeProps extends Omit<
  TreeProps,
  'titleRender' | 'height' | 'virtual' | 'expandedKeys' | 'onExpand'
> {
  /**
   * 受控的展开状态
   */
  expandedKeys?: React.Key[];
  /**
   * 展开状态变更回调
   */
  onExpand?: TreeProps['onExpand'];
  /**
   * 搜索模式，local 则本地过滤并高亮，remote 则仅抛出 onSearch（由外部异步加载数据）
   * 默认值：`'local'`
   */
  searchMode?: 'local' | 'remote';
  /**
   * 面板标题，适用于左侧筛选树等场景
   */
  title?: React.ReactNode;
  /**
   * 是否启用类卡片面板外观
   * 默认值：`true`
   */
  panel?: boolean;
  /**
   * 开启顶部搜索框，true 即开启，也可传入 Input.Search 的属性
   */
  showSearch?: boolean | SearchProps;
  /**
   * 快捷工具栏，位于搜索框右侧或顶部
   */
  toolbar?: React.ReactNode;
  /**
   * 节点数据渲染增强：右侧浮动操作区 (Hover / Focus 触发)
   */
  actionRender?: (node: TreeDataNode) => React.ReactNode;
  /**
   * 受控或远程模式下的搜索回调
   */
  onSearch?: (value: string) => void;
  /**
   * 自定义空状态，treeData 为空或搜索无结果时展示
   */
  empty?: React.ReactNode;
  /**
   * 默认空状态插画尺寸。仅在未传入 `empty` 时生效。
   */
  emptyImageSize?: {
    width?: React.CSSProperties['width'];
    height?: React.CSSProperties['height'];
  };
  /**
   * 显式指定树区域高度。
   * 传入后会启用虚拟滚动与内部滚动；不传则按内容自然撑开。
   */
  treeHeight?: number;
  /**
   * 默认展开层级。
   * 仅在未设置 expandedKeys / defaultExpandedKeys / defaultExpandAll 时生效。
   */
  defaultExpandLevel?: number;
  /**
   * 覆盖默认 data-testid 的基础 namespace
   */
  dataTestid?: string;
}

export const ProTree: ProTreeComponent = React.forwardRef<ProTreeRef, ProTreeProps>(
  (props, ref) => {
    const {
      treeData = [],
      title,
      panel = true,
      searchMode = 'local',
      showSearch = false,
      toolbar,
      actionRender,
      onSearch,
      empty,
      emptyImageSize,
      treeHeight,
      defaultExpandLevel,
      dataTestid,
      className,
      style,
      expandedKeys: propsExpandedKeys,
      onExpand: propsOnExpand,
      defaultExpandedKeys,
      ...restTreeProps
    } = props;

    const { styles, cx } = useStyles();
    const locale = useLocale('ProTree');
    const scope = dataTestid ?? 'pro-tree';
    const normalizedDefaultExpandLevel =
      typeof defaultExpandLevel === 'number' && Number.isFinite(defaultExpandLevel)
        ? Math.max(0, Math.floor(defaultExpandLevel))
        : undefined;
    const generatedDefaultExpandedKeys = useMemo(() => {
      if (
        defaultExpandedKeys !== undefined ||
        restTreeProps.defaultExpandAll ||
        normalizedDefaultExpandLevel === undefined
      ) {
        return undefined;
      }

      return getExpandKeysByLevel(treeData, normalizedDefaultExpandLevel);
    }, [
      defaultExpandedKeys,
      normalizedDefaultExpandLevel,
      restTreeProps.defaultExpandAll,
      treeData,
    ]);

    // --- 状态控制 ---
    const [searchValue, setSearchValue] = useState(''); // 用于输入框和高亮
    const [filterValue, setFilterValue] = useState(''); // 用于树节点过滤（防抖）
    const [innerExpandedKeys, setInnerExpandedKeys] = useState<React.Key[] | undefined>(
      () => defaultExpandedKeys ?? generatedDefaultExpandedKeys,
    );
    const [autoExpandParent, setAutoExpandParent] = useState(true);
    const preSearchExpandedKeysRef = useRef<React.Key[] | undefined>(undefined);
    const innerExpandedKeysRef = useRef(innerExpandedKeys);
    innerExpandedKeysRef.current = innerExpandedKeys;
    const hasManualExpandRef = useRef(false);

    useEffect(() => {
      if (
        propsExpandedKeys !== undefined ||
        defaultExpandedKeys !== undefined ||
        restTreeProps.defaultExpandAll ||
        generatedDefaultExpandedKeys === undefined ||
        hasManualExpandRef.current
      ) {
        return;
      }

      setInnerExpandedKeys(generatedDefaultExpandedKeys);
    }, [
      defaultExpandedKeys,
      generatedDefaultExpandedKeys,
      propsExpandedKeys,
      restTreeProps.defaultExpandAll,
    ]);

    // 优先级：外部受控 keys > 内部状态 keys
    // 如果都没有，保持 undefined 让 Tree 的 defaultExpandAll / defaultExpandedKeys 生效
    const mergedExpandedKeys = propsExpandedKeys ?? innerExpandedKeys;
    const shouldControlExpandedKeys =
      propsExpandedKeys !== undefined || innerExpandedKeys !== undefined;

    // --- 搜索与数据计算 ---
    const { filteredTreeData, searchExpandedKeys } = useMemo(() => {
      // 只有在 local 模式且 filterValue 有值时才进行过滤
      if (searchMode === 'remote' || !filterValue) {
        return { filteredTreeData: treeData, searchExpandedKeys: [] };
      }
      const result = searchTree(treeData, filterValue);
      return { filteredTreeData: result.filteredData, searchExpandedKeys: result.expandedKeys };
    }, [treeData, filterValue, searchMode]);

    // 搜索关键字变更（防抖）
    useEffect(() => {
      const handler = setTimeout(() => {
        setFilterValue(searchValue);
      }, 300);
      return () => clearTimeout(handler);
    }, [searchValue]);

    // 当搜索状态变化时，仅维护快照逻辑，不立即更新展开状态（避免防抖导致节点塌陷）
    useEffect(() => {
      if (searchMode !== 'local' || propsExpandedKeys) return;

      if (searchValue) {
        // 首次从非搜索态进入搜索态，保存快照
        if (preSearchExpandedKeysRef.current === undefined) {
          preSearchExpandedKeysRef.current = innerExpandedKeysRef.current;
        }
      } else {
        // 搜索清空，恢复快照
        if (preSearchExpandedKeysRef.current !== undefined) {
          setInnerExpandedKeys(preSearchExpandedKeysRef.current);
          preSearchExpandedKeysRef.current = undefined;
        }
        setAutoExpandParent(false);
      }
    }, [searchValue, searchMode, propsExpandedKeys]);

    // 修改展开节点的逻辑仅跟随防抖后的 searchExpandedKeys
    useEffect(() => {
      if (searchMode !== 'local' || propsExpandedKeys || !filterValue) return;
      setInnerExpandedKeys(searchExpandedKeys);
      setAutoExpandParent(true);
    }, [searchExpandedKeys, filterValue, searchMode, propsExpandedKeys]);

    // --- 事件处理 ---
    const handleSearchChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);
        // Remote 模式下，onChange 不触发 onSearch，由 onSearch 事件（回车/点击）触发
        if (searchMode === 'local') {
          onSearch?.(value);
        }
      },
      [searchMode, onSearch],
    );

    const handleExpand = useCallback(
      (keys: React.Key[], info: Parameters<NonNullable<TreeProps['onExpand']>>[1]) => {
        if (!propsExpandedKeys) {
          hasManualExpandRef.current = true;
          setInnerExpandedKeys(keys);
        }
        setAutoExpandParent(false);
        propsOnExpand?.(keys, info);
      },
      [propsExpandedKeys, propsOnExpand],
    );

    // --- 自定义渲染：合并 文本高亮 + ActionRender ---
    const customTitleRender = useCallback(
      (nodeData: TreeDataNode) => {
        const isStringTitle =
          typeof nodeData.title === 'string' || typeof nodeData.title === 'number';
        const rawTitle = isStringTitle ? String(nodeData.title) : '';
        const titleContent =
          isStringTitle && searchValue
            ? highlightKeyword(rawTitle, searchValue, styles.highlight)
            : (nodeData.title ?? '');

        return (
          <span
            className={styles.customNodeBase}
            data-testid={createTestId(scope, `node-${nodeData.key}`)}
          >
            <span className={styles.customTitle} title={isStringTitle ? rawTitle : undefined}>
              {titleContent}
            </span>
            {actionRender && (
              <span
                className={styles.customAction}
                role="group"
                aria-label={`${rawTitle} ${locale.actionText}`}
                data-testid={createTestId(scope, `node-${nodeData.key}-actions`)}
                onClick={(e) => {
                  e.stopPropagation();
                }}
                onKeyDown={(e) => {
                  // 提交 Enter/Space 也可以触发，虽然 actionRender 内部通常有自己的按钮
                  // 这里至少保证键盘事件不会穿透到节点
                  e.stopPropagation();
                }}
              >
                {actionRender(nodeData)}
              </span>
            )}
          </span>
        );
      },
      [
        searchValue,
        actionRender,
        locale.actionText,
        styles.highlight,
        styles.customNodeBase,
        styles.customTitle,
        styles.customAction,
        scope,
      ],
    );
    const isEmpty = filteredTreeData.length === 0;
    const resolvedEmptyImageSize = {
      width: emptyImageSize?.width ?? 180,
      height: emptyImageSize?.height ?? 120,
    };

    // --- 顶部控制栏 ---
    const renderHeader = () => {
      if (!showSearch && !toolbar) return null;

      const searchProps = typeof showSearch === 'object' ? showSearch : {};

      return (
        <div className={styles.header} data-testid={createTestId(scope, 'header')}>
          {showSearch && (
            <Input.Search
              placeholder={locale.searchText}
              allowClear
              variant="outlined"
              className={styles.searchBox}
              data-testid={createTestId(scope, 'search-input')}
              // 基础属性放在 spread 之前
              {...searchProps}
              // 核心功能属性放在 spread 之后，确保逻辑不被覆盖
              value={searchValue}
              onChange={handleSearchChange}
              onSearch={(value, event, info) => {
                setSearchValue(value);
                onSearch?.(value);
                searchProps.onSearch?.(value, event, info);
              }}
            />
          )}
          {toolbar && (
            <div className={styles.toolbar} data-testid={createTestId(scope, 'toolbar')}>
              {toolbar}
            </div>
          )}
        </div>
      );
    };

    const mergeClassName = cx(styles.root, panel ? styles.panel : styles.plain, className);
    const bodyClassName = cx(styles.body, treeHeight === undefined && styles.bodyAuto);

    return (
      <div
        className={mergeClassName}
        style={style}
        data-testid={scope}
        data-panel={panel ? 'true' : 'false'}
      >
        {title ? (
          <div className={styles.title} data-testid={createTestId(scope, 'title')}>
            {title}
          </div>
        ) : null}
        {renderHeader()}
        <div className={bodyClassName} data-testid={createTestId(scope, 'body')}>
          {isEmpty ? (
            <div className={styles.emptyWrap} data-testid={createTestId(scope, 'empty')}>
              {empty ?? (
                <ProEmpty
                  description={locale.emptyText}
                  dataTestid={createTestId(scope, 'empty-illustration')}
                  styles={{
                    image: resolvedEmptyImageSize,
                  }}
                />
              )}
            </div>
          ) : (
            <Tree
              ref={ref}
              treeData={filteredTreeData}
              onExpand={handleExpand}
              {...(shouldControlExpandedKeys
                ? {
                    expandedKeys: mergedExpandedKeys,
                    autoExpandParent,
                  }
                : {})}
              titleRender={customTitleRender}
              height={treeHeight}
              virtual={treeHeight !== undefined}
              blockNode
              {...restTreeProps}
            />
          )}
        </div>
      </div>
    );
  },
);

ProTree.displayName = 'ProTree';
