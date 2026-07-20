#!/usr/bin/env node

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import {
  getRegistryAuthLines,
  resolveInstallRegistry,
  resolvePublishRegistry,
  fail,
} from './registry-config.mjs';

const [kind, outputPath, profile = 'internal'] = process.argv.slice(2);

if (!kind || !outputPath) {
  fail(
    'Usage: node scripts/write-ci-npmrc.mjs <install|publish> <output-path> [public|internal]',
    'ci-npmrc',
  );
}

if (!['install', 'publish'].includes(kind)) {
  fail(`Unsupported npmrc kind: ${kind}`, 'ci-npmrc');
}

if (!['public', 'internal'].includes(profile)) {
  fail(`Unsupported profile: ${profile}`, 'ci-npmrc');
}

const registry =
  kind === 'install' ? resolveInstallRegistry(profile) : resolvePublishRegistry(profile);
const lines = [`registry=${registry}`, ...getRegistryAuthLines(registry, { kind })];

mkdirSync(path.dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${lines.join('\n')}\n`);

console.log(`[ci-npmrc] kind: ${kind}`);
console.log(`[ci-npmrc] profile: ${profile}`);
console.log(`[ci-npmrc] registry: ${registry}`);
console.log(`[ci-npmrc] file: ${outputPath}`);
