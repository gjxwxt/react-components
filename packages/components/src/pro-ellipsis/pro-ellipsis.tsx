import React, { useRef, useState } from 'react';
import { Tooltip } from 'antd';
import type { TooltipProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';

export interface ProEllipsisProps extends Omit<TooltipProps, 'title'> {
  /** 文本容器宽度 */
  width?: string;
  /** 最大显示行数 */
  lineClamp?: number;
  /** Tooltip 展示文案，不传时回退为 children */
  title?: React.ReactNode;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 文本容器类名 */
  className?: string;
  /** 文本容器样式 */
  style?: React.CSSProperties;
}

function resolveTooltipTitle(title: React.ReactNode, children: React.ReactNode): React.ReactNode {
  if (title !== undefined) {
    return title;
  }

  return children;
}

function resolveSafeLineClamp(lineClamp: number): number {
  return Math.max(1, lineClamp);
}

function resolveEllipsisStyle(
  width: string,
  safeLineClamp: number,
  style: React.CSSProperties | undefined,
): React.CSSProperties {
  const baseStyle: React.CSSProperties = {
    width,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    overflowWrap: 'break-word',
  };

  if (safeLineClamp === 1) {
    return {
      ...baseStyle,
      whiteSpace: 'nowrap',
      ...style,
    };
  }

  return {
    ...baseStyle,
    display: '-webkit-box',
    WebkitLineClamp: safeLineClamp,
    WebkitBoxOrient: 'vertical',
    whiteSpace: 'normal',
    ...style,
  };
}

export const ProEllipsis = React.forwardRef<HTMLDivElement, ProEllipsisProps>(
  (
    {
      width = '100%',
      lineClamp = 1,
      title,
      dataTestid,
      className,
      style,
      children,
      ...tooltipProps
    },
    ref,
  ) => {
    const scope = dataTestid ?? 'pro-ellipsis';
    const tooltipTitle = resolveTooltipTitle(title, children);
    const safeLineClamp = resolveSafeLineClamp(lineClamp);
    const textRef = useRef<HTMLDivElement | null>(null);
    const [isEllipsis, setIsEllipsis] = useState(false);

    // Lazy-measure overflow only when the user is about to inspect the content.
    const handleMouseEnter = () => {
      if (!textRef.current) {
        setIsEllipsis(false);
        return;
      }

      const node = textRef.current;
      const overflowByHeight = node.scrollHeight > node.clientHeight;
      const overflowByWidth = node.scrollWidth > node.clientWidth;
      // 这里仍采用滚动尺寸做轻量检测；多行截断在极端 flex 布局下可能出现误判，
      // 若后续业务里频繁出现漏判，再升级为 clone 节点测量方案。
      setIsEllipsis(overflowByHeight || overflowByWidth);
    };

    return (
      <Tooltip {...tooltipProps} title={isEllipsis ? tooltipTitle : null}>
        <div
          ref={(node) => {
            textRef.current = node;
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
          data-testid={createTestId(scope, 'text')}
          data-ellipsis={isEllipsis ? 'true' : undefined}
          onMouseEnter={handleMouseEnter}
          onFocus={handleMouseEnter}
          className={className}
          style={resolveEllipsisStyle(width, safeLineClamp, style)}
        >
          {children}
        </div>
      </Tooltip>
    );
  },
);

ProEllipsis.displayName = 'ProEllipsis';
