#!/usr/bin/env node

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import process from 'node:process';

function fail(message) {
  console.error(`[release:gitlab] ${message}`);
  process.exit(1);
}

function runGit(args) {
  return execFileSync('git', args, {
    cwd: process.cwd(),
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function parseArgs(argv) {
  const args = argv.slice(2);
  const planFlagIndex = args.indexOf('--plan-file');

  if (planFlagIndex === -1 || !args[planFlagIndex + 1]) {
    fail('Usage: node scripts/finalize-gitlab-release.mjs --plan-file <path>');
  }

  return {
    dryRun: args.includes('--dry-run'),
    planFile: args[planFlagIndex + 1],
  };
}

function readPlan(planFile) {
  try {
    const payload = JSON.parse(readFileSync(planFile, 'utf8'));
    const plan = Array.isArray(payload.plan) ? payload.plan : [];

    if (plan.length === 0) {
      fail('Release plan is empty.');
    }

    return plan;
  } catch (error) {
    fail(`Unable to read release plan: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function resolveRequiredEnv(name, fallback) {
  const value = process.env[name] || fallback;

  if (!value) {
    fail(`${name} is required.`);
  }

  return value;
}

function resolveRemoteUrl() {
  const token = resolveRequiredEnv('GITLAB_RELEASE_TOKEN');
  const username = process.env.GITLAB_RELEASE_USERNAME || 'oauth2';
  const projectUrl =
    process.env.CI_PROJECT_URL ||
    (() => {
      const serverUrl = resolveRequiredEnv('CI_SERVER_URL');
      const projectPath = resolveRequiredEnv('CI_PROJECT_PATH');
      return `${serverUrl}/${projectPath}`;
    })();

  const remoteUrl = new URL(projectUrl.endsWith('.git') ? projectUrl : `${projectUrl}.git`);
  remoteUrl.username = username;
  remoteUrl.password = token;
  return remoteUrl.toString();
}

function configureGitIdentity() {
  const name = process.env.GITLAB_RELEASE_GIT_NAME || 'cvicse release bot';
  const email = process.env.GITLAB_RELEASE_GIT_EMAIL || 'ci@inforbus.com';

  runGit(['config', 'user.name', name]);
  runGit(['config', 'user.email', email]);
}

function stageAndCommitRelease(commitMessage) {
  runGit(['add', '--update']);

  try {
    runGit(['diff', '--cached', '--quiet']);
    fail('No tracked release files were staged. Check `pnpm release:version` output first.');
  } catch (error) {
    if (error && typeof error === 'object' && 'status' in error && error.status === 1) {
      // `git diff --cached --quiet` 返回 1 说明存在待提交变更，这里继续提交流程。
    } else {
      fail(
        `Unable to inspect staged release files: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  runGit(['commit', '-m', commitMessage]);
  return runGit(['rev-parse', 'HEAD']);
}

function createLocalTags(plan, targetSha) {
  for (const entry of plan) {
    runGit(['tag', entry.tagName, targetSha]);
    console.log(`[release:gitlab] created local tag: ${entry.tagName}`);
  }
}

function pushReleaseRefs(plan) {
  const branch = resolveRequiredEnv('CI_COMMIT_BRANCH');
  const remoteUrl = resolveRemoteUrl();
  const tagRefs = plan.map((entry) => `refs/tags/${entry.tagName}`);

  runGit(['remote', 'set-url', 'origin', remoteUrl]);
  runGit(['push', '--atomic', 'origin', `HEAD:${branch}`, ...tagRefs]);
}

async function gitlabRequest(pathname, options = {}) {
  const apiUrl = resolveRequiredEnv('CI_API_V4_URL');
  const token = resolveRequiredEnv('GITLAB_RELEASE_TOKEN');
  const response = await globalThis.fetch(`${apiUrl}${pathname}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      'PRIVATE-TOKEN': token,
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (options.allow404 && response.status === 404) {
    return null;
  }

  if (!response.ok) {
    const errorText = await response.text();
    fail(`${options.method || 'GET'} ${pathname} failed: ${response.status} ${errorText}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

async function upsertGitLabRelease(entry, targetSha) {
  const projectId = encodeURIComponent(resolveRequiredEnv('CI_PROJECT_ID'));
  const encodedTag = encodeURIComponent(entry.tagName);
  const createPayload = {
    description: entry.body,
    name: entry.tagName,
    ref: targetSha,
    tag_name: entry.tagName,
  };
  const updatePayload = {
    description: entry.body,
    name: entry.tagName,
  };

  const existingRelease = await gitlabRequest(`/projects/${projectId}/releases/${encodedTag}`, {
    allow404: true,
  });

  if (existingRelease) {
    await gitlabRequest(`/projects/${projectId}/releases/${encodedTag}`, {
      method: 'PUT',
      body: updatePayload,
    });
    console.log(`[release:gitlab] updated release: ${entry.tagName}`);
    return;
  }

  await gitlabRequest(`/projects/${projectId}/releases`, {
    method: 'POST',
    body: createPayload,
  });
  console.log(`[release:gitlab] created release: ${entry.tagName}`);
}

async function main() {
  const { dryRun, planFile } = parseArgs(process.argv);
  const plan = readPlan(planFile);
  const commitMessage =
    process.env.GITLAB_RELEASE_COMMIT_MESSAGE || 'chore(release): version packages [skip ci]';

  configureGitIdentity();

  const targetSha = stageAndCommitRelease(commitMessage);
  createLocalTags(plan, targetSha);

  if (dryRun) {
    console.log('[release:gitlab] dry-run enabled, skip remote push and GitLab Release API.');
    return;
  }

  pushReleaseRefs(plan);

  for (const entry of plan) {
    await upsertGitLabRelease(entry, targetSha);
  }
}

await main();
