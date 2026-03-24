import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const workspaceRoot = path.resolve(__dirname, '../..');

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@cvicse\/components\/(.+)$/,
        replacement: path.resolve(workspaceRoot, 'packages/components/src/$1/index.ts'),
      },
      {
        find: '@cvicse/components',
        replacement: path.resolve(workspaceRoot, 'packages/components/src/index.ts'),
      },
      {
        find: '@cvicse/utils',
        replacement: path.resolve(workspaceRoot, 'packages/utils/src/index.ts'),
      },
      {
        find: /^@cvicse\/icons$/,
        replacement: path.resolve(workspaceRoot, 'packages/icons/src/index.ts'),
      },
      {
        find: '@cvicse/style-base',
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
      '@cvicse/components',
      '@cvicse/components/charts',
      '@cvicse/utils',
      '@cvicse/icons',
      '@cvicse/style-base',
    ],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('echarts') || id.includes('zrender') || id.includes('echarts-for-react')) {
            return 'charts-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
