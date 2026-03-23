import React from 'react';

import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

export interface GridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'data-testid'> {
  /** 指定网格的列数，不传则根据 minColumnWidth 自动响应式布局 */
  columns?: number;
  /** 网格之间的间距，支持数字(px)或字符串(如 "10px 20px") */
  gap?: number | string;
  /** 在未指定 columns 的自动模式下，每列的最小宽度约束 */
  minColumnWidth?: number;
  /** 测试钩子 ID */
  dataTestid?: string;
}

function resolveGap(gap: GridProps['gap']): string | number {
  if (typeof gap === 'number') return `${gap}px`;
  return gap ?? 12;
}

function resolveTemplateColumns(columns: GridProps['columns'], minColumnWidth: number): string {
  if (typeof columns === 'number' && columns > 0) {
    return `repeat(${columns}, minmax(0, 1fr))`;
  }
  return `repeat(auto-fit, minmax(${minColumnWidth}px, 1fr))`;
}

export const Grid = React.forwardRef<HTMLDivElement, GridProps>(({
  columns,
  gap = 12,
  minColumnWidth = 240,
  className,
  style,
  dataTestid,
  children,
  ...restProps
}, ref) => {
  const { styles, cx } = useStyles();
  const testId = createTestId(dataTestid ?? 'grid', 'layout');

  return (
    <div
      ref={ref}
      className={cx(styles.root, className)}
      data-testid={testId}
      style={{
        display: 'grid',
        gap: resolveGap(gap),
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
