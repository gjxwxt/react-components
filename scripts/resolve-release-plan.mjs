#!/usr/bin/env node

import { writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

import { resolveReleasePlanFromWorktree } from './release-metadata.mjs';

function fail(message) {
  console.error(`[release:plan] ${message}`);
  process.exit(1);
}

const args = process.argv.slice(2);
const outputFlagIndex = args.indexOf('--output');
const outputPath =
  outputFlagIndex >= 0 && args[outputFlagIndex + 1]
    ? args[outputFlagIndex + 1]
    : path.join(process.cwd(), '.ci-release-plan.json');
const baseRefFlagIndex = args.indexOf('--base-ref');
const baseRef =
  baseRefFlagIndex >= 0 && args[baseRefFlagIndex + 1] ? args[baseRefFlagIndex + 1] : 'HEAD';
const allowEmpty = args.includes('--allow-empty');

const plan = resolveReleasePlanFromWorktree(process.cwd(), { baseRef });

if (plan.length === 0) {
  if (!allowEmpty) {
    fail('No package version changes detected after `pnpm release:version`.');
  }

  writeFileSync(
    outputPath,
    `${JSON.stringify(
      {
        baseRef,
        createdAt: new Date().toISOString(),
        plan: [],
      },
      null,
      2,
    )}\n`,
  );

  console.log(`[release:plan] no package version changes detected from ${baseRef}.`);
  console.log(`[release:plan] output: ${outputPath}`);
  process.exit(0);
}

writeFileSync(
  outputPath,
  `${JSON.stringify(
    {
      baseRef,
      createdAt: new Date().toISOString(),
      plan,
    },
    null,
    2,
  )}\n`,
);

for (const entry of plan) {
  console.log(
    `[release:plan] ${entry.internalName}: ${entry.previousVersion} -> ${entry.version} (${entry.tagName})`,
  );
}

console.log(`[release:plan] output: ${outputPath}`);
