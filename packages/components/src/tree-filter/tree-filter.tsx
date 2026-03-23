import React from 'react';
import { TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

export interface TreeFilterProps extends Omit<TreeSelectProps, 'treeData'> {
  treeData: NonNullable<TreeSelectProps['treeData']>;
  dataTestid?: string;
  /** @deprecated 请改用 dataTestid */
  'data-testid'?: string;
}

export const TreeFilter: React.FC<TreeFilterProps> = ({
  treeData,
  className,
  dataTestid,
  'data-testid': explicitTestId,
  allowClear = true,
  treeDefaultExpandAll = true,
  style,
  ...restProps
}) => {
  const { styles, cx } = useStyles();
  const mergedClassName = cx(className, styles.root);
  const testId = explicitTestId ?? createTestId(dataTestid ?? 'tree-filter', 'select');

  return (
    <TreeSelect
      className={mergedClassName || undefined}
      data-testid={testId}
      treeData={treeData}
      allowClear={allowClear}
      treeDefaultExpandAll={treeDefaultExpandAll}
      style={{ minWidth: 220, ...style }}
      {...restProps}
    />
  );
};
