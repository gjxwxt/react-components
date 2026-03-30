import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { Tree, Input } from 'antd';
import type { GetRef } from 'antd';
import type { TreeProps, TreeDataNode } from 'antd';
import type { SearchProps } from 'antd/es/input';

import { createTestId } from '@cvicse/react-utils';
import { searchTree, highlightKeyword } from './utils';
import { useStyles } from './style';
import { useLocale } from '../locale';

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
   * @default 'local'
   */
  searchMode?: 'local' | 'remote';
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
   * 虚拟滚动时容器的高度，开启 virtual 时必传。
   * 如果传了此值，则以其为主；如果不传，组件会尝试自动监听外层容器高度。
   * 建议父容器使用 flex 布局或固定高度以确保自动探测生效。
   */
  treeHeight?: number;
  /**
   * 覆盖默认 data-testid 的基础 namespace
   */
  dataTestid?: string;
}

export const ProTree: ProTreeComponent = React.forwardRef<ProTreeRef, ProTreeProps>(
  (props, ref) => {
    const {
      treeData = [],
      searchMode = 'local',
      showSearch = false,
      toolbar,
      actionRender,
      onSearch,
      treeHeight,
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
    const bodyRef = useRef<HTMLDivElement>(null);

    // --- 状态控制 ---
    const [searchValue, setSearchValue] = useState(''); // 用于输入框和高亮
    const [filterValue, setFilterValue] = useState(''); // 用于树节点过滤（防抖）
    const [innerExpandedKeys, setInnerExpandedKeys] = useState<React.Key[] | undefined>(
      defaultExpandedKeys,
    );
    const [autoExpandParent, setAutoExpandParent] = useState(true);
    const preSearchExpandedKeysRef = useRef<React.Key[] | undefined>(undefined);
    const innerExpandedKeysRef = useRef(innerExpandedKeys);
    innerExpandedKeysRef.current = innerExpandedKeys;
    const [autoHeight, setAutoHeight] = useState<number | undefined>(undefined);

    // 优先级：外部受控 keys > 内部状态 keys
    // 如果都没有，保持 undefined 让 Tree 的 defaultExpandAll / defaultExpandedKeys 生效
    const mergedExpandedKeys = propsExpandedKeys ?? innerExpandedKeys;

    // 优先级：外部传的 treeHeight > 内部探测的 autoHeight
    const mergedHeight = treeHeight ?? autoHeight;

    // --- 自动高度探测 ---
    useEffect(() => {
      if (treeHeight !== undefined) return;

      const element = bodyRef.current;
      if (!element) return;
      if (typeof ResizeObserver === 'undefined') return;

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.contentRect.height > 0) {
            setAutoHeight(entry.contentRect.height);
          }
        }
      });

      resizeObserver.observe(element);
      return () => resizeObserver.disconnect();
    }, [treeHeight]);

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
        styles.highlight,
        styles.customNodeBase,
        styles.customTitle,
        styles.customAction,
        scope,
      ],
    );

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

    const mergeClassName = cx(styles.root, className);

    return (
      <div className={mergeClassName} style={style} data-testid={scope}>
        {renderHeader()}
        <div className={styles.body} ref={bodyRef} data-testid={createTestId(scope, 'body')}>
          <Tree
            ref={ref}
            treeData={filteredTreeData}
            expandedKeys={mergedExpandedKeys}
            onExpand={handleExpand}
            autoExpandParent={autoExpandParent}
            titleRender={customTitleRender}
            height={mergedHeight}
            virtual={!!mergedHeight}
            blockNode
            {...restTreeProps}
          />
        </div>
      </div>
    );
  },
);

ProTree.displayName = 'ProTree';
