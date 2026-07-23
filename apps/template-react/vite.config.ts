import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import path from 'node:path';
import process from 'node:process';

const workspaceRoot = path.resolve(__dirname, '../..');
const isNodeModulePackage = (id: string, packageName: string) => {
  const normalized = id.replace(/\\/g, '/');
  return normalized.includes(`/node_modules/${packageName}/`);
};

export default defineConfig({
  base: process.env.VITE_PUBLIC_BASE_PATH || '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              isNodeModulePackage(id, 'echarts') ||
              isNodeModulePackage(id, 'echarts-for-react')
            ) {
              return 'vendor-echarts';
            }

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
