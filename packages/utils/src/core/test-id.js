function normalizeSegment(value) {
    return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
function randomId() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function normalizeRouteIdentity(routeIdentity) {
    const cleaned = routeIdentity.trim().replace(/^\/|\/$/g, '').replace(/\.html$/, '');
    return normalizeSegment(cleaned || 'unknown');
}
export function createTestId(scope, name) {
    const normalizedScope = normalizeSegment(scope);
    const normalizedName = normalizeSegment(name);
    if (!normalizedScope || !normalizedName) {
        throw new Error('scope and name must be non-empty');
    }
    return `${normalizedScope}--${normalizedName}`;
}
export function testIdGenerator(idPrefix) {
    const prefix = idPrefix || randomId();
    return (suffix) => `${prefix}-${suffix || randomId()}`;
}
export function addRoutePrefix(routeIdentity, idPrefix) {
    const normalizedRoute = normalizeRouteIdentity(routeIdentity);
    return `${normalizedRoute}-${idPrefix || randomId()}`;
}
export function useTestIdWithRoutePrefix(routeIdentity, idPrefix) {
    return testIdGenerator(addRoutePrefix(routeIdentity, idPrefix));
}
