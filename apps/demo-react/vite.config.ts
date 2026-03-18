import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@cvicse/icons': path.resolve(__dirname, '../../packages/icons/src/index.ts'),
    },
  },
});
