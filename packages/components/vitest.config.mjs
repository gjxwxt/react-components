import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const workspaceRoot = path.resolve(__dirname, '../..');

export default defineConfig({
  resolve: {
    alias: {
      '@cvicse/react-utils': path.resolve(workspaceRoot, 'packages/utils/dist/index.js'),
      '@cvicse/react-style-base': path.resolve(workspaceRoot, 'packages/style-base/index.css'),
    },
  },
  server: {
    fs: {
      allow: [workspaceRoot],
    },
  },
  test: {
    environment: 'jsdom',
  },
});
