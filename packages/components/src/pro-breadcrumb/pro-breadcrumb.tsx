import React from 'react';
import { Breadcrumb } from 'antd';

import { createTestId } from '@cvicse/react-utils';

import { ProEllipsis } from '../pro-ellipsis/index.js';

export interface ProBreadCrumbItem {
  /** 面包屑项的路由路径（唯一标识） */
  path: string;
  /** 面包屑项的显示名称 */
  name: React.ReactNode;
  /**
   * 文本最大显示宽度
   * 传入后超出部分自动显示省略号并配合 Tooltip 展示
   */
  maxWidth?: number | string;
  /** 个性化类名 */
  className?: string;
  /** 个性化样式 */
  style?: React.CSSProperties;
  /** 自定义点击回调 */
  onClick?: () => void;
}

export interface ProBreadCrumbProps {
  /** 面包屑分隔符文本，默认为 '/' */
  separator?: React.ReactNode;
  /** 面包屑分隔符图标节点（优先级高于 separator） */
  separatorIcon?: React.ReactNode;
  /** 面包屑的数据源数组 */
  data?: ProBreadCrumbItem[];
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
  /** 根容器附加类名 */
  className?: string;
  /** 根容器内联样式 */
  style?: React.CSSProperties;
}

function renderBreadcrumbItem(
  item: ProBreadCrumbItem,
  index: number,
  total: number,
  scope: string,
): React.ReactNode {
  const { name, maxWidth, className, style, path, onClick } = item;

  const content = maxWidth ? (
    <ProEllipsis width={maxWidth} title={name}>
      {name}
    </ProEllipsis>
  ) : (
    name
  );

  if (index < total - 1) {
    return (
      <a
        href={path}
        className={className}
        style={style}
        onClick={(event) => {
          if (onClick) {
            event.preventDefault();
            onClick();
          }
        }}
        data-testid={createTestId(scope, `breadcrumb-text-${index}`)}
      >
        {content}
      </a>
    );
  }

  return (
    <span
      className={className}
      style={style}
      data-testid={createTestId(scope, `breadcrumb-text-${index}`)}
    >
      {content}
    </span>
  );
}

export const ProBreadCrumb = React.forwardRef<HTMLDivElement, ProBreadCrumbProps>(
  (
    {
      separator = '/',
      separatorIcon,
      data = [],
      dataTestid,
      ['data-testid']: explicitDataTestid,
      className,
      style,
    },
    ref,
  ) => {
    const scope = dataTestid ?? 'pro-breadcrumb';
    const finalSeparator = separatorIcon ?? separator;
    const items = data.map((item, index) => ({
      key: item.path,
      title: renderBreadcrumbItem(item, index, data.length, scope),
    }));

    return (
      <div ref={ref} className={className} style={style}>
        <Breadcrumb
          separator={finalSeparator}
          items={items}
          data-testid={explicitDataTestid ?? createTestId(scope, 'breadcrumb')}
        />
      </div>
    );
  },
);

ProBreadCrumb.displayName = 'ProBreadCrumb';
