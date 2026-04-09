import type { NamePath } from 'antd/es/form/interface';

export type NormalizedNamePath = Array<string | number>;

export function normalizeNamePath(namePath: NamePath | undefined | null): NormalizedNamePath {
  if (namePath === undefined || namePath === null) {
    return [];
  }

  return Array.isArray(namePath) ? [...namePath] : [namePath];
}

export function concatNamePaths(
  ...namePaths: Array<NamePath | undefined | null>
): NormalizedNamePath {
  const merged: NormalizedNamePath = [];

  namePaths.forEach((namePath) => {
    merged.push(...normalizeNamePath(namePath));
  });

  return merged;
}

export function serializeNamePath(namePath: NamePath | undefined | null): string {
  return normalizeNamePath(namePath)
    .map((segment) => `${typeof segment}:${String(segment)}`)
    .join('|');
}

export function getValueAtNamePath(value: unknown, namePath: NamePath | undefined | null): unknown {
  const normalizedNamePath = normalizeNamePath(namePath);
  if (normalizedNamePath.length === 0) {
    return value;
  }

  let currentValue = value;

  for (const segment of normalizedNamePath) {
    if (currentValue === null || currentValue === undefined) {
      return undefined;
    }

    if (typeof currentValue !== 'object') {
      return undefined;
    }

    currentValue = (currentValue as Record<string | number, unknown>)[segment];
  }

  return currentValue;
}

export function hasValueAtNamePath(value: unknown, namePath: NamePath | undefined | null): boolean {
  const normalizedNamePath = normalizeNamePath(namePath);
  if (normalizedNamePath.length === 0) {
    return false;
  }

  let currentValue = value;

  for (const segment of normalizedNamePath) {
    if (currentValue === null || currentValue === undefined) {
      return false;
    }

    if (typeof currentValue !== 'object') {
      return false;
    }

    const valueRecord = currentValue as Record<string | number, unknown>;
    if (!Object.prototype.hasOwnProperty.call(valueRecord, segment)) {
      return false;
    }

    currentValue = valueRecord[segment];
  }

  return true;
}

export function createValueAtNamePath(
  namePath: NamePath | undefined | null,
  value: unknown,
): unknown {
  const normalizedNamePath = normalizeNamePath(namePath);
  if (normalizedNamePath.length === 0) {
    return value;
  }

  let currentValue = value;

  for (let index = normalizedNamePath.length - 1; index >= 0; index -= 1) {
    const segment = normalizedNamePath[index];
    const container = (typeof segment === 'number' ? [] : {}) as Record<string | number, unknown>;
    container[segment] = currentValue;
    currentValue = container;
  }

  return currentValue;
}
