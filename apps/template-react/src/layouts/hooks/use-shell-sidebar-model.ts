import React from 'react';
import type { MenuProps } from 'antd';
import { type HeaderTagRoute, proThemePresets } from '@cvicse/react-components';
import {
  appSidebarGroups,
  appRoutes,
  getRouteLabel,
  type AppRouteDefinition,
} from '../../app/router';
import { templateAppConfig } from '../../app/config';
import type { AppSession, AppThemeKey } from '../../app/session';
import type { AppText } from '../../app/i18n';

const isDefined = <T>(value: T | null | undefined): value is T => value != null;

const buildSidebarStyle = (themeKey: AppThemeKey): React.CSSProperties => {
  const presetVariables = proThemePresets[themeKey]?.cssVariables || {};
  const sidebarVariables = Object.entries(presetVariables).reduce<Record<string, string>>(
    (accumulator, [name, value]) => {
      if (!name.startsWith('--cvicse-theme-sidebar-')) {
        return accumulator;
      }

      accumulator[name] = String(value);
      return accumulator;
    },
    {},
  );

  return {
    ...sidebarVariables,
    height: '100%',
    background:
      sidebarVariables['--cvicse-theme-sidebar-bg'] ||
      (themeKey === 'dark' ? '#0c2445' : themeKey === 'brand' ? '#1171ff' : '#ffffff'),
  } as React.CSSProperties;
};

export const useShellSidebarModel = ({
  accessibleRoutes,
  collapsed,
  defaultTabPath,
  locationPathname,
  session,
  t,
  themeKey,
  visitedPaths,
}: {
  accessibleRoutes: AppRouteDefinition[];
  collapsed: boolean;
  defaultTabPath: string;
  locationPathname: string;
  session: AppSession | null;
  t: AppText;
  themeKey: AppThemeKey;
  visitedPaths: string[];
}) => {
  const [sidebarOpenKeys, setSidebarOpenKeys] = React.useState<string[]>([]);
  const [isCompact, setIsCompact] = React.useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.innerWidth <= 960;
  });

  const useServerNavigation = templateAppConfig.features.navigationMode === 'server';

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const syncCompact = () => {
      setIsCompact(window.innerWidth <= 960);
    };

    syncCompact();
    window.addEventListener('resize', syncCompact);

    return () => {
      window.removeEventListener('resize', syncCompact);
    };
  }, []);

  const serverRouteGroupKeyMap = React.useMemo(() => {
    const groupKeyMap = new Map<string, string>();

    session?.navigationGroups?.forEach((group) => {
      group.routeIds.forEach((routeId) => {
        groupKeyMap.set(routeId, group.key);
      });
    });

    return groupKeyMap;
  }, [session?.navigationGroups]);

  const serverRouteLabelMap = React.useMemo(() => {
    const labelMap = new Map<string, string>();

    session?.navigationGroups?.forEach((group) => {
      group.items?.forEach((item) => {
        if (item.label) {
          labelMap.set(item.routeId, item.label);
        }
      });
    });

    return labelMap;
  }, [session?.navigationGroups]);

  const resolveRouteDisplayLabel = React.useCallback(
    (route: AppRouteDefinition) => {
      return serverRouteLabelMap.get(route.id) ?? getRouteLabel(route, t);
    },
    [serverRouteLabelMap, t],
  );

  const currentRoute =
    accessibleRoutes.find((route) => route.path === locationPathname) ??
    appRoutes.find((route) => route.path === locationPathname);

  const currentGroup =
    (currentRoute ? serverRouteGroupKeyMap.get(currentRoute.id) : undefined) ??
    currentRoute?.sidebarGroup ??
    'groupWorkbench';
  const mergedCollapsed = collapsed || isCompact;
  const currentPageLabel = currentRoute ? resolveRouteDisplayLabel(currentRoute) : t.menuDashboard;
  const sidebarThemeStyle = React.useMemo(() => buildSidebarStyle(themeKey), [themeKey]);

  React.useEffect(() => {
    if (mergedCollapsed) {
      return;
    }

    setSidebarOpenKeys((currentKeys) => {
      return currentKeys.includes(currentGroup) ? currentKeys : [...currentKeys, currentGroup];
    });
  }, [currentGroup, mergedCollapsed]);

  const sidebarItems = React.useMemo(() => {
    const groupLabelMap = new Map<string, string>(
      appSidebarGroups.map((group) => [group.key, String(t[group.labelKey])] as const),
    );

    if (useServerNavigation && session?.navigationGroups && session.navigationGroups.length > 0) {
      return session.navigationGroups
        .map((group) => {
          const groupItems: Array<{ label?: string; routeId: string }> =
            group.items ?? group.routeIds.map((routeId) => ({ routeId }));
          const routes = groupItems
            .map((item) => {
              const route = accessibleRoutes.find((candidate) => candidate.id === item.routeId);

              if (!route) {
                return null;
              }

              return {
                key: route.path,
                icon: route.icon,
                label: item.label ?? resolveRouteDisplayLabel(route),
              };
            })
            .filter(isDefined);

          if (routes.length === 0) {
            return null;
          }

          return {
            key: group.key,
            icon: routes[0].icon,
            label: group.label ?? groupLabelMap.get(group.key) ?? group.key,
            children: routes,
          };
        })
        .filter(isDefined) as NonNullable<MenuProps['items']>;
    }

    return appSidebarGroups
      .map((group) => {
        const routes = accessibleRoutes.filter((route) => route.sidebarGroup === group.key);
        if (routes.length === 0) {
          return null;
        }

        return {
          key: group.key,
          icon: routes[0].icon,
          label: String(t[group.labelKey]),
          children: routes.map((route) => ({
            key: route.path,
            icon: route.icon,
            label: resolveRouteDisplayLabel(route),
          })),
        };
      })
      .filter(isDefined) as NonNullable<MenuProps['items']>;
  }, [
    accessibleRoutes,
    resolveRouteDisplayLabel,
    session?.navigationGroups,
    t,
    useServerNavigation,
  ]);

  const headerTagRoutes = visitedPaths
    .map((path) => {
      const targetRoute =
        accessibleRoutes.find((route) => route.path === path) ??
        appRoutes.find((route) => route.path === path);

      if (!targetRoute) {
        return null;
      }

      return {
        path: targetRoute.path,
        title: resolveRouteDisplayLabel(targetRoute),
        icon: targetRoute.icon,
        affix: targetRoute.path === defaultTabPath,
      } satisfies HeaderTagRoute;
    })
    .filter(isDefined);

  return {
    currentRoute,
    currentPageLabel,
    headerTagRoutes,
    mergedCollapsed,
    sidebarItems,
    sidebarOpenKeys,
    sidebarThemeStyle,
    setSidebarOpenKeys,
  };
};
