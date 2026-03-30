import React from 'react';
import type { CSSProperties } from 'react';

import { createTestId } from '@cvicse/react-utils';

export interface SvgIconProps {
  /** 图标名称，对应 svg 资源的 name */
  name: string;
  /** 图标类名前缀，默认 'icon' */
  prefix?: string;
  /** 图标自定义样式 */
  iconStyle?: CSSProperties;
  /** 附加类名 */
  className?: string;
  /** 为非装饰性图标提供可访问名称 */
  ariaLabel?: string;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

export const SvgIcon = React.forwardRef<HTMLSpanElement, SvgIconProps>(
  (
    {
      name,
      prefix = 'icon',
      iconStyle = {},
      className,
      ariaLabel,
      dataTestid,
      ['data-testid']: explicitDataTestid,
    },
    ref,
  ) => {
    const scope = dataTestid ?? 'svg-icon';
    const mergedClassName = [prefix, `${prefix}-${name}`, className].filter(Boolean).join(' ');

    return (
      <span
        ref={ref}
        className={mergedClassName}
        style={iconStyle}
        data-testid={explicitDataTestid ?? createTestId(scope, 'icon')}
        aria-hidden={ariaLabel ? undefined : 'true'}
        aria-label={ariaLabel}
        role={ariaLabel ? 'img' : undefined}
      />
    );
  },
);

SvgIcon.displayName = 'SvgIcon';
