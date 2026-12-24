const BasePage = require('./BasePage');

class DashboardPage extends BasePage {

  constructor(page) {
    super(page);

    this.dashboardHeading = page.getByRole('heading', {
      name: 'Dashboard'
    });
  }

  async isDashboardDisplayed() {
    await this.waitForVisible(this.dashboardHeading);
    return true;
  }

}

module.exports = DashboardPage;