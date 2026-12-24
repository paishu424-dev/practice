const base = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const AdminPage = require('../pages/AdminPage');
const LeavePage = require('../pages/LeavePage');

exports.test = base.test.extend({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  adminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },

  leavePage: async ({ page }, use) => {
    await use(new LeavePage(page));
  }

});

exports.expect = base.expect;