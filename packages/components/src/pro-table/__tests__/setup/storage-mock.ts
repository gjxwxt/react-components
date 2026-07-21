/**
 * 共享 localStorage mock
 * 在每个 pro-table 测试文件顶部 import，替代重复的 beforeAll/afterAll 块。
 */
import { afterAll, afterEach, beforeAll } from 'vitest';
import { cleanup } from '@testing-library/react';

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

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});
