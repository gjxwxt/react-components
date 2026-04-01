import React, { useRef, useState } from 'react';
import { Tooltip } from 'antd';
import type { TooltipProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';

export interface ProEllipsisProps extends Omit<TooltipProps, 'title'> {
  /** 文本容器宽度 */
  width?: string | number;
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
  width: string | number,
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

    const handleMouseEnter = () => {
      if (!textRef.current) {
        setIsEllipsis(false);
        return;
      }

      const node = textRef.current;

      // 使用 Clone 节点方案进行精确测量，避免 scrollWidth / scrollHeight 在极端情况下或特定字体加载时的误判
      const clone = node.cloneNode(true) as HTMLDivElement;

      // 脱离文档流并重置截断相关样式使其自然展开
      clone.style.position = 'absolute';
      clone.style.visibility = 'hidden';
      clone.style.pointerEvents = 'none';
      clone.style.left = '0';
      clone.style.top = '0';
      clone.style.margin = '0';
      clone.style.display = 'block';
      clone.style.webkitLineClamp = 'unset';
      clone.style.textOverflow = 'unset';
      clone.style.overflow = 'visible';

      if (safeLineClamp === 1) {
        clone.style.width = 'auto';
        clone.style.whiteSpace = 'nowrap';
      } else {
        clone.style.width = `${node.clientWidth}px`;
        clone.style.height = 'auto';
        clone.style.whiteSpace = 'normal';
      }

      // 将节点挂载到原节点的父级，确保严格继承外部可能影响字体的可继承样式
      const parent = node.parentNode;
      if (!parent) {
        setIsEllipsis(false);
        return;
      }

      parent.appendChild(clone);

      let isOverflow = false;
      try {
        const cloneRect = clone.getBoundingClientRect();
        const nodeRect = node.getBoundingClientRect();

        if (safeLineClamp === 1) {
          // 利用 +0.5 消除可能的亚像素（sub-pixel）渲染测量误差
          isOverflow = cloneRect.width > nodeRect.width + 0.5;
        } else {
          isOverflow = cloneRect.height > nodeRect.height + 0.5;
        }
      } finally {
        if (parent.contains(clone)) {
          parent.removeChild(clone);
        }
      }

      setIsEllipsis(isOverflow);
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
          tabIndex={0}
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
