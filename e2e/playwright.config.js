import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './specs',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://frontend', browserName: 'chromium', headless: true },
  retries: 0,
});
