import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { buildCoverageSlices } from '../../scripts/run-coverage-slices.mjs';

describe('coverage slice script', () => {
  it('isolates heavy component suites away from the base slice', () => {
    const srcRoot = path.resolve(__dirname, '..');
    const slices = buildCoverageSlices(srcRoot);
    const baseSlice = slices.find((slice) => slice.name === 'base');
    const proTableSlice = slices.find((slice) => slice.name === 'pro-table');
    const searchFormSlice = slices.find((slice) => slice.name === 'search-form');

    expect(baseSlice).toBeDefined();
    expect(baseSlice?.testTargets).not.toContain('src/pro-table/__tests__');
    expect(baseSlice?.testTargets).not.toContain('src/search-form/__tests__');
    expect(baseSlice?.coverageIncludes).not.toContain('src/pro-table/**/*.{ts,tsx}');
    expect(baseSlice?.coverageIncludes).not.toContain('src/search-form/**/*.{ts,tsx}');

    expect(proTableSlice?.testTargets).toEqual(['src/pro-table/__tests__']);
    expect(proTableSlice?.coverageIncludes).toEqual(['src/pro-table/**/*.{ts,tsx}']);

    expect(searchFormSlice?.testTargets).toEqual(['src/search-form/__tests__']);
    expect(searchFormSlice?.coverageIncludes).toEqual(['src/search-form/**/*.{ts,tsx}']);
  });
});
