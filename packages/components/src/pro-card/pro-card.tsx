import React from 'react';
import { Card, Dropdown } from 'antd';
import { MoreOutlined } from '@ant-design/icons';
import type { CardProps } from 'antd';

import { createTestId } from '@cvicse/utils';

export interface CardAction {
  label: string;
  command: string;
}

export interface ProCardProps extends Omit<CardProps, 'actions' | 'title'> {
  showActions?: boolean;
  actions?: CardAction[];
  header?: React.ReactNode;
  dataTestid?: string;
  onActionClick?: (command: string) => void;
  shadow?: 'always' | 'hover' | 'never';
}

function resolveCardStyle(shadow: ProCardProps['shadow'], style?: React.CSSProperties): React.CSSProperties {
  if (shadow === 'never') {
    return { boxShadow: 'none', ...style };
  }

  if (shadow === 'always') {
    return { boxShadow: '0 2px 8px rgba(0,0,0,0.15)', ...style };
  }

  return style ?? {};
}

export const ProCard: React.FC<ProCardProps> = ({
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
}) => {
  const scope = dataTestid ?? 'pro-card';

  const menu = {
    items: actions.map((action, index) => ({
      key: action.command,
      label: <span data-testid={createTestId(scope, `dropdown-item-${index}`)}>{action.label}</span>,
    })),
    onClick: ({ key }: { key: string }) => onActionClick?.(key),
  };

  return (
    <div className="hover-card-wrapper">
      {showActions ? (
        <div className="card-actions">
          <Dropdown menu={menu} trigger={['click']} destroyOnHidden>
            <button
              type="button"
              className="action-trigger"
              data-testid={createTestId(scope, 'dropdown-trigger')}
            >
              <MoreOutlined />
            </button>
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
};


