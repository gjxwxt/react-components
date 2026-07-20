#!/usr/bin/env node

import process from 'node:process';

import { normalizeReleasePlanFromPublishedPackages } from './release-metadata.mjs';

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const rootDir = process.cwd();

function fail(message) {
  console.error(`[release:github:meta] ${message}`);
  process.exit(1);
}

function readJson(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    fail('Invalid PUBLISHED_PACKAGES_JSON payload.');
  }
}

function resolveRepository() {
  const repository = process.env.GITHUB_REPOSITORY;

  if (!repository) {
    fail('GITHUB_REPOSITORY is required.');
  }

  return repository;
}

function resolveToken() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

  if (!token && !dryRun) {
    fail('GITHUB_TOKEN is required.');
  }

  return token;
}

function resolveTargetSha() {
  const targetSha = process.env.RELEASE_TARGET_SHA || process.env.GITHUB_SHA;

  if (!targetSha) {
    fail('GITHUB_SHA or RELEASE_TARGET_SHA is required.');
  }

  return targetSha;
}

function resolvePublishedPackages() {
  const payload = process.env.PUBLISHED_PACKAGES_JSON;

  if (!payload) {
    fail('PUBLISHED_PACKAGES_JSON is required.');
  }

  const packages = readJson(payload);

  if (!Array.isArray(packages) || packages.length === 0) {
    fail('PUBLISHED_PACKAGES_JSON must be a non-empty array.');
  }

  return packages;
}

async function githubRequest(pathname, options = {}) {
  const response = await globalThis.fetch(
    `${process.env.GITHUB_API_URL || 'https://api.github.com'}${pathname}`,
    {
      method: options.method || 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${resolveToken()}`,
        'Content-Type': 'application/json',
        'User-Agent': 'cvicse-release-bot',
        ...(options.headers || {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    },
  );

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

async function ensureTag(repository, tagName, targetSha) {
  const existingRef = await githubRequest(
    `/repos/${repository}/git/ref/${encodeURIComponent(`tags/${tagName}`)}`,
    {
      allow404: true,
    },
  );

  if (existingRef) {
    console.log(`[release:github:meta] tag exists: ${tagName}`);
    return;
  }

  await githubRequest(`/repos/${repository}/git/refs`, {
    method: 'POST',
    body: {
      ref: `refs/tags/${tagName}`,
      sha: targetSha,
    },
  });

  console.log(`[release:github:meta] created tag: ${tagName}`);
}

async function upsertRelease(repository, tagName, targetSha, body, prerelease) {
  const existingRelease = await githubRequest(
    `/repos/${repository}/releases/tags/${encodeURIComponent(tagName)}`,
    { allow404: true },
  );
  const payload = {
    tag_name: tagName,
    target_commitish: targetSha,
    name: tagName,
    body,
    draft: false,
    prerelease,
  };

  if (existingRelease) {
    await githubRequest(`/repos/${repository}/releases/${existingRelease.id}`, {
      method: 'PATCH',
      body: payload,
    });
    console.log(`[release:github:meta] updated release: ${tagName}`);
    return;
  }

  await githubRequest(`/repos/${repository}/releases`, {
    method: 'POST',
    body: payload,
  });
  console.log(`[release:github:meta] created release: ${tagName}`);
}

function normalizeReleasePlan() {
  return normalizeReleasePlanFromPublishedPackages(resolvePublishedPackages(), rootDir);
}

const repository = resolveRepository();
const releasePlan = normalizeReleasePlan();
const targetSha = resolveTargetSha();

if (releasePlan.length === 0) {
  fail('No supported published packages were found.');
}

for (const entry of releasePlan) {
  console.log(
    `[release:github:meta] ${entry.externalName}@${entry.version} -> ${entry.tagName} (${targetSha})`,
  );
}

if (dryRun) {
  process.exit(0);
}

resolveToken();

for (const entry of releasePlan) {
  await ensureTag(repository, entry.tagName, targetSha);
  await upsertRelease(repository, entry.tagName, targetSha, entry.body, entry.prerelease);
}
