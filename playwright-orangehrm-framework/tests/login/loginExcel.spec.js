const { test, expect } = require('../../fixtures/baseFixture');
const ExcelReader = require('../../utils/ExcelReader');

const loginData = ExcelReader.readExcel('LoginData.xlsx', 'Login');

test.describe('Login Module - Excel Data Driven', () => {

  for (const data of loginData) {

    test(`${data.TC_ID} - Login Validation`, async ({ page, loginPage, dashboardPage }) => {

      await page.goto('/');

      await loginPage.login(data.Username, data.Password);

      if (data.Expected === 'Success') {

        await expect(page).toHaveURL(/dashboard/);

        expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();

      } else {

        await expect(page).not.toHaveURL(/dashboard/);

        expect(await loginPage.isInvalidCredentialDisplayed()).toBeTruthy();

      }

    });

  }

});