const { test, expect } = require('../../fixtures/baseFixture');
const ExcelReader = require('../../utils/ExcelReader');
const config = require('../../utils/yamlReader');

const leaveData = ExcelReader.readExcel('LeaveData.xlsx', 'ApplyLeave');

test.describe('Leave Module - Excel Data Driven', () => {

  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto('/');

    await loginPage.login(
      config.credentials.username,
      config.credentials.password
    );
  });

  for (const data of leaveData) {

    test(`${data.TC_ID} - Apply Leave`, async ({ leavePage }) => {

      await leavePage.navigateToLeave();
      await leavePage.openApplyLeave();

      await leavePage.applyLeave(data);

      await expect(leavePage.successToast).toBeVisible();

    });

  }

});