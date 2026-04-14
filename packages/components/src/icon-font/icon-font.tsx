import React from 'react';
import type { CSSProperties, MouseEventHandler } from 'react';

import { createTestId } from '@cvicse/react-utils';
import { useStyles } from './style/index.js';

export interface IconFontProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color'> {
  /** 图标名称，对应 svg 资源的 name */
  name?: string;
  /** 基础字体类名（匹配 iconfont.css 的定义），默认 'c-iconfont' */
  fontClassName?: string;
  /** 图标类名前缀，默认 'icon' */
  prefix?: string;
  /** 快捷设置图标尺寸（fontSize），如 16 / '1.5em' */
  size?: number | string;
  /** 快捷设置图标颜色 */
  color?: string;
  /** 是否启用旋转动画 */
  spin?: boolean;
  /** 静态旋转角度（deg），与 iconStyle.transform 同时存在时会合并 transform */
  rotate?: number;
  /** 图标自定义样式（覆盖 size/color） */
  iconStyle?: CSSProperties;
  /** 附加类名 */
  className?: string;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 点击事件 */
  onClick?: MouseEventHandler<HTMLSpanElement>;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

export const IconFont = React.forwardRef<HTMLSpanElement, IconFontProps>(
  (
    {
      name,
      fontClassName = 'c-iconfont',
      prefix = 'icon',
      size,
      color,
      spin = false,
      rotate,
      iconStyle = {},
      className,
      dataTestid,
      onClick,
      ['data-testid']: explicitDataTestid,
      ...restProps
    },
    ref,
  ) => {
    const { styles, cx } = useStyles();
    const scope = dataTestid ?? 'icon-font';

    // Combine base class, icon class, utility classes, and custom className
    const mergedClassName = cx(
      styles.root,
      fontClassName,
      name && `${prefix}-${name}`,
      spin && styles.spin,
      onClick && styles.clickable,
      className,
    );

    const { transform: iconStyleTransform, ...restIconStyle } = iconStyle;
    const rotateTransform = rotate !== undefined ? `rotate(${rotate}deg)` : undefined;
    const normalizedIconTransform =
      typeof iconStyleTransform === 'string' ? iconStyleTransform.trim() : iconStyleTransform;

    const mergedTransform =
      rotateTransform && normalizedIconTransform
        ? normalizedIconTransform.toLowerCase() === 'none'
          ? rotateTransform
          : `${rotateTransform} ${normalizedIconTransform}`
        : (rotateTransform ?? normalizedIconTransform);

    // Merge styles: size and color as defaults, user iconStyle overrides.
    // If rotate and iconStyle.transform are both provided, transform will be composed.
    const mergedStyle: CSSProperties = {
      ...(size && { fontSize: size }),
      ...(color && { color }),
      ...restIconStyle,
      ...(mergedTransform && { transform: mergedTransform }),
    };

    // If there's an aria-label from restProps, role="img" is usually appropriate.
    // Otherwise, decorative icons should be hidden from screen readers.
    const ariaLabel = restProps['aria-label'];

    return (
      <span
        ref={ref}
        role={ariaLabel ? 'img' : undefined}
        aria-hidden={ariaLabel ? undefined : 'true'}
        {...restProps}
        onClick={onClick}
        className={mergedClassName || undefined}
        style={mergedStyle}
        data-testid={explicitDataTestid ?? createTestId(scope, 'icon')}
      />
    );
  },
);

IconFont.displayName = 'IconFont';
