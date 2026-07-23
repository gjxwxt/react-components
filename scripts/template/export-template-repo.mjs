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
  content = replacePreviewSection(content, previewSection);
  content = replaceInstallSection(content, installSection);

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
