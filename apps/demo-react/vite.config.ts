import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { withWorkspaceAliasesForVite } from '@cvicse/config-react';

const workspaceRoot = path.resolve(__dirname, '../..');

export default defineConfig(
  withWorkspaceAliasesForVite(
    { workspaceRoot },
    {
      plugins: [react()],
      resolve: {
        alias: {
          '@cvicse/components': path.resolve(workspaceRoot, 'packages/components/src/index.ts'),
        },
      },
      server: {
        fs: {
          allow: [workspaceRoot],
        },
      },
      optimizeDeps: {
        exclude: ['@cvicse/components'],
      },
    },
  ),
);
