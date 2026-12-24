const { test, expect } = require('../../fixtures/baseFixture');
const ExcelReader = require('../../utils/ExcelReader');
const config = require('../../utils/yamlReader');

const searchUserData = ExcelReader.readExcel('AdminData.xlsx', 'SearchUser');
const addUserData = ExcelReader.readExcel('AdminData.xlsx', 'AddUser');

test.describe('Admin Module - Excel Data', () => {

  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto('/');

    await loginPage.login(
      config.credentials.username,
      config.credentials.password
    );
  });

  // Search User
  for (const data of searchUserData) {

    test(`${data.TC_ID} - Search User`, async ({ adminPage }) => {

      await adminPage.navigateToAdmin();

      await adminPage.searchUser(data.Username);

      expect(await adminPage.verifyUserExists(data.Username)).toBeTruthy();

    });

  }

  // Open Add User Page
  for (const data of addUserData) {

    test(`${data.TC_ID} - Open Add User Page`, async ({ adminPage }) => {

      await adminPage.navigateToAdmin();

      await adminPage.clickAdd();

      await expect(adminPage.addUserHeading).toBeVisible();

    });

  }

});