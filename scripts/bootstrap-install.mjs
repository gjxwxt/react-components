#!/usr/bin/env node

import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { buildRegistryEnv, fail, getRegistryAuthLines } from './registry-config.mjs';

const args = process.argv.slice(2);
const separatorIndex = args.indexOf('--');
const profile = (separatorIndex === -1 ? args[0] : args.slice(0, separatorIndex)[0]) || 'public';
const command =
  separatorIndex === -1
    ? ['corepack', 'pnpm', 'install', '--frozen-lockfile']
    : args.slice(separatorIndex + 1);

const resolveCommandBinary = (value) => {
  if (process.platform !== 'win32') {
    return value;
  }

  if (value === 'corepack') {
    return 'corepack.cmd';
  }

  if (value === 'pnpm') {
    return 'pnpm.cmd';
  }

  if (value === 'npm') {
    return 'npm.cmd';
  }

  if (value === 'npx') {
    return 'npx.cmd';
  }

  return value;
};

if (!['public', 'internal'].includes(profile)) {
  fail(
    'Usage: node scripts/bootstrap-install.mjs <public|internal> [-- <command...>]',
    'bootstrap',
  );
}

if (command.length === 0) {
  fail('No command provided after `--`.', 'bootstrap');
}

const { env, installRegistry, publishRegistry } = buildRegistryEnv(profile);
const userConfigDir = mkdtempSync(join(tmpdir(), 'cvicse-bootstrap-'));
const userConfigPath = join(userConfigDir, '.npmrc');
const userConfigLines = [
  `registry=${installRegistry}`,
  ...getRegistryAuthLines(installRegistry, { kind: 'install' }),
];

console.log(`[bootstrap] profile: ${profile}`);
console.log(`[bootstrap] install registry: ${installRegistry}`);

if (profile === 'internal') {
  console.log(`[bootstrap] publish registry: ${publishRegistry}`);
}

writeFileSync(userConfigPath, `${userConfigLines.join('\n')}\n`);

try {
  // Windows 下 corepack/pnpm 通常以 .cmd shim 形式存在，直接 spawn 原始命令名会报 ENOENT。
  const result = spawnSync(resolveCommandBinary(command[0]), command.slice(1), {
    cwd: process.cwd(),
    env: {
      ...process.env,
      ...env,
      NPM_CONFIG_USERCONFIG: userConfigPath,
      npm_config_userconfig: userConfigPath,
    },
    stdio: 'inherit',
  });

  if (result.error) {
    fail(result.error.message, 'bootstrap');
  }

  process.exit(result.status ?? 1);
} finally {
  rmSync(userConfigDir, { force: true, recursive: true });
}
