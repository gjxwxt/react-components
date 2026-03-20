const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: __dirname,
  testMatch: /dynamic-form\.spec\.cjs/,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['line']],
  use: {
    headless: true,
    viewport: { width: 1536, height: 960 },
  },
});
