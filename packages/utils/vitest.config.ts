import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov', 'cobertura'],
      include: ['src/**/*.ts'],
      exclude: ['**/tests/**', '**/*.d.ts'],
    },
  },
  resolve: {
    alias: [
      { find: /^@cvicse\/react-utils$/, replacement: path.resolve(__dirname, 'src/index.ts') },
      { find: /^\.\.\/src$/, replacement: path.resolve(__dirname, 'src/index.ts') },
      { find: /^(\.\.?\/.*)\.js$/, replacement: '$1.ts' },
    ],
  },
});
