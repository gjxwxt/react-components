import { afterEach, describe, expect, it, vi } from 'vitest';

import { safeParseJson, hexToRgba } from '../src';

describe('format helpers', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('safeParseJson returns parsed object', () => {
    expect(safeParseJson('{"ok":true}', {})).toEqual({ ok: true });
  });

  it('safeParseJson returns fallback on invalid json', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(safeParseJson('not-json', { ok: false })).toEqual({ ok: false });
  });

  it('hexToRgba converts hex to rgba string', () => {
    expect(hexToRgba('#ff0000', 0.5)).toBe('rgba(255, 0, 0, 0.5)');
  });
});
