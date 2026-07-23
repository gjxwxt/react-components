#!/usr/bin/env node

import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';

function fail(message) {
  console.error(`[template:sync] ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const options = {
    branch: 'main',
    dryRun: false,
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

function run(command, commandArgs, options = {}) {
  const result = spawnSync(command, commandArgs, {
    cwd: options.cwd,
    env: options.env || process.env,
    encoding: 'utf8',
    stdio: options.stdio || 'pipe',
    shell: process.platform === 'win32',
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

function ensureRepositoryCheckout(targetDir, repositoryUrl, branch) {
  if (existsSync(path.join(targetDir, '.git'))) {
    return;
  }

  const cloneResult = spawnSync(
    'git',
    ['clone', '--depth', '1', '--branch', branch, repositoryUrl, targetDir],
    {
      encoding: 'utf8',
      stdio: 'pipe',
      shell: process.platform === 'win32',
    },
  );

  if (cloneResult.status === 0) {
    return;
  }

  rmSync(targetDir, { recursive: true, force: true });
  run('git', ['init', targetDir]);
  run('git', ['-C', targetDir, 'remote', 'add', 'origin', repositoryUrl]);
  run('git', ['-C', targetDir, 'checkout', '-b', branch]);
}

function replaceRepositoryContent(sourceDir, targetDir) {
  for (const entry of readdirSync(targetDir, { withFileTypes: true })) {
    if (entry.name === '.git') {
      continue;
    }

    rmSync(path.join(targetDir, entry.name), { recursive: true, force: true });
  }

  for (const entry of readdirSync(sourceDir, { withFileTypes: true })) {
    cpSync(path.join(sourceDir, entry.name), path.join(targetDir, entry.name), {
      recursive: true,
    });
  }
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const sourceDir = path.resolve(process.cwd(), options.source || '');
  const repositoryUrl = options['repo-url'] || options.repository;
  const branch = options.branch || 'main';
  const commitMessage =
    options['commit-message'] ||
    `chore(template): sync from ${process.env.CI_COMMIT_SHA || process.env.GITHUB_SHA || 'local'}`;
  const authorName =
    process.env.GIT_AUTHOR_NAME || process.env.GITLAB_USER_NAME || 'github-actions[bot]';
  const authorEmail =
    process.env.GIT_AUTHOR_EMAIL ||
    process.env.GITLAB_USER_EMAIL ||
    '41898282+github-actions[bot]@users.noreply.github.com';
  const targetDir = options.workdir || mkdtempSync(path.join(tmpdir(), 'template-repo-sync-'));

  if (!repositoryUrl) {
    fail('Missing required --repo-url argument.');
  }

  if (!existsSync(sourceDir)) {
    fail(`Source directory not found: ${sourceDir}`);
  }

  ensureRepositoryCheckout(targetDir, repositoryUrl, branch);
  replaceRepositoryContent(sourceDir, targetDir);

  run('git', ['config', 'user.name', authorName], { cwd: targetDir });
  run('git', ['config', 'user.email', authorEmail], { cwd: targetDir });
  run('git', ['add', '-A'], { cwd: targetDir });

  const stagedDiff = run('git', ['diff', '--cached', '--name-only'], { cwd: targetDir }).trim();

  if (!stagedDiff) {
    console.log('[template:sync] no changes to push.');
    return;
  }

  console.log(`[template:sync] staged changes:\n${stagedDiff}`);

  if (options.dryRun) {
    console.log('[template:sync] dry-run complete.');
    return;
  }

  run('git', ['commit', '-m', commitMessage], { cwd: targetDir });
  run('git', ['push', 'origin', `HEAD:${branch}`], { cwd: targetDir, stdio: 'inherit' });

  console.log(`[template:sync] synced ${sourceDir} -> ${repositoryUrl} (${branch})`);
}

main();
