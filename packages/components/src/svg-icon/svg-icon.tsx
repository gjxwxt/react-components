import React from 'react';
import type { CSSProperties } from 'react';

import { createTestId } from '@cvicse/utils';

export interface SvgIconProps {
  /** 图标名称，对应 svg 资源的 name */
  name: string;
  /** 图标类名前缀，默认 'icon' */
  prefix?: string;
  /** 图标自定义样式 */
  iconStyle?: CSSProperties;
  /** 测试钩子 ID */
  dataTestid?: string;
}

export const SvgIcon = React.forwardRef<HTMLDivElement, SvgIconProps>(({
  name,
  prefix = 'icon',
  iconStyle = {},
  dataTestid,
}, ref) => {
  const scope = dataTestid ?? 'svg-icon';
  const className = `${prefix} ${prefix}-${name}`;

  return <div ref={ref} className={className} style={iconStyle} data-testid={createTestId(scope, 'icon')} />;
});

SvgIcon.displayName = 'SvgIcon';

