import { templateAppConfig } from './config';
import type { AppSession } from './session';

export const hasPermissionCode = (
  session: Pick<AppSession, 'permissionCodes'> | null | undefined,
  permissionCode?: string | null,
) => {
  const mode = templateAppConfig.permissions.mode;

  if (mode === 'off') {
    return true;
  }

  if (!permissionCode) {
    return true;
  }

  if (!session?.permissionCodes) {
    return mode === 'permissive';
  }

  return session.permissionCodes.includes(permissionCode);
};
