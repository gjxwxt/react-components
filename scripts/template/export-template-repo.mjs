#!/usr/bin/env node

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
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
const excludedNames = new Set([
  'dist',
  'node_modules',
  'test-results',
  'work',
  '.DS_Store',
  'STARTER_HARDENING_PLAN.md',
  'TEMPLATE_REPO_SYNC.md',
  'AI_WORKFLOW.md',
  'RELEASE_PLAN.md',
  'progress.md',
  'session-handoff.md',
  'feature_list.json',
  'AGENT.md',
]);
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
const standaloneExportName = 'template-react-starter';
const githubPagesSection = `## GitHub Pages 预览部署

独立模板仓库已集成 GitHub Pages 自动化部署。构建命令使用 \`pnpm build:pages\`（环境变量 \`VITE_PUBLIC_BASE_PATH\` + 自动生成 \`dist/404.html\` 保证 \`BrowserRouter\` 刷新回退）。`;
const gitlabDeliverySection = `## 模板仓库交付说明

内网独立模板仓库默认不内置 GitHub Pages 部署。它的职责是给业务方提供可直接拉取的模板基线；如果后续需要静态预览，应由内网 GitLab Pages 或其他统一部署平台按需补齐。`;

const targetProfiles = {
  github: {
    defaultRepository: 'gjxwxt/template-react-starter',
    defaultScope(options) {
      const sourceRepository = resolveSourceRepositorySlug();
      const fallbackOwner = sourceRepository.split('/')[0] || 'gjxwxt';
      return (
        options.scope ||
        process.env.GITHUB_PACKAGES_SCOPE ||
        process.env.GITHUB_REPOSITORY_OWNER ||
        fallbackOwner
      );
    },
    sourceRepositoryContext() {
      const repository = resolveSourceRepositorySlug();
      return {
        repository,
        url: `${process.env.GITHUB_SERVER_URL || 'https://github.com'}/${repository}`,
      };
    },
    repositoryWebUrl(options, repositorySlug) {
      return (
        options['repository-url'] ||
        options['repository-web-url'] ||
        process.env.TEMPLATE_REPO_WEB_URL ||
        `https://github.com/${repositorySlug}`
      );
    },
    installSection(scope) {
      return `## GitHub Packages 安装准备

独立模板仓库默认从 GitHub Packages 安装组件依赖。首次安装前，请按 [\`.npmrc.example\`](./.npmrc.example) 准备根目录 \`.npmrc\`，并提供具备 \`read:packages\` 权限的 \`GITHUB_PACKAGES_TOKEN\`。

\`@${scope}/*\` 相关依赖会在导出阶段被改写为真实版本号，不再保留 monorepo 内的 \`workspace:*\` 写法。`;
    },
    previewSection: githubPagesSection,
    npmrcExample(scope) {
      return [
        `@${scope}:registry=https://npm.pkg.github.com`,
        '//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}',
        'always-auth=true',
      ].join('\n');
    },
    standaloneCiFiles(outputDir) {
      const workflowDir = path.join(outputDir, '.github', 'workflows');
      mkdirSync(workflowDir, { recursive: true });
      writeFileSync(
        path.join(workflowDir, 'deploy-pages.yml'),
        buildStandaloneDeployPagesWorkflow(),
      );
    },
  },
  gitlab: {
    defaultRepository: 'infor/template-react-starter',
    defaultScope(options) {
      return (
        options.scope ||
        process.env.TEMPLATE_PACKAGES_SCOPE ||
        process.env.PACKAGES_SCOPE ||
        'cvicse'
      );
    },
    sourceRepositoryContext() {
      const repository =
        process.env.CI_PROJECT_PATH ||
        process.env.TEMPLATE_SOURCE_REPOSITORY ||
        resolveSourceRepositorySlug();
      return {
        repository,
        url: process.env.CI_PROJECT_URL || process.env.TEMPLATE_SOURCE_REPOSITORY_URL || repository,
      };
    },
    repositoryWebUrl(options, repositorySlug) {
      return (
        options['repository-url'] ||
        options['repository-web-url'] ||
        process.env.TEMPLATE_REPO_WEB_URL ||
        (process.env.CI_SERVER_URL
          ? `${process.env.CI_SERVER_URL}/${repositorySlug}`
          : repositorySlug)
      );
    },
    installSection(scope) {
      return `## 内网安装准备

独立模板仓库默认从内网 Nexus 安装组件依赖。首次安装前，请按 [\`.npmrc.example\`](./.npmrc.example) 准备根目录 \`.npmrc\`，并确认当前开发机已具备对 install 源的访问权限。

推荐安装源：

\`\`\`ini
registry=http://192.168.55.3:8081/repository/npm-zjj-group/
@${scope}:registry=http://192.168.55.3:8081/repository/npm-zjj-group/
\`\`\`

\`@${scope}/*\` 相关依赖会在导出阶段被改写为真实版本号，不再保留 monorepo 内的 \`workspace:*\` 写法。`;
    },
    previewSection: gitlabDeliverySection,
    npmrcExample(scope) {
      return [
        'registry=http://192.168.55.3:8081/repository/npm-zjj-group/',
        `@${scope}:registry=http://192.168.55.3:8081/repository/npm-zjj-group/`,
      ].join('\n');
    },
    standaloneCiFiles() {
      // 内网模板仓库的 GitLab CI 触发策略仍由业务接入阶段按需补齐，这里先不自动生成。
    },
  },
};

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

function resolveSourceRepositorySlug() {
  const repository =
    process.env.GITHUB_REPOSITORY ||
    process.env.CI_PROJECT_PATH ||
    process.env.TEMPLATE_REPO ||
    process.env.TEMPLATE_SOURCE_REPOSITORY ||
    '';

  if (!repository) {
    return 'gjxwxt/react-components';
  }

  return repository;
}

function resolveTargetProfile(target) {
  const profile = targetProfiles[target];

  if (!profile) {
    fail(
      `Unsupported --target "${target}". Expected one of: ${Object.keys(targetProfiles).join(', ')}`,
    );
  }

  return profile;
}

function resolveRepositorySlug(options, profile) {
  if (options.repository) {
    return options.repository;
  }

  const owner = options.owner || process.env.TEMPLATE_REPO_OWNER;
  const name = options.name || process.env.TEMPLATE_REPO_NAME;

  if (owner && name) {
    return `${owner}/${name}`;
  }

  return profile.defaultRepository;
}

function normalizeScope(scope) {
  return scope.replace(/^@/, '').trim().toLowerCase();
}

function resolvePackagesScope(options, profile) {
  return normalizeScope(profile.defaultScope(options));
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

function replaceSection(content, headingText, nextSectionText) {
  const escapedHeading = headingText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`${escapedHeading}[\\s\\S]*?(?=\\n## |$)`);

  if (pattern.test(content)) {
    return content.replace(pattern, `${nextSectionText}\n`);
  }

  return `${content.trim()}\n\n${nextSectionText}\n`;
}

function replacePreviewSection(content, sectionText) {
  return replaceSection(content, '## GitHub Pages 预览部署', sectionText);
}

function replaceInstallSection(content, sectionText) {
  let nextContent = replaceSection(content, '## GitHub Packages 安装准备', sectionText);
  nextContent = replaceSection(nextContent, '## 内网安装准备', sectionText);
  return nextContent;
}

function formatRepositoryReference(name, url) {
  if (url && /^https?:\/\//.test(url)) {
    return `[${name}](${url})`;
  }

  return `\`${name}\``;
}

function rewriteReadme(readmePath, context) {
  let content = readFileSync(readmePath, 'utf8');
  const {
    installSection,
    packagesScope,
    previewSection,
    repositorySlug,
    repositoryWebUrl,
    sourceRepository,
    sourceRepositoryUrl,
  } = context;
  const sourceRepositoryReference = formatRepositoryReference(
    sourceRepository,
    sourceRepositoryUrl,
  );
  const targetRepositoryReference = formatRepositoryReference(repositorySlug, repositoryWebUrl);
  const repoRootPhrase =
    '在模板项目根目录执行；在 monorepo 研发态下，这个目录通常是 `apps/template-react`：';

  content = content.replace(
    /当前目录对应的是模板项目根目录。在 monorepo 研发态下，这个目录通常位于 `apps\/template-react`。它是基于 `@cvicse\/react-components` 的企业后台母版，不是单纯的组件演示工程。\n/,
    `当前仓库是从 ${sourceRepositoryReference} 的 \`apps/template-react\` 单向同步导出的独立模板仓库，发布镜像地址是 ${targetRepositoryReference}。\n\n它基于 \`@${packagesScope}/react-components\` 体系运行，不是单纯的组件演示工程。\n`,
  );
  content = content.replaceAll(repoRootPhrase, '在仓库根目录执行：');
  content = content.replace(
    /\n如果你在维护模板母版而不是接业务项目，继续看：\n\n- \[docs\/STARTER_HARDENING_PLAN\.md\]\(\.\/docs\/STARTER_HARDENING_PLAN\.md\)\n/,
    '\n',
  );
  content = replacePreviewSection(content, previewSection);
  content = replaceInstallSection(content, installSection);

  writeFileSync(readmePath, `${content.trim()}\n`);
}

function sanitizeExportedDocsIndex(filePath) {
  if (!existsSync(filePath)) {
    return;
  }

  let content = readFileSync(filePath, 'utf8');
  content = content.replace(/\n### 平台维护侧文档[\s\S]*?(?=\n## |$)/, '');
  content = content.replace(/- `STARTER_HARDENING_PLAN\.md`[^\n]*\n?/g, '');
  content = content.replace(/- `RELEASE_PLAN\.md`[^\n]*\n?/g, '');
  content = content.replace(/- `TEMPLATE_REPO_SYNC\.md`[^\n]*\n?/g, '');
  content = content.replace(/- `AI_WORKFLOW\.md`[^\n]*\n?/g, '');
  content = content.replace(/- [^\n]*progress\.md[^\n]*\n?/gi, '');

  writeFileSync(filePath, `${content.trim()}\n`);
}

function writeExportedAgentsMd(filePath) {
  if (!existsSync(filePath)) {
    return;
  }

  writeFileSync(
    filePath,
    `# AGENTS.md

当前目录是独立模板仓库根目录。这里的任务通常是新增业务页面、接真实后端、裁剪默认样例，或者调整模板壳层与权限接法，让项目组可以长期在这份 starter 上继续开发。

## 启动顺序

Before writing code:

1. 确认当前目录是模板项目根目录
2. 先读本文件
3. 再读 \`docs/README.md\`
4. 运行 \`./init.sh\`

## 文档路由

- 改模板定位、范围、边界：读 \`docs/PRODUCT.md\`
- 改壳层、布局、主题、异常页、mock/real API 切换：读 \`docs/ARCHITECTURE.md\`
- 改目录组织、模块拆分、页面归类、入口约束：读 \`docs/PROJECT_STRUCTURE.md\`
- 改路由、菜单、权限、后端菜单树适配：读 \`docs/ROUTING_AND_PERMISSIONS.md\`

## 强约束

- 页面注册的唯一真源是 \`src/app/router/routes.tsx\`
- 服务端菜单模式只负责裁剪页面可见性、分组、展示名和 \`permissionCodes\`
- 默认不要实现“后端给什么 URL 就动态生成什么页面”
- 行为变化要同步更新 \`README.md\` 和相关 \`docs/*.md\`
- 改壳层、路由、菜单、权限时，同时兼顾 \`local\` 和 \`server\` 两种导航模式
- 关键约束注释统一使用简洁中文，直接说明约束和设计意图

## 范围边界

- 当前仓库目标是“业务项目可直接接手的企业 starter”，不是“组织级全动态平台”
- 如果一个改动不服务于页面落地、接入真实接口或沉淀通用后台结构，默认不做

## 常用入口

- 路由注册：\`src/app/router/routes.tsx\`
- 服务端菜单适配：\`src/app/server-menu.ts\`
- 壳层布局：\`src/layouts/app-shell.tsx\`
- 会话持久化：\`src/app/session/storage.ts\`
- 请求层：\`src/api/client.ts\`
- mock 菜单与壳层上下文：\`src/api/mock/server-menu.ts\`、\`src/api/mock/user-context.ts\`

## 验证命令

\`\`\`bash
./init.sh
\`\`\`

等价命令：

- \`corepack pnpm lint\`
- \`corepack pnpm typecheck\`
- \`corepack pnpm build\`
- \`corepack pnpm smoke\`

## 结束会话前

1. 记录变更文件、验证结果和未验证风险
2. 同步行为变化到 \`README.md\` 和相关 \`docs/*.md\`
3. 保持模板处于可重启、可继续开发的状态
`,
  );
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
      target: 'ES2019',
      module: 'ESNext',
      moduleResolution: 'Bundler',
      jsx: 'react',
      baseUrl: '.',
      lib: ['DOM', 'ES2019'],
      strict: true,
      esModuleInterop: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      resolveJsonModule: true,
      types: ['node'],
    },
    include: ['src', 'vite.config.ts', 'vite-env.d.ts'],
  };
}

function buildStandaloneViteConfig() {
  return `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import process from 'node:process';

export default defineConfig({
  base: process.env.VITE_PUBLIC_BASE_PATH || '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // 模板预览优先保证运行时稳定，三方依赖统一收敛到一个 vendor chunk。
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
  resolve: {
    alias: [
      {
        find: '@cvicse/react-utils',
        replacement: '@gjxwxt/react-utils',
      },
      {
        find: '@cvicse/icons',
        replacement: '@gjxwxt/icons',
      },
      {
        find: '@cvicse/react-style-base',
        replacement: '@gjxwxt/react-style-base',
      },
    ],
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

      - name: Setup npmrc for GitHub Packages
        run: cp .npmrc.example .npmrc

      - name: Install dependencies
        run: pnpm install --no-frozen-lockfile
        env:
          GITHUB_PACKAGES_TOKEN: \${{ secrets.GITHUB_PACKAGES_TOKEN != '' && secrets.GITHUB_PACKAGES_TOKEN || github.token }}

      - name: Check Pages readiness
        id: pages_preflight
        run: |
          pages_api="https://api.github.com/repos/\${GITHUB_REPOSITORY}/pages"
          status_code="$(
            curl --silent --show-error --location \
              --output /tmp/pages-response.json \
              --write-out '%{http_code}' \
              --header "Authorization: Bearer \${PAGES_TOKEN}" \
              --header 'Accept: application/vnd.github+json' \
              "$pages_api"
          )"

          deploy_ready=false
          enablement=false

          if [ "$status_code" = '200' ]; then
            deploy_ready=true
          elif [ "$status_code" = '404' ] && [ "\${PAGES_ADMIN_TOKEN_AVAILABLE}" = 'true' ]; then
            deploy_ready=true
            enablement=true
          fi

          echo "deploy_ready=$deploy_ready" >> "$GITHUB_OUTPUT"
          echo "enablement=$enablement" >> "$GITHUB_OUTPUT"
          echo "status_code=$status_code" >> "$GITHUB_OUTPUT"
        env:
          PAGES_TOKEN: \${{ secrets.GITHUB_PAGES_TOKEN != '' && secrets.GITHUB_PAGES_TOKEN || secrets.GITHUB_PACKAGES_TOKEN != '' && secrets.GITHUB_PACKAGES_TOKEN || github.token }}
          PAGES_ADMIN_TOKEN_AVAILABLE: \${{ secrets.GITHUB_PAGES_TOKEN != '' || secrets.GITHUB_PACKAGES_TOKEN != '' }}

      - name: Setup Pages
        id: pages
        if: \${{ steps.pages_preflight.outputs.deploy_ready == 'true' }}
        uses: actions/configure-pages@v5
        with:
          token: \${{ secrets.GITHUB_PAGES_TOKEN != '' && secrets.GITHUB_PAGES_TOKEN || secrets.GITHUB_PACKAGES_TOKEN != '' && secrets.GITHUB_PACKAGES_TOKEN || github.token }}
          enablement: \${{ steps.pages_preflight.outputs.enablement }}

      - name: Skip Pages deployment when site is not configured
        if: \${{ steps.pages_preflight.outputs.deploy_ready != 'true' }}
        run: |
          echo "::warning::GitHub Pages is not enabled for \${GITHUB_REPOSITORY}. Enable Pages in repository settings or provide GITHUB_PAGES_TOKEN/GITHUB_PACKAGES_TOKEN with repo or pages write permission."

      - name: Build Pages
        if: \${{ steps.pages_preflight.outputs.deploy_ready == 'true' }}
        run: pnpm build:pages
        env:
          GITHUB_PACKAGES_TOKEN: \${{ secrets.GITHUB_PACKAGES_TOKEN != '' && secrets.GITHUB_PACKAGES_TOKEN || github.token }}
          VITE_PUBLIC_BASE_PATH: \${{ steps.pages.outputs.base_path }}/

      - name: Upload Pages Artifact
        if: \${{ steps.pages_preflight.outputs.deploy_ready == 'true' }}
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

      - name: Deploy to GitHub Pages
        id: deployment
        if: \${{ steps.pages_preflight.outputs.deploy_ready == 'true' }}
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

function main() {
  const options = parseArgs(process.argv.slice(2));
  const profile = resolveTargetProfile(options.target);
  const packagesScope = resolvePackagesScope(options, profile);
  const repositorySlug = resolveRepositorySlug(options, profile);
  const sourceRepositoryContext = profile.sourceRepositoryContext();
  const repositoryWebUrl = profile.repositoryWebUrl(options, repositorySlug);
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

  exportedManifest.name = options['package-name'] || standaloneExportName;
  exportedManifest.packageManager = rootManifest.packageManager;

  for (const field of dependencyFields) {
    exportedManifest[field] = rewriteDependencySection(exportedManifest[field], packageMap);
  }

  writeJson(exportedPackageJsonPath, exportedManifest);
  rewriteReadme(path.join(outputDir, 'README.md'), {
    installSection: profile.installSection(packagesScope),
    packagesScope,
    previewSection: profile.previewSection,
    repositorySlug,
    repositoryWebUrl,
    sourceRepository: sourceRepositoryContext.repository,
    sourceRepositoryUrl: sourceRepositoryContext.url,
  });
  sanitizeExportedDocsIndex(path.join(outputDir, 'docs', 'README.md'));
  writeExportedAgentsMd(path.join(outputDir, 'AGENTS.md'));
  rewriteExportedFiles(outputDir, replacementPairs);
  writeJson(path.join(outputDir, 'tsconfig.json'), buildStandaloneTsconfig());
  writeFileSync(path.join(outputDir, 'vite.config.ts'), buildStandaloneViteConfig());
  writeFileSync(path.join(outputDir, '.gitignore'), `${buildGitIgnore()}\n`);
  writeFileSync(path.join(outputDir, '.npmrc.example'), `${profile.npmrcExample(packagesScope)}\n`);
  profile.standaloneCiFiles(outputDir);

  console.log(`[template:export] target=${options.target}`);
  console.log(`[template:export] repository=${repositorySlug}`);
  console.log(`[template:export] packagesScope=@${packagesScope}`);
  console.log(`[template:export] output=${outputDir}`);

  if (options.dryRun) {
    console.log('[template:export] dry-run complete.');
  }
}

main();
