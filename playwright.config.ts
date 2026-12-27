import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 30000,
  globalSetup: './tests/setup.mjs',
  outputDir: '../../work/afterform-test-results',
  use: { baseURL: 'http://127.0.0.1:4176', channel: 'chrome', headless: true, viewport: { width: 1440, height: 900 } },
});
