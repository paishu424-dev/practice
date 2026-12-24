const BasePage = require('./BasePage');

class LoginPage extends BasePage {

  constructor(page) {
    super(page);

    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.invalidCredentialMessage = page.getByText('Invalid credentials');
  }

  async login(username, password) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async isInvalidCredentialDisplayed() {
    await this.waitForVisible(this.invalidCredentialMessage);
    return true;
  }

}

module.exports = LoginPage;