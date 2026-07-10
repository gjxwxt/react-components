import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

const FORBIDDEN_PATTERNS = [
  { label: 'optional chaining', pattern: /\?\./ },
  { label: 'nullish coalescing', pattern: /\?\?/ },
  { label: 'require.extensions hook', pattern: /require\.extensions/ },
];

const collectJsFiles = (dir: string): string[] => {
  return readdirSync(dir).flatMap((entry) => {
    const entryPath = path.join(dir, entry);
    const stats = statSync(entryPath);

    if (stats.isDirectory()) {
      return collectJsFiles(entryPath);
    }

    return entryPath.endsWith('.js') ? [entryPath] : [];
  });
};

describe('artifact syntax smoke', () => {
  it('does not emit optional chaining or nullish coalescing into published js artifacts', () => {
    const packageRoot = path.resolve(__dirname, '..');
    const artifactFiles = [
      ...collectJsFiles(path.join(packageRoot, 'dist')),
      ...collectJsFiles(path.join(packageRoot, 'dist-cjs')),
    ];

    const failures: string[] = [];

    artifactFiles.forEach((filePath) => {
      const source = readFileSync(filePath, 'utf8');

      FORBIDDEN_PATTERNS.forEach(({ label, pattern }) => {
        if (pattern.test(source)) {
          failures.push(`${label}: ${path.relative(packageRoot, filePath)}`);
        }
      });
    });

    expect(failures).toEqual([]);
  });
});
