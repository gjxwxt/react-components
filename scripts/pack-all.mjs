import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { spawnSync } from 'node:child_process';

const PACK_TARGET_DIR = '.pack-artifacts';
const PACKAGES = [
  '@cvicse/react-components',
  '@cvicse/react-style-base',
  '@cvicse/icons',
  '@cvicse/react-utils',
  '@cvicse/config-react',
];

const rootDir = process.cwd();
const targetDir = path.resolve(rootDir, PACK_TARGET_DIR);

const runCommand = (command, args) => {
  const result = spawnSync(command, args, {
    cwd: rootDir,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
};

fs.rmSync(targetDir, { recursive: true, force: true });
fs.mkdirSync(targetDir, { recursive: true });

for (const pkg of PACKAGES) {
  console.log(`[pack:all] packing ${pkg}`);
  runCommand('pnpm', ['--filter', pkg, 'pack', '--pack-destination', `./${PACK_TARGET_DIR}`]);
}
