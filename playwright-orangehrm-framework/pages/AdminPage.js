const BasePage = require('./BasePage');

class AdminPage extends BasePage {

  constructor(page) {
    super(page);

    // Navigation
    this.adminMenu = page.getByRole('link', { name: 'Admin' });
    this.systemUsersHeading = page.getByRole('heading', { name: 'System Users' });
    this.addUserHeading = page.getByRole('heading', { name: 'Add User' });

    // Search
    this.usernameInput = page.locator('//label[text()="Username"]/../following-sibling::div/input');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });

    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');
    this.noRecords = page.getByText('No Records Found');

    // Add User
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.userRole = page.locator('(//div[contains(@class,"oxd-select-text")])[1]');
    this.employeeName = page.getByPlaceholder('Type for hints...');
    this.status = page.locator('(//div[contains(@class,"oxd-select-text")])[2]');
    this.newUsername = page.locator('//label[text()="Username"]/../following-sibling::div/input');
    this.password = page.locator('input[type="password"]').first();
    this.confirmPassword = page.locator('input[type="password"]').last();
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.successToast = page.locator('.oxd-toast');
  }

  async navigateToAdmin() {
    await this.click(this.adminMenu);
    await this.waitForVisible(this.systemUsersHeading);
  }

  async searchUser(username) {
    await this.fill(this.usernameInput, username);
    await this.click(this.searchButton);

    await this.page.waitForLoadState('networkidle');
  }

  async verifyUserExists(username) {

    if (await this.noRecords.isVisible().catch(() => false)) {
      return false;
    }

    await this.tableRows.first().waitFor();

    const rows = await this.tableRows.allTextContents();

    return rows.some(row =>
      row.toLowerCase().includes(username.toLowerCase())
    );
  }

  async clickAdd() {
    await this.click(this.addButton);
  }

  async addUser(user) {
    await this.click(this.userRole);
    await this.page.locator('.oxd-select-dropdown').getByText(user.role, { exact: true }).click();

    await this.fill(this.employeeName, user.employeeName);
    await this.page.locator('.oxd-autocomplete-option').first().click();

    await this.click(this.status);
    await this.page.locator('.oxd-select-dropdown').getByText(user.status, { exact: true }).click();

    await this.fill(this.newUsername, user.username);
    await this.fill(this.password, user.password);
    await this.fill(this.confirmPassword, user.password);

    await this.click(this.saveButton);
  }

}

module.exports = AdminPage;