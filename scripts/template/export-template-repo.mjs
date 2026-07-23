#!/usr/bin/env node

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, '../..');
const templateDir = path.join(rootDir, 'apps', 'template-react');
const packageDirs = [
  'packages/icons',
  'packages/style-base',
  'packages/utils',
  'packages/config-react',
  'packages/components',
];
const dependencyFields = [
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'optionalDependencies',
];
const excludedNames = new Set(['dist', 'node_modules', 'test-results', 'work', '.DS_Store']);
const textExtensions = new Set([
  '.cjs',
  '.css',
  '.example',
  '.html',
  '.js',
  '.json',
  '.md',
  '.mjs',
  '.sh',
  '.ts',
  '.tsx',
  '.txt',
]);

function fail(message) {
  console.error(`[template:export] ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const options = {
    dryRun: false,
    output: '.template-export',
    target: 'github',
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === '--dry-run') {
      options.dryRun = true;
      continue;
    }

    if (!arg.startsWith('--')) {
      fail(`Unknown argument: ${arg}`);
    }

    const key = arg.slice(2);
    const value = argv[index + 1];

    if (!value || value.startsWith('--')) {
      fail(`Missing value for ${arg}`);
    }

    options[key] = value;
    index += 1;
  }

  return options;
}

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, value) {
  writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

function resolveGitHubRepository() {
  const repository =
    process.env.GITHUB_REPOSITORY ||
    process.env.TEMPLATE_REPO ||
    process.env.TEMPLATE_SOURCE_REPOSITORY ||
    '';

  if (!repository) {
    return 'gjxwxt/react-components';
  }

  return repository;
}

function resolveRepositorySlug(options) {
  if (options.repository) {
    return options.repository;
  }

  const owner = options.owner || process.env.TEMPLATE_REPO_OWNER;
  const name = options.name || process.env.TEMPLATE_REPO_NAME;

  if (owner && name) {
    return `${owner}/${name}`;
  }

  return 'gjxwxt/template-react-starter';
}

function resolvePackagesScope(options) {
  const sourceRepository = resolveGitHubRepository();
  const fallbackOwner = sourceRepository.split('/')[0] || 'gjxwxt';
  const scope =
    options.scope ||
    process.env.GITHUB_PACKAGES_SCOPE ||
    process.env.GITHUB_REPOSITORY_OWNER ||
    fallbackOwner;

  return scope.replace(/^@/, '').trim().toLowerCase();
}

function rewriteWorkspaceProtocolVersion(rawVersion, resolvedVersion) {
  if (typeof rawVersion !== 'string' || !rawVersion.startsWith('workspace:')) {
    return rawVersion;
  }

  const workspaceRange = rawVersion.slice('workspace:'.length).trim();

  if (
    !workspaceRange ||
    workspaceRange === '*' ||
    workspaceRange === '^' ||
    workspaceRange === '~'
  ) {
    if (workspaceRange === '^') {
      return `^${resolvedVersion}`;
    }

    if (workspaceRange === '~') {
      return `~${resolvedVersion}`;
    }

    return `^${resolvedVersion}`;
  }

  if (workspaceRange.startsWith('^') || workspaceRange.startsWith('~')) {
    return `${workspaceRange[0]}${resolvedVersion}`;
  }

  return workspaceRange;
}

function resolveWorkspacePackages(scope) {
  return packageDirs.map((relativeDir) => {
    const packageJsonPath = path.join(rootDir, relativeDir, 'package.json');
    const manifest = readJson(packageJsonPath);
    const baseName = manifest.name.split('/')[1];

    return {
      originalName: manifest.name,
      exportedName: `@${scope}/${baseName}`,
      version: manifest.version,
    };
  });
}

function rewriteDependencySection(section, packageMap) {
  if (!section || typeof section !== 'object') {
    return section;
  }

  const nextSection = {};

  for (const [dependencyName, dependencyVersion] of Object.entries(section)) {
    const workspacePackage = packageMap.get(dependencyName);

    if (!workspacePackage) {
      nextSection[dependencyName] = dependencyVersion;
      continue;
    }

    nextSection[workspacePackage.exportedName] = rewriteWorkspaceProtocolVersion(
      dependencyVersion,
      workspacePackage.version,
    );
  }

  return nextSection;
}

function collectReplacementPairs(packageMap) {
  return [...packageMap.values()]
    .map((pkg) => [pkg.originalName, pkg.exportedName])
    .sort((left, right) => right[0].length - left[0].length);
}

function shouldCopy(sourcePath) {
  const relativePath = path.relative(templateDir, sourcePath);

  if (!relativePath || relativePath === '') {
    return true;
  }

  return !relativePath.split(path.sep).some((segment) => excludedNames.has(segment));
}

function rewriteReadme(readmePath, repositorySlug, packagesScope) {
  let content = readFileSync(readmePath, 'utf8');
  const sourceRepository = resolveGitHubRepository();
  const sourceRepositoryUrl = `https://github.com/${sourceRepository}`;
  const targetRepositoryUrl = `https://github.com/${repositorySlug}`;
  const repoRootPhrase =
    '在模板项目根目录执行；在 monorepo 研发态下，这个目录通常是 `apps/template-react`：';

  content = content.replace(
    /当前目录对应的是模板项目根目录。在 monorepo 研发态下，这个目录通常位于 `apps\/template-react`。它是基于 `@cvicse\/react-components` 的企业后台母版，不是单纯的组件演示工程。\n/,
    `当前仓库是从 [${sourceRepository}](${sourceRepositoryUrl}) 的 \`apps/template-react\` 单向同步导出的独立模板仓库，发布镜像地址是 [${repositorySlug}](${targetRepositoryUrl})。\n\n它基于 \`@${packagesScope}/react-components\` 体系运行，不是单纯的组件演示工程。\n`,
  );
  content = content.replaceAll(repoRootPhrase, '在仓库根目录执行：');

  if (!content.includes('## GitHub Packages 安装准备')) {
    content = `${content.trim()}\n\n## GitHub Packages 安装准备\n\n独立模板仓库默认从 GitHub Packages 安装组件依赖。首次安装前，请按 [\`.npmrc.example\`](./.npmrc.example) 准备根目录 \`.npmrc\`，并提供具备 \`read:packages\` 权限的 \`GITHUB_PACKAGES_TOKEN\`。\n`;
  }

  writeFileSync(readmePath, `${content.trim()}\n`);
}

function rewriteTextFile(filePath, replacementPairs) {
  const extension = path.extname(filePath);

  if (!textExtensions.has(extension) && path.basename(filePath) !== '.env.example') {
    return;
  }

  let content = readFileSync(filePath, 'utf8');
  let changed = false;

  for (const [from, to] of replacementPairs) {
    if (!content.includes(from)) {
      continue;
    }

    content = content.split(from).join(to);
    changed = true;
  }

  if (changed) {
    writeFileSync(filePath, content);
  }
}

function rewriteExportedFiles(currentDir, replacementPairs) {
  for (const entry of readdirSync(currentDir, { withFileTypes: true })) {
    const filePath = path.join(currentDir, entry.name);

    if (entry.isDirectory()) {
      rewriteExportedFiles(filePath, replacementPairs);
      continue;
    }

    rewriteTextFile(filePath, replacementPairs);
  }
}

function buildStandaloneTsconfig() {
  return {
    compilerOptions: {
      target: 'ES2018',
      module: 'ESNext',
      moduleResolution: 'Bundler',
      jsx: 'react',
      baseUrl: '.',
      strict: true,
      esModuleInterop: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      resolveJsonModule: true,
    },
    include: ['src', 'vite.config.ts', 'vite-env.d.ts'],
  };
}

function buildStandaloneViteConfig() {
  return `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.VITE_PUBLIC_BASE_PATH || '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              id.includes('react/') ||
              id.includes('react-dom/') ||
              id.includes('react-router-dom/')
            ) {
              return 'vendor-react';
            }
            if (id.includes('@ant-design/icons')) {
              return 'vendor-icons';
            }
            if (id.includes('antd/') || id.includes('antd-style/')) {
              return 'vendor-antd';
            }
            if (id.includes('echarts/')) {
              return 'vendor-echarts';
            }
          }
        },
      },
    },
  },
  server: {
    watch: {
      usePolling: true,
      interval: 120,
    },
  },
});
`;
}

function buildStandaloneDeployPagesWorkflow() {
  return `name: Deploy GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

concurrency:
  group: pages-\${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read
  pages: write
  id-token: write
  packages: read

jobs:
  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    env:
      NODE_VERSION: 22.22.0
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: pnpm

      - name: Setup npmrc for GitHub Packages
        run: cp .npmrc.example .npmrc

      - name: Install dependencies
        run: pnpm install --no-frozen-lockfile
        env:
          GITHUB_PACKAGES_TOKEN: \${{ secrets.GITHUB_TOKEN }}

      - name: Setup Pages
        id: pages
        uses: actions/configure-pages@v5

      - name: Build Pages
        run: pnpm build:pages
        env:
          VITE_PUBLIC_BASE_PATH: \${{ steps.pages.outputs.base_path }}/

      - name: Upload Pages Artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
`;
}

function buildGitIgnore() {
  return [
    'node_modules/',
    'dist/',
    'coverage/',
    'test-results/',
    'playwright-report/',
    '.vite/',
    '.DS_Store',
    '.env.local',
    '.env.*.local',
  ].join('\n');
}

function buildNpmrcExample(scope) {
  return [
    `@${scope}:registry=https://npm.pkg.github.com`,
    '//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}',
    'always-auth=true',
  ].join('\n');
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const packagesScope = resolvePackagesScope(options);
  const repositorySlug = resolveRepositorySlug(options);
  const outputDir = path.resolve(rootDir, options.output);
  const packageMap = new Map(
    resolveWorkspacePackages(packagesScope).map((pkg) => [pkg.originalName, pkg]),
  );
  const replacementPairs = collectReplacementPairs(packageMap);

  if (!existsSync(templateDir)) {
    fail(`Template source directory not found: ${templateDir}`);
  }

  if (outputDir === rootDir || outputDir === templateDir) {
    fail(`Refusing to export into unsafe output directory: ${outputDir}`);
  }

  rmSync(outputDir, { recursive: true, force: true });
  mkdirSync(outputDir, { recursive: true });

  cpSync(templateDir, outputDir, {
    recursive: true,
    filter(sourcePath) {
      return shouldCopy(sourcePath);
    },
  });

  const exportedPackageJsonPath = path.join(outputDir, 'package.json');
  const exportedManifest = readJson(exportedPackageJsonPath);
  const rootManifest = readJson(path.join(rootDir, 'package.json'));

  exportedManifest.name = options['package-name'] || 'template-react-starter';
  exportedManifest.packageManager = rootManifest.packageManager;

  for (const field of dependencyFields) {
    exportedManifest[field] = rewriteDependencySection(exportedManifest[field], packageMap);
  }

  writeJson(exportedPackageJsonPath, exportedManifest);
  rewriteReadme(path.join(outputDir, 'README.md'), repositorySlug, packagesScope);
  rewriteExportedFiles(outputDir, replacementPairs);
  writeJson(path.join(outputDir, 'tsconfig.json'), buildStandaloneTsconfig());
  writeFileSync(path.join(outputDir, 'vite.config.ts'), buildStandaloneViteConfig());
  writeFileSync(path.join(outputDir, '.gitignore'), `${buildGitIgnore()}\n`);
  writeFileSync(path.join(outputDir, '.npmrc.example'), `${buildNpmrcExample(packagesScope)}\n`);

  const workflowDir = path.join(outputDir, '.github', 'workflows');
  mkdirSync(workflowDir, { recursive: true });
  writeFileSync(path.join(workflowDir, 'deploy-pages.yml'), buildStandaloneDeployPagesWorkflow());

  console.log(`[template:export] target=${options.target}`);
  console.log(`[template:export] repository=${repositorySlug}`);
  console.log(`[template:export] packagesScope=@${packagesScope}`);
  console.log(`[template:export] output=${outputDir}`);

  if (options.dryRun) {
    console.log('[template:export] dry-run complete.');
  }
}

main();
