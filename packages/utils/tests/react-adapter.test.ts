import { describe, expect, it } from 'vitest';

import {
  createRouteScopedTestIdGenerator,
  resolveRouteIdentity,
  routeToPrefix,
} from '../src/react-adapter';

describe('react adapter route helpers', () => {
  it('resolves pathname as normalized identity', () => {
    expect(resolveRouteIdentity({ pathname: '/system/user/list' })).toBe('system-user-list');
  });

  it('resolves routeName with higher priority', () => {
    expect(resolveRouteIdentity({ pathname: '/fallback', routeName: 'UserCenter' })).toBe('usercenter');
  });

  it('creates route prefix and scoped generator', () => {
    expect(routeToPrefix({ pathname: '/asset/detail' }, 'toolbar')).toBe('asset-detail-toolbar');

    const gen = createRouteScopedTestIdGenerator({ pathname: '/asset/detail' }, 'toolbar');
    expect(gen('refresh')).toBe('asset-detail-toolbar-refresh');
  });
});
