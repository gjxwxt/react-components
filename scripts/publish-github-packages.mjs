#!/usr/bin/env node

import { spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';

const require = createRequire(import.meta.url);

const TARGET_REGISTRY = 'https://npm.pkg.github.com';
const PACKAGE_DIRECTORIES = [
  'packages/icons',
  'packages/style-base',
  'packages/utils',
  'packages/config-react',
  'packages/components',
];
const DEPENDENCY_FIELDS = [
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'optionalDependencies',
];
const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const keepStaging = args.has('--keep-staging');
const rootDir = process.cwd();

function fail(message) {
  console.error(`[release:github] ${message}`);
  process.exit(1);
}

function run(command, commandArgs, options = {}) {
  const result = spawnSync(command, commandArgs, {
    cwd: options.cwd || rootDir,
    env: options.env || process.env,
    encoding: 'utf8',
    shell: process.platform === 'win32',
    stdio: options.stdio || 'pipe',
  });

  if (result.error) {
    fail(result.error.message);
  }

  if (result.status !== 0) {
    const stderr = (result.stderr || '').trim();
    const stdout = (result.stdout || '').trim();
    fail(stderr || stdout || `${command} ${commandArgs.join(' ')} failed.`);
  }

  return result.stdout || '';
}

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, value) {
  writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

function getOriginRepository() {
  if (process.env.GITHUB_REPOSITORY) {
    return process.env.GITHUB_REPOSITORY;
  }

  const remoteUrl = run('git', ['remote', 'get-url', 'origin']).trim();
  const match = remoteUrl.match(/github\.com[:/](.+?)\/(.+?)(?:\.git)?$/i);

  if (!match) {
    fail('Unable to resolve GitHub repository from origin remote.');
  }

  return `${match[1]}/${match[2]}`;
}

function resolveRepositoryUrl() {
  if (process.env.GITHUB_PACKAGES_REPOSITORY_URL) {
    return process.env.GITHUB_PACKAGES_REPOSITORY_URL;
  }

  return `${process.env.GITHUB_SERVER_URL || 'https://github.com'}/${getOriginRepository()}`;
}

function resolveTargetScope() {
  const fallbackScope = getOriginRepository().split('/')[0];
  const rawScope =
    process.env.GITHUB_PACKAGES_SCOPE || process.env.GITHUB_REPOSITORY_OWNER || fallbackScope;
  const normalizedScope = rawScope.replace(/^@/, '').trim().toLowerCase();

  if (!normalizedScope) {
    fail('Unable to resolve GitHub Packages scope. Set GITHUB_PACKAGES_SCOPE first.');
  }

  return normalizedScope;
}

function resolvePackageMetadata() {
  return PACKAGE_DIRECTORIES.map((relativeDir) => {
    const packageDir = path.join(rootDir, relativeDir);
    const manifest = readJson(path.join(packageDir, 'package.json'));

    if (manifest.private) {
      fail(`${relativeDir} is private and cannot be published to GitHub Packages.`);
    }

    return {
      relativeDir,
      packageDir,
      manifest,
      originalName: manifest.name,
      baseName: manifest.name.split('/')[1],
      version: manifest.version,
    };
  });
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

    return resolvedVersion;
  }

  if (workspaceRange.startsWith('^') || workspaceRange.startsWith('~')) {
    return `${workspaceRange[0]}${resolvedVersion}`;
  }

  return workspaceRange;
}

function validateArtifacts(packageInfo) {
  const files = Array.isArray(packageInfo.manifest.files) ? packageInfo.manifest.files : [];

  for (const fileEntry of files) {
    if (!existsSync(path.join(packageInfo.packageDir, fileEntry))) {
      fail(
        `${packageInfo.originalName} is missing publish artifact: ${fileEntry}. Run pnpm build:packages first.`,
      );
    }
  }
}

function rewriteDependencySection(section, nameMap, versionMap) {
  if (!section || typeof section !== 'object') {
    return section;
  }

  const nextSection = {};

  for (const [dependencyName, dependencyVersion] of Object.entries(section)) {
    const nextDependencyName = nameMap.get(dependencyName) || dependencyName;
    const resolvedVersion = versionMap.get(dependencyName);

    nextSection[nextDependencyName] = resolvedVersion
      ? rewriteWorkspaceProtocolVersion(dependencyVersion, resolvedVersion)
      : dependencyVersion;
  }

  return nextSection;
}

const TEXT_FILE_EXTENSIONS = new Set(['.js', '.cjs', '.mjs', '.d.ts', '.json', '.md']);

function rewritePackageReferencesInFile(filePath, nameMap) {
  const extension = path.extname(filePath);

  if (!TEXT_FILE_EXTENSIONS.has(extension)) {
    return;
  }

  let content = readFileSync(filePath, 'utf8');
  let changed = false;

  for (const [fromName, toName] of nameMap.entries()) {
    if (!content.includes(fromName)) {
      continue;
    }

    content = content.split(fromName).join(toName);
    changed = true;
  }

  if (changed) {
    writeFileSync(filePath, content);
  }
}

function rewritePackageReferencesInDirectory(directoryPath, nameMap) {
  for (const entry of readdirSync(directoryPath)) {
    const entryPath = path.join(directoryPath, entry);
    const entryStat = statSync(entryPath);

    if (entryStat.isDirectory()) {
      rewritePackageReferencesInDirectory(entryPath, nameMap);
      continue;
    }

    rewritePackageReferencesInFile(entryPath, nameMap);
  }
}

function rewriteChangesetPackageNameList(entries, nameMap) {
  if (!Array.isArray(entries)) {
    return entries;
  }

  return entries.map((entry) => {
    if (Array.isArray(entry)) {
      return rewriteChangesetPackageNameList(entry, nameMap);
    }

    if (typeof entry !== 'string') {
      return entry;
    }

    return nameMap.get(entry) || entry;
  });
}

function rewriteChangesetsConfig(config, nameMap) {
  return {
    ...config,
    fixed: rewriteChangesetPackageNameList(config.fixed, nameMap),
    linked: rewriteChangesetPackageNameList(config.linked, nameMap),
    ignore: rewriteChangesetPackageNameList(config.ignore, nameMap),
  };
}

function stageWorkspace(packageMetadata, targetScope, repositoryUrl) {
  const stagingRoot = mkdtempSync(path.join(tmpdir(), 'cvicse-gpr-'));
  const workspaceRoot = path.join(stagingRoot, 'workspace');
  const nameMap = new Map(
    packageMetadata.map((pkg) => [pkg.originalName, `@${targetScope}/${pkg.baseName}`]),
  );
  const versionMap = new Map(packageMetadata.map((pkg) => [pkg.originalName, pkg.version]));

  mkdirSync(workspaceRoot, { recursive: true });
  mkdirSync(path.join(workspaceRoot, '.changeset'), { recursive: true });

  writeJson(path.join(workspaceRoot, 'package.json'), {
    name: 'github-packages-stage',
    private: true,
    packageManager: readJson(path.join(rootDir, 'package.json')).packageManager,
  });
  const rootChangesetsConfig = readJson(path.join(rootDir, '.changeset', 'config.json'));
  writeJson(
    path.join(workspaceRoot, '.changeset', 'config.json'),
    rewriteChangesetsConfig(rootChangesetsConfig, nameMap),
  );
  writeFileSync(path.join(workspaceRoot, 'pnpm-workspace.yaml'), 'packages:\n  - packages/*\n');
  writeFileSync(
    path.join(workspaceRoot, '.npmrc'),
    [
      `@${targetScope}:registry=${TARGET_REGISTRY}`,
      '//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}',
      'always-auth=true',
    ].join('\n') + '\n',
  );

  for (const packageInfo of packageMetadata) {
    validateArtifacts(packageInfo);

    const targetDir = path.join(workspaceRoot, packageInfo.relativeDir);
    const targetManifestPath = path.join(targetDir, 'package.json');

    cpSync(packageInfo.packageDir, targetDir, {
      recursive: true,
      filter(sourcePath) {
        return !sourcePath.includes(`${path.sep}node_modules${path.sep}`);
      },
    });

    const stagedManifest = readJson(targetManifestPath);

    stagedManifest.name = nameMap.get(packageInfo.originalName);
    stagedManifest.publishConfig = {
      registry: TARGET_REGISTRY,
    };
    stagedManifest.repository = stagedManifest.repository || {
      type: 'git',
      url: `${repositoryUrl}.git`,
    };

    for (const field of DEPENDENCY_FIELDS) {
      stagedManifest[field] = rewriteDependencySection(stagedManifest[field], nameMap, versionMap);
    }

    writeJson(targetManifestPath, stagedManifest);
    rewritePackageReferencesInDirectory(targetDir, nameMap);
  }

  return {
    stagingRoot,
    workspaceRoot,
    nameMap,
  };
}

function publishWorkspace(workspaceRoot) {
  if (!process.env.NODE_AUTH_TOKEN) {
    fail('NODE_AUTH_TOKEN is required for GitHub Packages publish.');
  }

  const changesetBin = require.resolve('@changesets/cli/bin.js');
  const npmrcPath = path.join(workspaceRoot, '.npmrc');
  const result = spawnSync(process.execPath, [changesetBin, 'publish'], {
    cwd: workspaceRoot,
    env: {
      ...process.env,
      NPM_CONFIG_USERCONFIG: npmrcPath,
      npm_config_userconfig: npmrcPath,
    },
    stdio: 'inherit',
  });

  if (result.error) {
    fail(result.error.message);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

const targetScope = resolveTargetScope();
const repositoryUrl = resolveRepositoryUrl();
const packageMetadata = resolvePackageMetadata();
const stagedWorkspace = stageWorkspace(packageMetadata, targetScope, repositoryUrl);

console.log(`[release:github] repository: ${repositoryUrl}`);
console.log(`[release:github] target scope: @${targetScope}`);

for (const packageInfo of packageMetadata) {
  console.log(
    `[release:github] ${packageInfo.originalName}@${packageInfo.version} -> ${stagedWorkspace.nameMap.get(packageInfo.originalName)}@${packageInfo.version}`,
  );
}

if (dryRun) {
  console.log(`[release:github] dry-run staging path: ${stagedWorkspace.workspaceRoot}`);

  if (!keepStaging) {
    rmSync(stagedWorkspace.stagingRoot, { force: true, recursive: true });
  }

  process.exit(0);
}

try {
  publishWorkspace(stagedWorkspace.workspaceRoot);
} finally {
  if (!keepStaging) {
    rmSync(stagedWorkspace.stagingRoot, { force: true, recursive: true });
  }
}
