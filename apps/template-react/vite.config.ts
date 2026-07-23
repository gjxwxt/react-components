import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import path from 'node:path';
import process from 'node:process';

const workspaceRoot = path.resolve(__dirname, '../..');

export default defineConfig({
  base: process.env.VITE_PUBLIC_BASE_PATH || '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // 模板预览优先保证运行时稳定，三方依赖统一收敛到一个 vendor chunk。
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
  resolve: {
    alias: [
      {
        find: /^@cvicse\/react-components\/(.+)$/,
        replacement: path.resolve(workspaceRoot, 'packages/components/src/$1/index.ts'),
      },
      {
        find: '@cvicse/react-components',
        replacement: path.resolve(workspaceRoot, 'packages/components/src/index.ts'),
      },
      {
        find: '@cvicse/react-utils',
        replacement: path.resolve(workspaceRoot, 'packages/utils/src/index.ts'),
      },
      {
        find: /^@cvicse\/icons$/,
        replacement: path.resolve(workspaceRoot, 'packages/icons/src/index.ts'),
      },
      {
        find: '@cvicse/react-style-base',
        replacement: path.resolve(workspaceRoot, 'packages/style-base/index.css'),
      },
    ],
  },
  server: {
    fs: {
      allow: [workspaceRoot],
    },
    watch: {
      usePolling: true,
      interval: 120,
    },
  },
  optimizeDeps: {
    exclude: [
      '@cvicse/react-components',
      '@cvicse/react-components/charts',
      '@cvicse/react-utils',
      '@cvicse/icons',
      '@cvicse/react-style-base',
    ],
  },
});
