const { test, expect } = require('../../fixtures/baseFixture');
const config = require('../../utils/yamlReader');

test.beforeEach(async ({ page, loginPage }) => {
  await page.goto('/');

  await loginPage.login(
    config.credentials.username,
    config.credentials.password
  );
});

test('Verify Admin Login', async ({ dashboardPage }) => {
  await expect(dashboardPage.dashboardHeading).toBeVisible();
});