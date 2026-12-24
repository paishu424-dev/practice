const { defineConfig } = require('@playwright/test');
const config = require('./utils/yamlReader');
module.exports = defineConfig({

  testDir: './tests',
  timeout: 60000,
  retries: 1,
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['allure-playwright', {
      outputFolder: 'reports/allure-results',
      detail: true,
      suiteTitle: true
    }]
  ],
  use: {
    baseURL: config.application.baseURL,
    browserName: config.browser.name,
    headless: config.browser.headless,
    navigationTimeout: config.timeouts.navigation,
    actionTimeout: config.timeouts.action,
    screenshot: config.reports.screenshots ? 'only-on-failure' : 'off',
    video: config.reports.videos ? 'retain-on-failure' : 'off',
    trace: config.reports.traces ? 'retain-on-failure' : 'off'
  }

});