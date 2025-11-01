import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './src/spec',
  testMatch: /.*\.spec\.ts$/,
  fullyParallel: true,
  retries: 1,
  timeout: 60000,
  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  reporter: [['list']],
});
