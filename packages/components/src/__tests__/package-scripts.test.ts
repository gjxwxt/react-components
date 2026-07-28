import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

describe('package scripts', () => {
  it('keeps default unit-test scripts scoped to src tests', () => {
    const packageJsonPath = path.resolve(__dirname, '../../package.json');
    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8')) as {
      scripts?: Record<string, string>;
    };

    expect(packageJson.scripts?.test).toContain('vitest run --environment jsdom src');
    expect(packageJson.scripts?.['test:coverage']).toContain('run-coverage-slices.mjs');
    expect(packageJson.scripts?.['test:watch']).toContain('vitest --environment jsdom src');
  });
});
