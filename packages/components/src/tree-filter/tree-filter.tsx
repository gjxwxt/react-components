import React from 'react';
import { TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { useStyles } from './style';

/**
 * @deprecated since v2.x - 请使用 `ProTree` 实现平铺侧边树结构，或使用 `ProTreeSelect` 实现表单下拉结构。
 */
export interface TreeFilterProps extends Omit<TreeSelectProps, 'treeData' | 'data-testid'> {
  /** 树形过滤组件的数据源，必传 */
  treeData: NonNullable<TreeSelectProps['treeData']>;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

/**
 * @deprecated since v2.x - 请使用 `ProTree` 实现平铺侧边树结构，或使用 `ProTreeSelect` 实现表单下拉结构。
 */
export const TreeFilter: React.FC<TreeFilterProps> = ({
  treeData,
  className,
  dataTestid,
  ['data-testid']: explicitDataTestid,
  allowClear = true,
  treeDefaultExpandAll = true,
  style,
  getPopupContainer,
  ...restProps
}) => {
  const { styles, cx } = useStyles();
  const mergedClassName = cx(styles.defaultMinWidth, className, styles.root);
  const testId = explicitDataTestid ?? createTestId(dataTestid ?? 'tree-filter', 'select');
  const mergedGetPopupContainer =
    getPopupContainer ?? ((triggerNode: HTMLElement) => triggerNode.parentElement ?? document.body);

  return (
    <TreeSelect
      className={mergedClassName || undefined}
      data-testid={testId}
      treeData={treeData}
      allowClear={allowClear}
      treeDefaultExpandAll={treeDefaultExpandAll}
      style={style}
      getPopupContainer={mergedGetPopupContainer}
      {...restProps}
    />
  );
};
