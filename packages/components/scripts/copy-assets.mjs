import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const sourceDir = path.resolve(process.cwd(), 'src/assets');
const targetDirs = [
  path.resolve(process.cwd(), 'dist/assets'),
  path.resolve(process.cwd(), 'dist-cjs/assets'),
];

if (!existsSync(sourceDir)) {
  process.exit(0);
}

for (const targetDir of targetDirs) {
  rmSync(targetDir, { recursive: true, force: true });
  mkdirSync(path.dirname(targetDir), { recursive: true });
  cpSync(sourceDir, targetDir, { recursive: true });
}
