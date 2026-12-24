const { test, expect } = require('../../fixtures/baseFixture');
const config = require('../../utils/yamlReader');

test.describe('Leave Module', () => {

  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto('/');

    await loginPage.login(
      config.credentials.username,
      config.credentials.password
    );
  });

  test('Verify Leave module opens successfully', async ({ leavePage }) => {
    await leavePage.navigateToLeave();

    await expect(leavePage.leaveHeading).toBeVisible();
  });

  test('Verify Leave List is displayed', async ({ leavePage }) => {
    await leavePage.navigateToLeave();

    await leavePage.openLeaveList();
    await leavePage.searchLeave();

    expect(await leavePage.verifyLeaveRecordsExist()).toBeTruthy();
  });

  test('Verify Apply Leave page opens successfully', async ({ leavePage }) => {
    await leavePage.navigateToLeave();

    await leavePage.openApplyLeave();

    await expect(leavePage.applyButton).toBeVisible();
  });

  test('Verify Assign Leave page opens successfully', async ({ leavePage }) => {
    await leavePage.navigateToLeave();

    await leavePage.openAssignLeave();

    await expect(leavePage.assignButton).toBeVisible();
  });

});