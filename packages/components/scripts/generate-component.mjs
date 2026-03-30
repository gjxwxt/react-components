#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const cwd = process.cwd();
const pkgRoot = path.resolve(cwd);
const srcRoot = path.join(pkgRoot, 'src');
const storiesRoot = path.join(pkgRoot, 'stories');
const srcIndexPath = path.join(srcRoot, 'index.ts');

function printUsage() {
  console.log(`
Usage:
  pnpm --filter @cvicse/react-components gen:component <ComponentName> [--kind atomic|composite] [--dry-run]

Examples:
  pnpm --filter @cvicse/react-components gen:component ProGrid
  pnpm --filter @cvicse/react-components gen:component Grid --kind composite
  pnpm --filter @cvicse/react-components gen:component ProBatchUpload --dry-run
`);
}

function parseArgs(argv) {
  const args = [...argv];
  const flags = {
    dryRun: false,
    kind: 'composite',
  };
  const positionals = [];

  while (args.length > 0) {
    const token = args.shift();
    if (!token) continue;

    if (token === '--dry-run') {
      flags.dryRun = true;
      continue;
    }

    if (token === '--kind') {
      const value = args.shift();
      if (!value || !['atomic', 'composite'].includes(value)) {
        throw new Error('`--kind` must be `atomic` or `composite`.');
      }
      flags.kind = value;
      continue;
    }

    if (token.startsWith('--kind=')) {
      const value = token.split('=')[1];
      if (!value || !['atomic', 'composite'].includes(value)) {
        throw new Error('`--kind` must be `atomic` or `composite`.');
      }
      flags.kind = value;
      continue;
    }

    if (token.startsWith('-')) {
      throw new Error(`Unknown option: ${token}`);
    }

    positionals.push(token);
  }

  if (positionals.length === 0) {
    throw new Error('ComponentName is required.');
  }

  return {
    componentInput: positionals[0],
    ...flags,
  };
}

function toPascalCase(value) {
  return value
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');
}

function normalizeComponentName(input) {
  const hasDelimiter = /[\s_-]/.test(input);
  if (hasDelimiter) {
    return toPascalCase(input);
  }

  const compact = input.replace(/[^a-zA-Z0-9]/g, '');
  if (!compact) return '';
  return compact.charAt(0).toUpperCase() + compact.slice(1);
}

function ensureProPrefix(name) {
  return name.startsWith('Pro') ? name : `Pro${name}`;
}

function toKebabCase(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

function buildTemplates(componentName, moduleName, kind) {
  const componentFileName = `${moduleName}.tsx`;
  const testFileName = `${moduleName}.test.tsx`;
  const storyFileName = `${moduleName}.stories.tsx`;

  const indexTs = `export * from './${componentFileName.replace('.tsx', '')}';
`;

  const componentTsx = `import React from 'react';
import { ProButton } from '../pro-button';
import { createTestId } from '@cvicse/react-utils';

import { useStyles } from './style';

export interface ${componentName}Props {
  title?: React.ReactNode;
  children?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  dataTestid?: string;
  'data-testid'?: string;
}

export const ${componentName}: React.FC<${componentName}Props> = ({
  title = '${componentName}',
  children,
  open,
  defaultOpen = true,
  onOpenChange,
  className,
  dataTestid,
  'data-testid': explicitTestId,
}) => {
  const { styles, cx } = useStyles();
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen);
  const isControlled = typeof open === 'boolean';
  const mergedOpen = isControlled ? open : innerOpen;

  const handleToggle = () => {
    const next = !mergedOpen;
    if (!isControlled) {
      setInnerOpen(next);
    }
    onOpenChange?.(next);
  };

  const testId = explicitTestId ?? createTestId(dataTestid ?? '${moduleName}', 'container');

  return (
    <section className={cx(styles.root, className)} data-testid={testId}>
      <header className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <ProButton
          size="small"
          type="default"
          onClick={handleToggle}
          aria-expanded={mergedOpen}
          dataTestid={\`${moduleName}-toggle\`}
        >
          {mergedOpen ? 'Collapse' : 'Expand'}
        </ProButton>
      </header>
      {mergedOpen ? <div className={styles.body}>{children ?? 'TODO: render business content.'}</div> : null}
    </section>
  );
};

/**
 * Migration TODO Rules (required before production use):
 * Format:
 * MIGRATION_TODO[<category>][<priority>][<disposition>]: <action>
 * - category: slot | directive | side-effect | compatibility | a11y | style-scope | layering | scroll-lock | state-model
 * - priority: P0 | P1 | P2
 * - disposition: BLOCKER | WARN
 *
 * MIGRATION_TODO[compatibility][P0][BLOCKER]: Map legacy Vue props/events and document unsupported items.
 * MIGRATION_TODO[slot][P1][WARN]: Convert Vue slots to React render props/children extension points.
 * MIGRATION_TODO[directive][P1][WARN]: Replace Vue directives with React hooks/ref-based behavior.
 * MIGRATION_TODO[side-effect][P0][BLOCKER]: Audit effects and cleanup to avoid stale subscriptions or leaks.
 * MIGRATION_TODO[a11y][P1][WARN]: Verify keyboard order and aria labels in real page context.
 * MIGRATION_TODO[state-model][P1][WARN]: Confirm controlled/uncontrolled usage follows one clear contract.
 * MIGRATION_TODO[scroll-lock][P1][WARN]: If used in modal/drawer, verify container scroll behavior.
 * MIGRATION_TODO[style-scope][P1][WARN]: Avoid global class dependencies; keep styles in local style/index.ts.
 * MIGRATION_TODO[layering][P2][WARN]: This template is ${kind}; keep "atomic first" in composite scenarios.
 */
`;

  const styleTs = `import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, token }) => ({
  root: css\`
    border: 1px solid \${token.colorBorderSecondary};
    border-radius: 8px;
    background: \${token.colorBgContainer};
  \`,
  header: css\`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 16px;
    border-bottom: 1px solid \${token.colorBorderSecondary};
  \`,
  title: css\`
    margin: 0;
    font-size: 14px;
    font-weight: 600;
  \`,
  body: css\`
    padding: 16px;
    line-height: 1.6;
  \`,
}));
`;

  const testTsx = `import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../__tests__/setup';

import { ${componentName} } from '..';

describe('${componentName}', () => {
  afterEach(cleanup);

  it('renders title and default body', () => {
    render(<${componentName} title="Panel Title">Body Content</${componentName}>);
    expect(screen.getByText('Panel Title')).toBeInTheDocument();
    expect(screen.getByText('Body Content')).toBeInTheDocument();
  });

  it('supports uncontrolled toggle', () => {
    render(<${componentName}>Body Content</${componentName}>);
    fireEvent.click(screen.getByRole('button', { name: 'Collapse' }));
    expect(screen.queryByText('Body Content')).not.toBeInTheDocument();
  });

  it('supports controlled mode and callback', () => {
    const onOpenChange = vi.fn();
    render(
      <${componentName} open onOpenChange={onOpenChange}>
        Body Content
      </${componentName}>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Collapse' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByText('Body Content')).toBeInTheDocument();
  });
});
`;

  const storyTsx = `import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ${componentName} } from '../src/${moduleName}';

const meta = {
  title: 'Components/${componentName}',
  component: ${componentName},
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ${componentName}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    title: '${componentName} Basic',
    children: 'Basic usage for migration baseline.',
  },
};

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    return (
      <${componentName}
        title="Controlled Example"
        open={open}
        onOpenChange={(next) => setOpen(next)}
      >
        Controlled body content.
      </${componentName}>
    );
  },
};

export const EdgeCases: Story = {
  args: {
    title: 'Edge Case: Long Content',
    children:
      'This story checks long text wrapping, spacing stability, and style isolation when content length is large.',
    className: '${moduleName}-edge-case',
  },
};
`;

  return {
    componentFileName,
    testFileName,
    storyFileName,
    indexTs,
    componentTsx,
    styleTs,
    testTsx,
    storyTsx,
  };
}

function writeFile(filePath, content, dryRun) {
  if (dryRun) {
    console.log(`[dry-run] write: ${path.relative(pkgRoot, filePath)}`);
    return;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`write: ${path.relative(pkgRoot, filePath)}`);
}

function updateRootIndex(moduleName, dryRun) {
  const exportLine = `export * from './${moduleName}';`;
  const existing = fs.readFileSync(srcIndexPath, 'utf8');
  if (existing.includes(exportLine)) {
    console.log(`skip: ${path.relative(pkgRoot, srcIndexPath)} already exports ./${moduleName}`);
    return;
  }
  const next = `${existing.trimEnd()}\n${exportLine}\n`;
  if (dryRun) {
    console.log(`[dry-run] update: ${path.relative(pkgRoot, srcIndexPath)} (+ ${exportLine})`);
    return;
  }
  fs.writeFileSync(srcIndexPath, next, 'utf8');
  console.log(`update: ${path.relative(pkgRoot, srcIndexPath)} (+ ${exportLine})`);
}

function ensureNoCollision(pathsToCheck) {
  for (const filePath of pathsToCheck) {
    if (fs.existsSync(filePath)) {
      throw new Error(`Target already exists: ${path.relative(pkgRoot, filePath)}`);
    }
  }
}

function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`Error: ${error.message}`);
    printUsage();
    process.exit(1);
  }

  const rawName = normalizeComponentName(parsed.componentInput);
  if (!rawName) {
    console.error('Error: invalid ComponentName');
    process.exit(1);
  }

  const componentName = ensureProPrefix(rawName);
  const moduleName = toKebabCase(componentName);
  const componentDir = path.join(srcRoot, moduleName);

  const templates = buildTemplates(componentName, moduleName, parsed.kind);

  const files = [
    path.join(componentDir, `${moduleName}.tsx`),
    path.join(componentDir, 'index.ts'),
    path.join(componentDir, 'style', 'index.ts'),
    path.join(componentDir, '__tests__', `${moduleName}.test.tsx`),
    path.join(storiesRoot, `${moduleName}.stories.tsx`),
  ];

  try {
    ensureNoCollision(files);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }

  console.log(`component: ${componentName}`);
  console.log(`module: ${moduleName}`);
  console.log(`kind: ${parsed.kind}`);
  if (parsed.dryRun) {
    console.log('mode: dry-run');
  }

  writeFile(path.join(componentDir, `${moduleName}.tsx`), templates.componentTsx, parsed.dryRun);
  writeFile(path.join(componentDir, 'index.ts'), templates.indexTs, parsed.dryRun);
  writeFile(path.join(componentDir, 'style', 'index.ts'), templates.styleTs, parsed.dryRun);
  writeFile(
    path.join(componentDir, '__tests__', `${moduleName}.test.tsx`),
    templates.testTsx,
    parsed.dryRun,
  );
  writeFile(path.join(storiesRoot, `${moduleName}.stories.tsx`), templates.storyTsx, parsed.dryRun);
  updateRootIndex(moduleName, parsed.dryRun);

  console.log('done.');
}

main();
