import React from 'react';

export interface ReadyBadgeProps {
  /** 显示的徽标文本 */
  label?: string;
}

export const ReadyBadge: React.FC<ReadyBadgeProps> = ({ label = 'Components package ready' }) => {
  return <span>{label}</span>;
}

