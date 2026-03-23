import React from 'react';

export interface ReadyBadgeProps {
  /** 显示的徽标文本 */
  label?: string;
}

export const ReadyBadge = React.forwardRef<HTMLSpanElement, ReadyBadgeProps>(({ label = 'Components package ready' }, ref) => {
  return <span ref={ref}>{label}</span>;
});

ReadyBadge.displayName = 'ReadyBadge';

