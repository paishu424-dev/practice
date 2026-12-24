const { expect } = require('@playwright/test');

class BasePage {

  constructor(page) {
    this.page = page;
  }

  async click(locator) {
    await locator.click();
  }

  async fill(locator, value) {
    await locator.fill(value);
  }

    async getText(locator) {
    await locator.getText();
  }

  async type(locator, value) {
    await locator.type(value);
  }

  async getText(locator) {
    return await locator.textContent();
  }

  async isVisible(locator) {
    return await locator.isVisible();
  }

  async waitForVisible(locator) {
    await expect(locator).toBeVisible();
  }

  async hover(locator) {
    await locator.hover();
  }

  async doubleClick(locator) {
    await locator.dblclick();
  }

  async rightClick(locator) {
    await locator.click({ button: 'right' });
  }

  async pressKey(locator, key) {
    await locator.press(key);
  }

  async selectDropdown(locator, value) {
    await locator.selectOption(value);
  }

  async uploadFile(locator, filePath) {
    await locator.setInputFiles(filePath);
  }

}

module.exports = BasePage;