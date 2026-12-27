const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.', testMatch: 'login.spec.js',
  forbidOnly: true,
  workers: 1,
  retries: 0,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    browserName: 'chromium',
    testIdAttribute: 'data-test',
    viewport: { width: 1280, height: 800 },
    screenshot: 'on'
  }
});
