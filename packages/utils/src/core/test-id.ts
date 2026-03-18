function normalizeSegment(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function randomId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeRouteIdentity(routeIdentity: string): string {
  const cleaned = routeIdentity.trim().replace(/^\/|\/$/g, '').replace(/\.html$/, '');
  return normalizeSegment(cleaned || 'unknown');
}

export function createTestId(scope: string, name: string): string {
  const normalizedScope = normalizeSegment(scope);
  const normalizedName = normalizeSegment(name);

  if (!normalizedScope || !normalizedName) {
    throw new Error('scope and name must be non-empty');
  }

  return `${normalizedScope}--${normalizedName}`;
}

export function testIdGenerator(idPrefix?: string): (suffix?: string) => string {
  const prefix = idPrefix || randomId();
  return (suffix?: string): string => `${prefix}-${suffix || randomId()}`;
}

export function addRoutePrefix(routeIdentity: string, idPrefix?: string): string {
  const normalizedRoute = normalizeRouteIdentity(routeIdentity);
  return `${normalizedRoute}-${idPrefix || randomId()}`;
}

export function useTestIdWithRoutePrefix(
  routeIdentity: string,
  idPrefix?: string,
): (suffix?: string) => string {
  return testIdGenerator(addRoutePrefix(routeIdentity, idPrefix));
}
