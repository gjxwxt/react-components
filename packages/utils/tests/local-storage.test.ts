import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import {
  setLocalStorageItem,
  getLocalStorageItem,
  removeLocalStorageItem,
  clearLocalStorageByNamespace,
} from '../src';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(String(key), String(value));
    },
  } as Storage;
}

const originalWindowStorage = window.localStorage;
const originalGlobalStorage = globalThis.localStorage;

describe('localStorage helpers', () => {
  beforeAll(() => {
    const hasStorageMethods =
      typeof window.localStorage?.clear === 'function' &&
      typeof window.localStorage?.setItem === 'function' &&
      typeof window.localStorage?.getItem === 'function' &&
      typeof window.localStorage?.removeItem === 'function';

    if (!hasStorageMethods) {
      const memoryStorage = createMemoryStorage();
      Object.defineProperty(window, 'localStorage', {
        value: memoryStorage,
        configurable: true,
      });
      Object.defineProperty(globalThis, 'localStorage', {
        value: memoryStorage,
        configurable: true,
      });
    }
  });

  afterAll(() => {
    Object.defineProperty(window, 'localStorage', {
      value: originalWindowStorage,
      configurable: true,
    });
    Object.defineProperty(globalThis, 'localStorage', {
      value: originalGlobalStorage,
      configurable: true,
    });
  });

  beforeEach(() => {
    window.localStorage.clear();
  });

  it('sets and gets value with namespace', () => {
    setLocalStorageItem('config', { theme: 'dark' }, 'app');
    expect(getLocalStorageItem('config', 'app')).toEqual({ theme: 'dark' });
  });

  it('removes namespaced key', () => {
    setLocalStorageItem('token', 'abc', 'app');
    removeLocalStorageItem('token', 'app');
    expect(getLocalStorageItem('token', 'app')).toBeNull();
  });

  it('clears namespace only', () => {
    setLocalStorageItem('a', 1, 'app');
    setLocalStorageItem('b', 2, 'other');
    clearLocalStorageByNamespace('app');

    expect(getLocalStorageItem('a', 'app')).toBeNull();
    expect(getLocalStorageItem('b', 'other')).toBe(2);
  });
});
