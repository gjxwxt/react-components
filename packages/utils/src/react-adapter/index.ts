import { addRoutePrefix, testIdGenerator } from '../core/test-id.js';

export interface ReactRouteLike {
  pathname?: string;
  routeName?: string;
}

function normalizeSegment(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function resolveRouteIdentity(route: ReactRouteLike): string {
  const raw = route.routeName || route.pathname || 'unknown';
  const cleaned = String(raw)
    .replace(/^\/|\/$/g, '')
    .replace(/\.html$/, '');
  return normalizeSegment(cleaned || 'unknown');
}

export function routeToPrefix(route: ReactRouteLike, idPrefix?: string): string {
  return addRoutePrefix(resolveRouteIdentity(route), idPrefix);
}

export function createRouteScopedTestIdGenerator(
  route: ReactRouteLike,
  idPrefix?: string,
): (suffix?: string) => string {
  return testIdGenerator(routeToPrefix(route, idPrefix));
}
