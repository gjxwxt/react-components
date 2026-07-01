import React from 'react';
import { Card, Dropdown } from 'antd';
import { MoreOutlined } from '@ant-design/icons';
import type { CardProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button/index.js';
import { useStyles } from './style/index.js';

/** 卡片操作项。 */
export interface CardAction {
  /** 操作项显示的文案 */
  label?: React.ReactNode;
  /** 自定义渲染函数，优先级高于 label */
  render?: (action: CardAction) => React.ReactNode;
  /**
   * 独立的点击行为回调
   */
  onClick?: () => void;
}

export interface ProCardProps extends Omit<CardProps, 'actions' | 'title'> {
  /** 是否在右上角显示操作下拉菜单 (需配合 actions 使用) */
  showActions?: boolean;
  /** 右上角下拉菜单的操作项列表 */
  actions?: CardAction[];
  /** 卡片头部标题区/自定义内容 */
  header?: React.ReactNode;
  /** 测试钩子 ID */
  dataTestid?: string;
  /**
   * 卡片阴影显示时机，支持一直显示、悬停显示、从不显示
   * 默认值：`'never'`
   */
  shadow?: 'always' | 'hover' | 'never';
  /** 外层定位容器样式，仅作用于 ProCard wrapper */
  wrapperStyle?: React.CSSProperties;
}

function resolveCardStyle(
  shadow: ProCardProps['shadow'],
  style?: React.CSSProperties,
): React.CSSProperties {
  if (shadow === 'never') {
    return { boxShadow: 'none', ...style };
  }

  if (shadow === 'always') {
    return { boxShadow: 'var(--cvicse-card-shadow, 0 2px 8px rgba(0, 0, 0, 0.15))', ...style };
  }

  return style ?? {};
}

export const ProCard = React.forwardRef<HTMLDivElement, ProCardProps>(
  (
    {
      showActions = false,
      actions = [],
      header,
      dataTestid,
      shadow = 'never',
      bodyStyle,
      styles,
      style,
      wrapperStyle,
      className,
      children,
      hoverable,
      ...rest
    },
    ref,
  ) => {
    const { styles: s, cx } = useStyles();
    const scope = dataTestid ?? 'pro-card';
    const shouldShowActions = showActions && actions.length > 0;
    const resolvedHoverable = hoverable !== undefined ? hoverable : shadow === 'hover';
    const mergedCardStyles = bodyStyle
      ? { ...styles, body: { ...(styles?.body ?? {}), ...bodyStyle } }
      : styles;

    const menu = {
      items: actions.map((action, index) => {
        const content = action.render ? action.render(action) : action.label;
        return {
          key: index,
          label: <span data-testid={createTestId(scope, `dropdown-item-${index}`)}>{content}</span>,
          onClick: action.onClick,
        };
      }),
    };

    return (
      <div
        ref={ref}
        className={cx('cvicse-pro-card-wrapper', s.hoverCardWrapper)}
        style={wrapperStyle}
        data-testid={createTestId(scope, 'card')}
      >
        {shouldShowActions ? (
          <div className={s.cardActions}>
            <Dropdown menu={menu} trigger={['click']} destroyOnHidden>
              <ProButton
                type="text"
                size="small"
                className={s.actionTrigger}
                icon={<MoreOutlined />}
                dataTestid={createTestId(scope, 'dropdown-trigger')}
              />
            </Dropdown>
          </div>
        ) : null}

        <Card
          {...rest}
          title={header}
          className={cx('cvicse-pro-card', s.card, className)}
          hoverable={resolvedHoverable}
          styles={mergedCardStyles}
          style={resolveCardStyle(shadow, style)}
        >
          {children}
        </Card>
      </div>
    );
  },
);

ProCard.displayName = 'ProCard';
