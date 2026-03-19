import React from 'react';
import { Menu } from 'antd';
import type { MenuProps } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';

import { createTestId } from '@cvicse/utils';
import { ProButton } from '../pro-button';
import { useStyles } from './style';

export interface SideBarProps {
  title?: React.ReactNode;
  icon?: React.ReactNode;
  items: NonNullable<MenuProps['items']>;
  menuProps?: Omit<MenuProps, 'items' | 'selectedKeys' | 'onSelect' | 'inlineCollapsed' | 'mode'>;
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelect?: (key: string) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  headerRender?: (params: { collapsed: boolean }) => React.ReactNode;
  footerRender?: (params: { collapsed: boolean; toggle: () => void }) => React.ReactNode;
  width?: number;
  collapsedWidth?: number;
  menuBackgroundColor?: string;
  dataTestid?: string;
  'data-testid'?: string;
  className?: string;
}

export const SideBar: React.FC<SideBarProps> = ({
  title = '导航',
  icon,
  items,
  menuProps,
  selectedKey,
  defaultSelectedKey,
  onSelect,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  headerRender,
  footerRender,
  width = 220,
  collapsedWidth,
  menuBackgroundColor = '#ffffff',
  dataTestid,
  'data-testid': explicitTestId,
  className,
}) => {
  const { styles, cx } = useStyles();
  const testId = explicitTestId ?? createTestId(dataTestid ?? 'side-bar', 'container');
  const isCollapsedControlled = typeof collapsed === 'boolean';
  const [innerCollapsed, setInnerCollapsed] = React.useState(defaultCollapsed);
  const [innerSelectedKey, setInnerSelectedKey] = React.useState(defaultSelectedKey ?? String(items[0]?.key ?? ''));

  const mergedCollapsed = isCollapsedControlled ? collapsed : innerCollapsed;
  const isSelectedControlled = typeof selectedKey === 'string';
  const mergedSelectedKeys = [isSelectedControlled ? selectedKey : innerSelectedKey].filter(Boolean);
  const headerTestId = createTestId(dataTestid ?? 'side-bar', 'header');
  const titleTestId = createTestId(dataTestid ?? 'side-bar', 'title');
  const menuTestId = createTestId(dataTestid ?? 'side-bar', 'menu');
  const footerTestId = createTestId(dataTestid ?? 'side-bar', 'footer');
  const mergedCollapsedWidth = collapsedWidth ?? 81.6;

  const handleToggle = () => {
    const next = !mergedCollapsed;
    if (!isCollapsedControlled) {
      setInnerCollapsed(next);
    }
    onCollapsedChange?.(next);
  };

  const handleMenuSelect: MenuProps['onSelect'] = ({ key }) => {
    const nextKey = String(key);
    if (!isSelectedControlled) {
      setInnerSelectedKey(nextKey);
    }
    onSelect?.(nextKey);
  };

  return (
    <aside
      className={cx(styles.root, className, mergedCollapsed && 'is-collapsed')}
      data-testid={testId}
      data-collapsed={mergedCollapsed ? 'true' : 'false'}
      style={{ width: mergedCollapsed ? mergedCollapsedWidth : width, backgroundColor: menuBackgroundColor }}
    >
      <div className={cx(styles.header, mergedCollapsed && styles.headerCollapsed)} data-testid={headerTestId}>
        {headerRender ? (
          headerRender({ collapsed: mergedCollapsed })
        ) : (
          <div className={cx(styles.headerInner, mergedCollapsed && styles.headerInnerCollapsed)}>
            {icon ? <span className={styles.headerIcon}>{icon}</span> : null}
            <h4
              className={cx(styles.title, mergedCollapsed && styles.titleCollapsed)}
              aria-hidden={mergedCollapsed}
              data-testid={titleTestId}
            >
              {title}
            </h4>
          </div>
        )}
      </div>

      <div className={cx(styles.menuWrap, mergedCollapsed && styles.menuWrapCollapsed)} data-testid={menuTestId}>
        <Menu
          mode="inline"
          inlineCollapsed={mergedCollapsed}
          items={items}
          selectedKeys={mergedSelectedKeys}
          onSelect={handleMenuSelect}
          style={{ backgroundColor: menuBackgroundColor, borderInlineEnd: 'none' }}
          {...menuProps}
        />
      </div>

      <div className={cx(styles.footer, mergedCollapsed && styles.footerCollapsed)} data-testid={footerTestId}>
        {footerRender ? (
          footerRender({ collapsed: mergedCollapsed, toggle: handleToggle })
        ) : (
          <ProButton
            type="text"
            size="small"
            className={styles.footerToggle}
            onClick={handleToggle}
            aria-label={mergedCollapsed ? '展开侧栏' : '收起侧栏'}
            icon={mergedCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            dataTestid={createTestId(dataTestid ?? 'side-bar', 'toggle')}
          >
          </ProButton>
        )}
      </div>
    </aside>
  );
};
