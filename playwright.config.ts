import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    //
    headless: !!process.env.CI,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [{
    name : 'saucedemo',
    testDir: './tests/saucedemo',
    use: {
      baseURL: 'https://www.saucedemo.com/',
      ...devices['Desktop Chrome'],
    },
  }]
});
 