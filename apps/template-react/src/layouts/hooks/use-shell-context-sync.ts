import React from 'react';
import { message } from 'antd';
import { getCurrentShellContext } from '../../api';
import { ApiError } from '../../api/core';
import { templateAppConfig } from '../../app/config';
import type { AppSession } from '../../app/session';
import type { AppText } from '../../app/i18n';

export const useShellContextSync = (
  session: AppSession | null,
  updateSession: (patch: Partial<AppSession>) => void,
  t: AppText,
) => {
  const contextHydrationRef = React.useRef<string>('');
  const useServerNavigation = templateAppConfig.features.navigationMode === 'server';

  React.useEffect(() => {
    if (!session) {
      contextHydrationRef.current = '';
      return;
    }

    if (!useServerNavigation) {
      return;
    }

    const hydrationKey = `${session.loginName}:${session.token}`;

    if (contextHydrationRef.current === hydrationKey) {
      return;
    }

    contextHydrationRef.current = hydrationKey;
    let cancelled = false;

    void (async () => {
      try {
        const nextContext = await getCurrentShellContext();

        if (cancelled) {
          return;
        }

        updateSession({
          allowedRouteIds: nextContext.allowedRouteIds,
          department: nextContext.department,
          displayName: nextContext.displayName,
          email: nextContext.email,
          navigationGroups: nextContext.navigationGroups,
          permissionCodes: nextContext.permissionCodes,
          phone: nextContext.phone,
          role: nextContext.role,
        });
      } catch (error) {
        if (cancelled) {
          return;
        }

        contextHydrationRef.current = '';

        if (!(error instanceof ApiError && error.status === 401)) {
          message.warning(t.shell.navigationSyncFailed);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [session, t.shell.navigationSyncFailed, updateSession, useServerNavigation]);
};
