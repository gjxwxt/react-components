import { addRoutePrefix, testIdGenerator } from '../core/test-id';
function normalizeSegment(value) {
    return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
export function resolveRouteIdentity(route) {
    const raw = route.routeName || route.pathname || 'unknown';
    const cleaned = String(raw).replace(/^\/|\/$/g, '').replace(/\.html$/, '');
    return normalizeSegment(cleaned || 'unknown');
}
export function routeToPrefix(route, idPrefix) {
    return addRoutePrefix(resolveRouteIdentity(route), idPrefix);
}
export function createRouteScopedTestIdGenerator(route, idPrefix) {
    return testIdGenerator(routeToPrefix(route, idPrefix));
}
