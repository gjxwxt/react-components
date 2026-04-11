import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

const scriptPath = path.resolve(__dirname, '../../scripts/generate-component.mjs');
const tempDirs: string[] = [];

function createWorkspace() {
  const tempDir = mkdtempSync(path.join(os.tmpdir(), 'cvicse-gen-component-'));
  mkdirSync(path.join(tempDir, 'src'), { recursive: true });
  mkdirSync(path.join(tempDir, 'stories'), { recursive: true });
  writeFileSync(path.join(tempDir, 'src', 'index.ts'), '', 'utf8');
  tempDirs.push(tempDir);
  return tempDir;
}

function runGenerator(cwd: string, args: string[]) {
  return execFileSync(process.execPath, [scriptPath, ...args], {
    cwd,
    encoding: 'utf8',
  });
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const tempDir = tempDirs.pop();
    if (!tempDir) continue;
    rmSync(tempDir, { recursive: true, force: true });
  }
});

describe('generate-component script', () => {
  it('keeps the provided component name instead of auto-prefixing Pro', () => {
    const workspace = createWorkspace();

    const output = runGenerator(workspace, ['Grid', '--dry-run']);

    expect(output).toContain('component: Grid');
    // Normalize path separators for cross-platform compatibility
    const normalizedOutput = output.replace(/\\/g, '/');
    expect(normalizedOutput).toContain('[dry-run] write: src/grid/grid.tsx');
  });

  it('generates an atomic scaffold without cross-component dependencies', () => {
    const workspace = createWorkspace();

    runGenerator(workspace, ['ProBadge', '--kind', 'atomic']);

    const componentSource = readFileSync(
      path.join(workspace, 'src', 'pro-badge', 'pro-badge.tsx'),
      'utf8',
    );

    expect(componentSource).toContain(
      "export interface ProBadgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'data-testid'>",
    );
    expect(componentSource).toContain(
      'export const ProBadge = React.forwardRef<HTMLDivElement, ProBadgeProps>(',
    );
    expect(componentSource).toContain("import { useStyles } from './style/index.js';");
    expect(componentSource).not.toContain('import { ProButton }');
  });

  it('generates a composite story scaffold with a pending category title and explicit docs source', () => {
    const workspace = createWorkspace();

    runGenerator(workspace, ['ProInsightPanel', '--kind', 'composite']);

    const storySource = readFileSync(
      path.join(workspace, 'stories', 'pro-insight-panel.stories.tsx'),
      'utf8',
    );

    expect(storySource).toContain("title: '待分类/ProInsightPanel'");
    expect(storySource).toContain('parameters: {');
    expect(storySource).toContain('docs: {');
    expect(storySource).toContain('source: {');
    expect(storySource).toContain('code: `');
  });
});
