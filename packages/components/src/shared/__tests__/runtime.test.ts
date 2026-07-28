import { describe, expect, it, vi } from 'vitest';

import {
  cancelScheduledFrame,
  getComputedStyleSafe,
  getResizeObserverConstructor,
  safeGetStorageItem,
  safeSetStorageItem,
  scheduleFrame,
  toggleFullscreenSafe,
} from '../runtime.js';

describe('runtime helpers', () => {
  it('reads storage safely and falls back to null when access throws', () => {
    expect(
      safeGetStorageItem('columns', {
        window: {
          localStorage: {
            getItem: () => {
              throw new Error('blocked');
            },
          },
        },
      }),
    ).toBeNull();

    expect(
      safeGetStorageItem('columns', {
        window: {
          localStorage: {
            getItem: () => '["name"]',
          },
        },
      }),
    ).toBe('["name"]');
  });

  it('writes storage safely and reports whether persistence succeeded', () => {
    expect(
      safeSetStorageItem('columns', '["name"]', {
        window: {
          localStorage: {
            setItem: () => {
              throw new Error('blocked');
            },
          },
        },
      }),
    ).toBe(false);

    const setItem = vi.fn();
    expect(
      safeSetStorageItem('columns', '["name"]', {
        window: {
          localStorage: { setItem },
        },
      }),
    ).toBe(true);
    expect(setItem).toHaveBeenCalledWith('columns', '["name"]');
  });

  it('falls back to timeout scheduling when requestAnimationFrame is unavailable', () => {
    const timeoutId = 99;
    const setTimeout = vi.fn(() => timeoutId);
    const callback = vi.fn();

    const handle = scheduleFrame(callback, {
      window: {
        setTimeout,
      },
    });

    expect(handle.strategy).toBe('timeout');
    expect(handle.id).toBe(timeoutId);
    expect(setTimeout).toHaveBeenCalledWith(callback, 16);
  });

  it('cancels timeout-based scheduled handles safely', () => {
    const clearTimeout = vi.fn();

    cancelScheduledFrame(
      { id: 12, strategy: 'timeout' },
      {
        window: {
          clearTimeout,
        },
      },
    );

    expect(clearTimeout).toHaveBeenCalledWith(12);
  });

  it('returns null when getComputedStyle is unavailable', () => {
    expect(
      getComputedStyleSafe({ ownerDocument: { defaultView: null } } as Element, {
        window: undefined,
      }),
    ).toBeNull();
  });

  it('exposes ResizeObserver constructor only when supported', () => {
    const ResizeObserver = vi.fn();
    expect(getResizeObserverConstructor({ window: { ResizeObserver } })).toBe(ResizeObserver);
    expect(getResizeObserverConstructor({ window: {} })).toBeNull();
  });

  it('toggles fullscreen safely when APIs are missing', async () => {
    await expect(toggleFullscreenSafe({ document: {} })).resolves.toBe(false);

    const requestFullscreen = vi.fn(() => Promise.resolve());
    await expect(
      toggleFullscreenSafe({
        document: {
          documentElement: { requestFullscreen },
          fullscreenElement: null,
        },
      }),
    ).resolves.toBe(true);
    expect(requestFullscreen).toHaveBeenCalledTimes(1);
  });
});
