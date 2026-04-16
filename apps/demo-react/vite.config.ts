import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const workspaceRoot = path.resolve(__dirname, '../..');

export default defineConfig({
  plugins: [react()],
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
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (
            id.includes('echarts') ||
            id.includes('zrender') ||
            id.includes('echarts-for-react')
          ) {
            return 'charts-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
