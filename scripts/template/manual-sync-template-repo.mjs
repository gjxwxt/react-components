#!/usr/bin/env node

import { execFileSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, '../..');

function fail(message) {
  console.error(`[template:manual-sync] ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const options = {
    target: 'github',
    branch: 'main',
    repository: '',
    scope: '',
    repoUrl: '',
    dryRun: false,
    output: path.join(rootDir, 'work', 'template-manual-sync'),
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

    if (key === 'repo-url') {
      options.repoUrl = value;
    } else {
      options[key] = value;
    }

    index += 1;
  }

  return options;
}

function runNodeScript(relativeScriptPath, scriptArgs) {
  execFileSync('node', [path.join(rootDir, relativeScriptPath), ...scriptArgs], {
    cwd: rootDir,
    stdio: 'inherit',
    env: process.env,
  });
}

function resolveRepository(options) {
  if (options.repository) {
    return options.repository;
  }

  if (options.target === 'gitlab') {
    return process.env.TEMPLATE_REPO || 'infor/template-react-starter';
  }

  return process.env.TEMPLATE_REPO || 'gjxwxt/template-react-starter';
}

function resolveScope(options) {
  if (options.scope) {
    return options.scope.replace(/^@/, '');
  }

  if (options.target === 'gitlab') {
    return (process.env.TEMPLATE_PACKAGES_SCOPE || process.env.PACKAGES_SCOPE || 'cvicse').replace(
      /^@/,
      '',
    );
  }

  return (process.env.GITHUB_PACKAGES_SCOPE || process.env.GITHUB_REPOSITORY_OWNER || 'gjxwxt')
    .replace(/^@/, '')
    .toLowerCase();
}

function resolveRepositoryUrl(options, repository) {
  if (options.repoUrl) {
    return options.repoUrl;
  }

  if (options.target === 'gitlab') {
    const serverUrl = process.env.CI_SERVER_URL || process.env.TEMPLATE_REPO_SERVER_URL;

    if (!serverUrl) {
      fail('GitLab sync requires --repo-url or CI_SERVER_URL/TEMPLATE_REPO_SERVER_URL.');
    }

    return `${serverUrl.replace(/\/$/, '')}/${repository}.git`;
  }

  return `https://github.com/${repository}.git`;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const repository = resolveRepository(options);
  const scope = resolveScope(options);
  const repoUrl = resolveRepositoryUrl(options, repository);
  const shortSha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
    cwd: rootDir,
    encoding: 'utf8',
  }).trim();

  runNodeScript('scripts/template/export-template-repo.mjs', [
    '--target',
    options.target,
    '--output',
    options.output,
    '--repository',
    repository,
    '--scope',
    scope,
  ]);

  const syncArgs = [
    path.join(rootDir, 'scripts/template/sync-template-repo.mjs'),
    '--source',
    options.output,
    '--repo-url',
    repoUrl,
    '--branch',
    options.branch,
    '--commit-message',
    `chore(template): manual sync from react-components@${shortSha}`,
  ];

  if (options.dryRun) {
    syncArgs.push('--dry-run');
  }

  execFileSync('node', syncArgs, {
    cwd: rootDir,
    stdio: 'inherit',
    env: process.env,
  });
}

main();
