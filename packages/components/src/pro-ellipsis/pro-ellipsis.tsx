import React, { useRef, useState } from 'react';
import { Tooltip } from 'antd';
import type { TooltipProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface ProEllipsisProps extends Omit<TooltipProps, 'title'> {
  width?: string;
  lineClamp?: number;
  title?: React.ReactNode;
  dataTestid?: string;
}

function resolveTooltipTitle(title: React.ReactNode, children: React.ReactNode): React.ReactNode {
  if (title !== undefined && title !== null) {
    return title;
  }

  return children;
}

export const ProEllipsis = React.forwardRef<HTMLDivElement, ProEllipsisProps>(({
  width = '100%',
  lineClamp = 1,
  title,
  dataTestid,
  children,
  ...tooltipProps
}, ref) => {
  const scope = dataTestid ?? 'pro-ellipsis';
  const tooltipTitle = resolveTooltipTitle(title, children);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [isEllipsis, setIsEllipsis] = useState(false);

  const handleMouseEnter = () => {
    if (!textRef.current) {
      setIsEllipsis(false);
      return;
    }

    const node = textRef.current;
    const overflowByHeight = node.scrollHeight > node.clientHeight;
    const overflowByWidth = node.scrollWidth > node.clientWidth;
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
        data-ellipsis={isEllipsis}
        title={typeof title === 'string' ? title : undefined}
        onMouseEnter={handleMouseEnter}
        style={{
          width,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: lineClamp,
          WebkitBoxOrient: 'vertical',
          whiteSpace: 'normal',
          wordBreak: 'break-all',
        }}
      >
        {children}
      </div>
    </Tooltip>
  );
});

ProEllipsis.displayName = 'ProEllipsis';

