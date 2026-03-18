import React from 'react';
import { Card, Dropdown } from 'antd';
import { MoreOutlined } from '@ant-design/icons';
import type { CardProps } from 'antd';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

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
  const { styles: s } = useStyles();
  const scope = dataTestid ?? 'pro-card';

  const menu = {
    items: actions.map((action, index) => ({
      key: action.command,
      label: <span data-testid={createTestId(scope, `dropdown-item-${index}`)}>{action.label}</span>,
    })),
    onClick: ({ key }: { key: string }) => onActionClick?.(key),
  };

  return (
    <div className={s.hoverCardWrapper}>
      {showActions ? (
        <div className={s.cardActions}>
          <Dropdown menu={menu} trigger={['click']} destroyOnHidden>
            <ProButton
              type="text"
              size="small"
              className={s.actionTrigger}
              icon={<MoreOutlined />}
              data-testid={createTestId(scope, 'dropdown-trigger')}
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
};
