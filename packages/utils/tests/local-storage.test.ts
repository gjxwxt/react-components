import { beforeEach, describe, expect, it } from 'vitest';

import {
  setLocalStorageItem,
  getLocalStorageItem,
  removeLocalStorageItem,
  clearLocalStorageByNamespace,
} from '../src';

describe('localStorage helpers', () => {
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
