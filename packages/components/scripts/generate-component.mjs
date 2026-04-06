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
  pnpm --filter @cvicse/react-components gen:component Grid --kind atomic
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

  const atomicComponentTsx = `import React from 'react';
import { createTestId } from '@cvicse/react-utils';

import { useStyles } from './style/index.js';

type Internal${componentName}Props = ${componentName}Props & {
  'data-testid'?: string;
};

export interface ${componentName}Props extends Omit<React.HTMLAttributes<HTMLDivElement>, 'data-testid'> {
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

export const ${componentName} = React.forwardRef<HTMLDivElement, ${componentName}Props>((rawProps, ref) => {
  const props = rawProps as Internal${componentName}Props;
  const { className, style, dataTestid, children, ...restProps } = props;
  const { styles, cx } = useStyles();
  const testId = props['data-testid'] ?? createTestId(dataTestid ?? '${moduleName}', 'root');

  return (
    <div
      ref={ref}
      className={cx(styles.root, className)}
      style={style}
      data-testid={testId}
      {...restProps}
    >
      {children}
    </div>
  );
});

${componentName}.displayName = '${componentName}';
`;

  const compositeComponentTsx = `import React from 'react';
import { createTestId } from '@cvicse/react-utils';

import { useStyles } from './style/index.js';

type Internal${componentName}Props = ${componentName}Props & {
  'data-testid'?: string;
};

export interface ${componentName}Props extends Omit<React.HTMLAttributes<HTMLDivElement>, 'data-testid'> {
  /** 头部展示区 */
  header?: React.ReactNode;
  /** 头部扩展区，优先组合原子层能力 */
  extra?: React.ReactNode;
  /** 内容区自定义 className */
  bodyClassName?: string;
  /** 内容区自定义 style */
  bodyStyle?: React.CSSProperties;
  /** 测试钩子 ID */
  dataTestid?: string;
  /** 兼容外部直接透传 data-testid */
  'data-testid'?: string;
}

export const ${componentName} = React.forwardRef<HTMLDivElement, ${componentName}Props>((rawProps, ref) => {
  const props = rawProps as Internal${componentName}Props;
  const {
    header,
    extra,
    bodyClassName,
    bodyStyle,
    className,
    style,
    dataTestid,
    children,
    ...restProps
  } = props;
  const { styles, cx } = useStyles();
  const scope = dataTestid ?? '${moduleName}';
  const testId = props['data-testid'] ?? createTestId(scope, 'root');

  return (
    <div
      ref={ref}
      className={cx(styles.root, className)}
      style={style}
      data-testid={testId}
      {...restProps}
    >
      {header || extra ? (
        <div className={styles.header}>
          <div className={styles.title}>{header}</div>
          {extra ? <div className={styles.extra}>{extra}</div> : null}
        </div>
      ) : null}
      <div className={cx(styles.body, bodyClassName)} style={bodyStyle}>
        {children}
      </div>
    </div>
  );
});

${componentName}.displayName = '${componentName}';
`;

  const atomicStyleTs = `import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css }) => ({
  root: css\`
    box-sizing: border-box;
  \`,
}));
`;

  const compositeStyleTs = `import { createStyles } from 'antd-style';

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
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid \${token.colorBorderSecondary};
  \`,
  title: css\`
    min-width: 0;
    font-size: 14px;
    font-weight: 600;
    color: \${token.colorText};
  \`,
  extra: css\`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  \`,
  body: css\`
    padding: 16px;
    line-height: 1.6;
  \`,
}));
`;

  const atomicTestTsx = `import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import '../../__tests__/setup';

import { ${componentName} } from '..';

describe('${componentName}', () => {
  afterEach(cleanup);

  it('renders children and forwards root props', () => {
    render(
      <${componentName} className="custom-root" title="atom title">
        Atomic Content
      </${componentName}>,
    );

    const root = screen.getByTestId('${moduleName}-root');
    expect(root).toHaveTextContent('Atomic Content');
    expect(root).toHaveClass('custom-root');
    expect(root).toHaveAttribute('title', 'atom title');
  });

  it('prefers explicit data-testid over derived value', () => {
    render(<${componentName} dataTestid="${moduleName}" data-testid="custom-root" />);
    expect(screen.getByTestId('custom-root')).toBeInTheDocument();
  });
});
`;

  const compositeTestTsx = `import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import '../../__tests__/setup';

import { ${componentName} } from '..';

describe('${componentName}', () => {
  afterEach(cleanup);

  it('renders header, extra content, and body', () => {
    render(
      <${componentName} header="Panel Header" extra={<span>Action</span>}>
        Body Content
      </${componentName}>,
    );

    expect(screen.getByText('Panel Header')).toBeInTheDocument();
    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('Body Content')).toBeInTheDocument();
  });

  it('prefers explicit data-testid over derived value', () => {
    render(<${componentName} dataTestid="${moduleName}" data-testid="custom-root" />);
    expect(screen.getByTestId('custom-root')).toBeInTheDocument();
  });
});
`;

  const atomicStoryTsx = `import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ${componentName} } from '../src/${moduleName}';

const meta: Meta<typeof ${componentName}> = {
  title: '待分类/${componentName}',
  component: ${componentName},
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ${componentName}>;

export const 基础用法: Story = {
  args: {
    children: '${componentName} content',
  },
};

export const 自定义样式: Story = {
  args: {
    children: '支持直接透传 className / style / DOM 属性。',
    style: {
      padding: 16,
      border: '1px dashed #d9d9d9',
      borderRadius: 8,
    },
  },
};

export const 测试标识: Story = {
  args: {
    children: '默认推荐使用 dataTestid 作为入参。',
    dataTestid: '${moduleName}',
  },
};
`;

  const compositeStoryTsx = `import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { ProButton } from '../src/pro-button';
import { ${componentName} } from '../src/${moduleName}';

const meta: Meta<typeof ${componentName}> = {
  title: '待分类/${componentName}',
  component: ${componentName},
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ${componentName}>;

export const 基础结构: Story = {
  args: {
    header: '${componentName} 标题',
    children: '这里放组合内容主体。',
  },
};

export const 带扩展区: Story = {
  parameters: {
    docs: {
      source: {
        code: \`<${componentName}
  header="${componentName} 标题"
  extra={<ProButton type="link">查看详情</ProButton>}
>
  这里放组合内容主体。
</${componentName}>\`,
      },
    },
  },
  render: () => (
    <${componentName}
      header="${componentName} 标题"
      extra={<ProButton type="link">查看详情</ProButton>}
    >
      这里放组合内容主体。
    </${componentName}>
  ),
};

export const 测试标识: Story = {
  args: {
    header: '${componentName} 标题',
    children: '默认推荐使用 dataTestid 作为入参。',
    dataTestid: '${moduleName}',
  },
};
`;

  const componentTsx = kind === 'atomic' ? atomicComponentTsx : compositeComponentTsx;
  const styleTs = kind === 'atomic' ? atomicStyleTs : compositeStyleTs;
  const testTsx = kind === 'atomic' ? atomicTestTsx : compositeTestTsx;
  const storyTsx = kind === 'atomic' ? atomicStoryTsx : compositeStoryTsx;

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

  const componentName = rawName;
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
