import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const sourceDir = path.resolve(process.cwd(), 'src/assets');
const targetDir = path.resolve(process.cwd(), 'dist/assets');

if (!existsSync(sourceDir)) {
  process.exit(0);
}

rmSync(targetDir, { recursive: true, force: true });
mkdirSync(path.dirname(targetDir), { recursive: true });
cpSync(sourceDir, targetDir, { recursive: true });
