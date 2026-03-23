import React from 'react';

import { createTestId } from '@cvicse/utils';
import { useStyles } from './style';

export interface GridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'data-testid'> {
  columns?: number;
  gap?: number | string;
  minColumnWidth?: number;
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

export const Grid: React.FC<GridProps> = ({
  columns,
  gap = 12,
  minColumnWidth = 240,
  className,
  style,
  dataTestid,
  children,
  ...restProps
}) => {
  const { styles, cx } = useStyles();
  const testId = createTestId(dataTestid ?? 'grid', 'layout');

  return (
    <div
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
};
