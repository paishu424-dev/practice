const BasePage = require('./BasePage');

class LeavePage extends BasePage {

  constructor(page) {
    super(page);

    // Navigation
    this.leaveMenu = page.getByRole('link', { name: 'Leave' });
    this.leaveHeading = page.getByRole('heading', { name: 'Leave List', exact: true });

    // Apply Leave
    this.applyMenu = page.getByRole('link', { name: 'Apply' });
    this.leaveType = page.locator('.oxd-select-text').first();
    this.fromDate = page.locator('input').nth(1);
    this.toDate = page.locator('input').nth(2);
    this.comment = page.locator('textarea');
    this.applyButton = page.getByRole('button', { name: 'Apply' });

    // Assign Leave
    this.assignMenu = page.getByRole('link', { name: 'Assign Leave' });
    this.employeeName = page.getByPlaceholder('Type for hints...');
    this.assignType = page.locator('.oxd-select-text').first();
    this.assignButton = page.getByRole('button', { name: 'Assign' });

    // Leave List
    this.leaveListMenu = page.getByRole('link', { name: 'Leave List' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });

    this.leaveRows = page.locator('.oxd-table-body .oxd-table-row');
    this.noRecords = page.getByText('No Records Found');

    this.successToast = page.locator('.oxd-toast');
  }

  async navigateToLeave() {
    await this.click(this.leaveMenu);
    await this.waitForVisible(this.leaveHeading);
  }

  async isLeavePageDisplayed() {
    await this.waitForVisible(this.leaveHeading);
    return true;
  }

  async openApplyLeave() {
    await this.click(this.applyMenu);
    await this.waitForVisible(this.applyButton);
  }

  async applyLeave(data) {
    await this.click(this.leaveType);
    await this.page.getByText(data.LeaveType, { exact: true }).click();

    await this.fill(this.fromDate, data.FromDate);
    await this.fill(this.toDate, data.ToDate);
    await this.fill(this.comment, data.Comment);

    await this.click(this.applyButton);
  }

  async openAssignLeave() {
    await this.click(this.assignMenu);
    await this.waitForVisible(this.assignButton);
  }

  async assignLeave(data) {
    await this.fill(this.employeeName, data.EmployeeName);
    await this.page.locator('.oxd-autocomplete-option').first().click();

    await this.click(this.assignType);
    await this.page.getByText(data.LeaveType, { exact: true }).click();

    await this.fill(this.fromDate, data.FromDate);
    await this.fill(this.toDate, data.ToDate);
    await this.fill(this.comment, data.Comment);

    await this.click(this.assignButton);
  }

  async openLeaveList() {
    await this.click(this.leaveListMenu);
    await this.waitForVisible(this.leaveHeading);
  }

  async searchLeave() {
    await this.click(this.searchButton);
    await this.page.waitForLoadState('networkidle');
  }

  async resetLeaveSearch() {
    await this.click(this.resetButton);
  }

  async verifyLeaveRecordsExist() {

    if (await this.noRecords.isVisible().catch(() => false)) {
      return false;
    }

    await this.leaveRows.first().waitFor();

    return (await this.leaveRows.count()) > 0;
  }

  async verifySuccessMessage() {
    await this.waitForVisible(this.successToast);
    return true;
  }

}

module.exports = LeavePage;