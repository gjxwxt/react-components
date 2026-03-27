import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { Tree, Input } from 'antd';
import type { GetRef } from 'antd';
import type { TreeProps, TreeDataNode } from 'antd';
import type { SearchProps } from 'antd/es/input';

import { createTestId } from '@cvicse/utils';
import { searchTree, highlightKeyword } from './utils';
import { useStyles } from './style';
import { useLocale } from '../locale';

type ProTreeRef = GetRef<typeof Tree>;
type ProTreeComponent = React.ForwardRefExoticComponent<
  ProTreeProps & React.RefAttributes<ProTreeRef>
>;

export interface ProTreeProps extends Omit<TreeProps, 'titleRender'> {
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

export const ProTree: ProTreeComponent = React.forwardRef<ProTreeRef, ProTreeProps>((props, ref) => {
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
  const [searchValue, setSearchValue] = useState('');
  const [innerExpandedKeys, setInnerExpandedKeys] = useState<React.Key[] | undefined>(defaultExpandedKeys);
  const [autoExpandParent, setAutoExpandParent] = useState(true);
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
    if (searchMode === 'remote' || !searchValue) {
      return { filteredTreeData: treeData, searchExpandedKeys: [] };
    }
    const result = searchTree(treeData, searchValue);
    return { filteredTreeData: result.filteredData, searchExpandedKeys: result.expandedKeys };
  }, [treeData, searchValue, searchMode]);

  // 当进行本地搜索时，自动展开命中节点的祖先链路
  useEffect(() => {
    if (searchMode === 'local' && searchValue) {
      // 如果处于非受控模式，更新内部展开状态
      if (!propsExpandedKeys) {
        setInnerExpandedKeys(searchExpandedKeys);
      }
      setAutoExpandParent(true);
      // 注意：搜索触发的展开不应伪造用户交互事件 propsOnExpand，
      // 受控模式下由调用方根据需求在 onSearch 中同步处理。
    }
  }, [searchExpandedKeys, searchMode, searchValue, propsExpandedKeys]);

  // --- 事件处理 ---
  const triggerSearch = useCallback((value: string) => {
    setSearchValue(value);
    onSearch?.(value);
  }, [onSearch]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    triggerSearch(e.target.value);
  }, [triggerSearch]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleExpand = useCallback((keys: React.Key[], info: any) => {
    if (!propsExpandedKeys) {
      setInnerExpandedKeys(keys);
    }
    setAutoExpandParent(false);
    propsOnExpand?.(keys, info);
  }, [propsExpandedKeys, propsOnExpand]);

  // --- 自定义渲染：合并 文本高亮 + ActionRender ---
  const customTitleRender = useCallback((nodeData: TreeDataNode) => {
    const rawTitle = String(nodeData.title ?? '');
    const titleContent = searchValue
      ? highlightKeyword(rawTitle, searchValue, styles.highlight)
      : rawTitle;

    return (
      <span className={styles.customNodeBase} data-testid={createTestId(scope, `node-${nodeData.key}`)}>
        <span className={styles.customTitle} title={rawTitle}>
          {titleContent}
        </span>
        {actionRender && (
          <span 
            className={styles.customAction}
            data-testid={createTestId(scope, `node-action-${nodeData.key}`)}
            onClick={(e) => {
              e.stopPropagation();
            }}
            onKeyDown={(e) => {
              // 阻止键盘事件触发节点默认操作（如展开/收起/选中）
              e.stopPropagation();
            }}
          >
            {actionRender(nodeData)}
          </span>
        )}
      </span>
    );
  }, [searchValue, actionRender, styles.highlight, styles.customNodeBase, styles.customTitle, styles.customAction, scope]);

  // --- 顶部控制栏 (Memoized Header) ---
  const headerContent = useMemo(() => {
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
              triggerSearch(value);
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
  }, [showSearch, toolbar, styles.header, styles.searchBox, scope, locale.searchText, searchValue, handleSearchChange, triggerSearch]);

  const mergeClassName = cx(styles.root, className);

  return (
    <div className={mergeClassName} style={style} data-testid={scope}>
      {headerContent}
      <div 
        className={styles.body} 
        ref={bodyRef} 
        data-testid={createTestId(scope, 'body')}
      >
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
});

ProTree.displayName = 'ProTree';
