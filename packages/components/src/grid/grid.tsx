import React from 'react';

import { createTestId } from '@cvicse/react-utils';
import { useStyles } from './style/index.js';

type InternalGridProps = GridProps & {
  'data-testid'?: string;
};

export interface GridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'data-testid'> {
  /** 指定网格的列数，不传则根据 minColumnWidth 自动响应式布局 */
  columns?: number;
  /** 网格之间的间距，支持数字(px)或字符串(如 "10px 20px") */
  gap?: number | string;
  /** 行间距，优先级高于 gap */
  rowGap?: number | string;
  /** 列间距，优先级高于 gap */
  columnGap?: number | string;
  /** 在未指定 columns 的自动模式下，每列的最小宽度约束 */
  minColumnWidth?: number;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

function resolveGap(gap: GridProps['gap']): string | number {
  if (typeof gap === 'number') return `${gap}px`;
  return gap ?? 12;
}

function resolveAxisGap(
  axisGap: GridProps['rowGap'],
  fallbackGap: string | number,
): string | number {
  if (typeof axisGap === 'number') return `${axisGap}px`;
  return axisGap ?? fallbackGap;
}

function resolveTemplateColumns(columns: GridProps['columns'], minColumnWidth: number): string {
  if (typeof columns === 'number' && columns > 0) {
    return `repeat(${columns}, minmax(0, 1fr))`;
  }
  return `repeat(auto-fit, minmax(${minColumnWidth}px, 1fr))`;
}

export const Grid = React.forwardRef<HTMLDivElement, GridProps>((rawProps, ref) => {
  const props = rawProps as InternalGridProps;
  const {
    columns,
    gap = 12,
    rowGap,
    columnGap,
    minColumnWidth = 240,
    className,
    style,
    dataTestid,
    children,
    ...restProps
  } = props;
  const { styles, cx } = useStyles();
  const testId = props['data-testid'] ?? createTestId(dataTestid ?? 'grid', 'layout');
  const baseGap = resolveGap(gap);

  return (
    <div
      ref={ref}
      className={cx(styles.root, className)}
      data-testid={testId}
      style={{
        display: 'grid',
        gap: baseGap,
        rowGap: resolveAxisGap(rowGap, baseGap),
        columnGap: resolveAxisGap(columnGap, baseGap),
        gridTemplateColumns: resolveTemplateColumns(columns, minColumnWidth),
        ...style,
      }}
      {...restProps}
    >
      {children}
    </div>
  );
});

Grid.displayName = 'Grid';
