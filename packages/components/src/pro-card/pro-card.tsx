import React from 'react';
import { Card, Dropdown } from 'antd';
import { MoreOutlined } from '@ant-design/icons';
import type { CardProps } from 'antd';

import { createTestId } from '@cvicse/react-utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

export interface CardAction {
  /** 操作项显示的文案 */
  label: string;
  /** 点击触发回传的唯一指令标识 */
  command: string;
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
  /** 下拉菜单操作项被点击时的回调 */
  onActionClick?: (command: string) => void;
  /** 卡片阴影显示时机，支持一直显示、悬停显示、从不显示 */
  shadow?: 'always' | 'hover' | 'never';
}

function resolveCardStyle(
  shadow: ProCardProps['shadow'],
  style?: React.CSSProperties,
): React.CSSProperties {
  if (shadow === 'never') {
    return { boxShadow: 'none', ...style };
  }

  if (shadow === 'always') {
    return { boxShadow: '0 2px 8px rgba(0,0,0,0.15)', ...style };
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
      onActionClick,
      shadow = 'hover',
      bodyStyle = { padding: '16px' },
      styles,
      style,
      children,
      ...rest
    },
    ref,
  ) => {
    const { styles: s } = useStyles();
    const scope = dataTestid ?? 'pro-card';
    const shouldShowActions = showActions && actions.length > 0;

    const menu = {
      items: actions.map((action, index) => ({
        key: action.command,
        label: (
          <span data-testid={createTestId(scope, `dropdown-item-${index}`)}>{action.label}</span>
        ),
      })),
      onClick: ({ key }: { key: string }) => onActionClick?.(key),
    };

    return (
      <div ref={ref} className={s.hoverCardWrapper} data-testid={createTestId(scope, 'card')}>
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
          styles={{ ...styles, body: { ...(styles?.body ?? {}), ...bodyStyle } }}
          style={resolveCardStyle(shadow, style)}
        >
          {children}
        </Card>
      </div>
    );
  },
);

ProCard.displayName = 'ProCard';
