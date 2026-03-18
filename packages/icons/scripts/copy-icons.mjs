import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.resolve(__dirname, '../src/assets/icons');
const distDir = path.resolve(__dirname, '../dist/assets/icons');

if (!fs.existsSync(srcDir)) {
  console.warn('[copy-icons] source icons dir not found, skip.');
  process.exit(0);
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });
fs.cpSync(srcDir, distDir, { recursive: true });

console.log('[copy-icons] copied icons to dist/assets/icons');
