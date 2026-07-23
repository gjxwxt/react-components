import React from 'react';
import { CloseOutlined, GlobalOutlined } from '@ant-design/icons';
import { Dropdown } from 'antd';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';

import {
  HeaderTags,
  ProButton,
  ProConfigProvider,
  ProNavigation,
  SideBar,
} from '@cvicse/react-components';
import { useAppContext } from '../app/providers';
import { getAccessibleRoutes, getDefaultRoutePath } from '../app/router';
import { templateAppConfig } from '../app/config';
import type { AppThemeKey } from '../app/session';
import { AccountCenterDialog } from '../components/account-center-dialog';

import { useShellContextSync } from './hooks/use-shell-context-sync';
import { useShellTabs } from './hooks/use-shell-tabs';
import { useShellSidebarModel } from './hooks/use-shell-sidebar-model';

const isAppThemeKey = (value: string): value is AppThemeKey =>
  value === 'brand' || value === 'light' || value === 'dark';

export const AppShell: React.FC = () => {
  const {
    collapsed,
    locale,
    logout,
    session,
    setCollapsed,
    setLocale,
    setThemeKey,
    t,
    themeKey,
    updateSession,
  } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [accountDialogOpen, setAccountDialogOpen] = React.useState(false);

  // 1. 服务端导航与壳层上下文同步
  useShellContextSync(session, updateSession, t);

  const accessibleRoutes = React.useMemo(() => {
    return getAccessibleRoutes(session);
  }, [session]);

  const defaultTabPath = getDefaultRoutePath(accessibleRoutes);

  const currentRouteCandidate = accessibleRoutes.find((route) => route.path === location.pathname);

  // 2. 页签历史与持久化
  const { visitedPaths, setVisitedPaths } = useShellTabs(
    accessibleRoutes,
    defaultTabPath,
    currentRouteCandidate?.path,
  );

  // 3. 侧边栏与菜单数据模型
  const {
    currentRoute,
    currentPageLabel,
    headerTagRoutes,
    mergedCollapsed,
    sidebarItems,
    sidebarOpenKeys,
    sidebarThemeStyle,
    setSidebarOpenKeys,
  } = useShellSidebarModel({
    accessibleRoutes,
    collapsed,
    defaultTabPath,
    locationPathname: location.pathname,
    session,
    t,
    themeKey,
    visitedPaths,
  });

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <ProConfigProvider locale={locale} themeKey="light">
      <div className="template-shell">
        <aside className="template-shell__sidebar">
          <SideBar
            className="template-sidebar"
            items={sidebarItems}
            selectedKey={currentRoute?.path}
            collapsed={mergedCollapsed}
            openKeys={mergedCollapsed ? [] : sidebarOpenKeys}
            onSelect={(path) => navigate(path)}
            onOpenChange={setSidebarOpenKeys}
            onCollapsedChange={setCollapsed}
            width={240}
            collapsedWidth={76}
            title={t.shellBrandTitle}
            icon={
              <img
                className="template-sidebar__brand-logo"
                src={templateAppConfig.branding.shellLogoSrc}
                alt={templateAppConfig.branding.shellLogoAlt}
              />
            }
            dataTestid="template-sidebar"
            dimensions={{
              borderRadius: 0,
              headerMinHeight: 56,
              headerPaddingBlock: 0,
              headerPaddingInlineStart: 18,
              headerPaddingInlineEnd: 14,
              headerCollapsedPaddingInlineEnd: 0,
              headerContentGap: 10,
              menuPaddingBlock: 0,
              menuItemHeight: 44,
              subMenuItemHeight: 40,
              menuItemBorderRadius: 10,
              menuIconGap: 10,
              headerIconWidth: templateAppConfig.branding.shellLogoWidth,
              headerIconHeight: templateAppConfig.branding.shellLogoHeight,
              collapsedIconWidth: templateAppConfig.branding.shellCollapsedLogoWidth,
              collapsedIconHeight: templateAppConfig.branding.shellCollapsedLogoHeight,
              titleFontSize: 15,
              footerPaddingInlineStart: 20,
              footerToggleSize: 36,
              footerToggleMinHeight: 36,
              footerToggleBorderRadius: 10,
            }}
            style={sidebarThemeStyle}
          />
        </aside>

        <div className="template-shell__main">
          <header className="template-shell__header">
            <ProNavigation
              leftContent={
                <div className="template-navigation__context">
                  <span className="template-navigation__label">{t.shell.currentLocation}</span>
                  <span className="template-navigation__slash">/</span>
                  <span className="template-navigation__value">{currentPageLabel}</span>
                </div>
              }
              showMenu={false}
              headerBgColor="#ffffff"
              currentThemeKey={themeKey}
              actions={[
                {
                  key: 'refresh',
                  type: 'refresh',
                  onClick: () => {
                    window.location.reload();
                  },
                },
                { key: 'fullScreen', type: 'fullScreen' },
                { key: 'theme', type: 'theme' },
              ]}
              themeOptions={[
                { key: 'brand', label: t.themeLabels.brand },
                { key: 'light', label: t.themeLabels.light },
                { key: 'dark', label: t.themeLabels.dark },
              ]}
              onThemeChange={(nextTheme) => {
                if (isAppThemeKey(nextTheme)) {
                  setThemeKey(nextTheme);
                }
              }}
              user={{
                name: `${session.displayName} / ${t.roleLabels[session.role]}`,
                menuItems: [
                  { key: 'account-center', label: t.accountCenter },
                  { key: 'logout', label: t.logout, danger: true },
                ],
                onMenuClick: (key) => {
                  if (key === 'account-center') {
                    setAccountDialogOpen(true);
                    return;
                  }

                  if (key === 'logout') {
                    logout();
                    navigate('/login');
                  }
                },
              }}
              rightExtra={
                templateAppConfig.features.enableLocaleSwitch ? (
                  <Dropdown
                    menu={{
                      items: [
                        { key: 'zh-CN', label: '🇨🇳 中文' },
                        { key: 'en-US', label: '🇺🇸 English' },
                      ],
                      onClick: ({ key }) => {
                        setLocale(key as typeof locale);
                      },
                      selectedKeys: [locale],
                    }}
                    trigger={['click']}
                    placement="bottomRight"
                  >
                    <ProButton type="text" size="small" icon={<GlobalOutlined />}>
                      {locale}
                    </ProButton>
                  </Dropdown>
                ) : null
              }
            />

            <div className="template-shell__tabs">
              <HeaderTags
                className="template-shell__header-tags"
                routes={headerTagRoutes}
                activePath={currentRoute?.path}
                overflowMode="buttons"
                defaultActivePath={defaultTabPath}
                onTabClick={(path) => {
                  navigate(path);
                }}
                onRoutesChange={(nextRoutes) => {
                  setVisitedPaths(nextRoutes.map((route) => route.path));
                }}
                showCloseButtonAlways={false}
                enableContextMenu
                tabMaxWidth={180}
                renderMore={({ closeByCommand, defaultNode }) => {
                  return (
                    <div className="template-shell__tabs-more">
                      {defaultNode}
                      <ProButton
                        type="text"
                        size="small"
                        icon={<CloseOutlined />}
                        onClick={() => closeByCommand('closeOtherTabs')}
                      >
                        {t.shell.closeOthers}
                      </ProButton>
                    </div>
                  );
                }}
              />
            </div>
          </header>

          <main className="template-shell__content">
            <div className="template-shell__content-inner">
              <Outlet />
            </div>
          </main>

          <footer className="template-shell__footer">{t.shell.footer}</footer>
        </div>
      </div>
      <AccountCenterDialog
        open={accountDialogOpen}
        session={session}
        onClose={() => setAccountDialogOpen(false)}
      />
    </ProConfigProvider>
  );
};
