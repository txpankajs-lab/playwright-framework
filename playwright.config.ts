import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  timeout: 30000,

  use: {
    headless: false,

    launchOptions: {
      slowMo: 1000,
    },

    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chrome',

      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
    },
  ],

});