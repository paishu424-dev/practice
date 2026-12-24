# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin\admin.spec.js >> Admin Module >> Verify existing Admin user can be searched successfully
- Location: tests\admin\admin.spec.js:40:5

# Error details

```
TypeError: Cannot read properties of undefined (reading 'title')
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [active] [ref=e23]
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
        - separator [ref=e35]
        - paragraph [ref=e37]: Or login with
        - generic "Akshay" [ref=e39] [cursor=pointer]:
          - paragraph [ref=e40]: Akshay
      - generic [ref=e41]:
        - generic [ref=e42]:
          - link [ref=e43] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e49] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e52] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e55]:
          - paragraph [ref=e56]: OrangeHRM OS 5.9
          - paragraph [ref=e57]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e58] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e60]
```

# Test source

```ts
  1  | const BasePage = require('./BasePage');
  2  | const Logger = require('../utilities/Logger');
  3  | const ScreenshotUtil = require('../utilities/ScreenshotUtil');
  4  | 
  5  | class LoginPage extends BasePage {
  6  | 
  7  |     constructor(page) {
  8  | 
  9  |         super(page);
  10 | 
  11 |         this.usernameInput = page.getByPlaceholder('Username');
  12 |         this.passwordInput = page.getByPlaceholder('Password');
  13 |         this.loginButton = page.getByRole('button', { name: 'Login' });
  14 | 
  15 |         this.invalidCredentialMessage =
  16 |             page.getByText('Invalid credentials');
  17 | 
  18 |     }
  19 | 
  20 |     async login(username, password, testInfo) {
  21 | 
  22 |         Logger.info('Waiting for Username field');
  23 | 
  24 |         await this.waitForVisible(this.usernameInput);
  25 | 
  26 |         await ScreenshotUtil.capture(
  27 |             this.page,
> 28 |             testInfo.title,
     |                      ^ TypeError: Cannot read properties of undefined (reading 'title')
  29 |             '01_Login_Page'
  30 |         );
  31 | 
  32 |         Logger.info(`Entering username: ${username}`);
  33 | 
  34 |         await this.fill(this.usernameInput, username);
  35 | 
  36 |         Logger.info('Entering password');
  37 | 
  38 |         await this.fill(this.passwordInput, password);
  39 | 
  40 |         await ScreenshotUtil.capture(
  41 |             this.page,
  42 |             testInfo.title,
  43 |             '02_Login_Details_Entered'
  44 |         );
  45 | 
  46 |         Logger.info('Clicking Login button');
  47 | 
  48 |         await this.click(this.loginButton);
  49 | 
  50 |         Logger.success('Login action completed');
  51 | 
  52 |     }
  53 | 
  54 |     async isInvalidCredentialDisplayed(testInfo) {
  55 | 
  56 |         Logger.info('Verifying Invalid Credentials message');
  57 | 
  58 |         await this.waitForVisible(
  59 |             this.invalidCredentialMessage
  60 |         );
  61 | 
  62 |         await ScreenshotUtil.capture(
  63 |             this.page,
  64 |             testInfo.title,
  65 |             '03_Invalid_Credentials'
  66 |         );
  67 | 
  68 |         Logger.success(
  69 |             'Invalid Credentials message is displayed'
  70 |         );
  71 | 
  72 |         return true;
  73 | 
  74 |     }
  75 | 
  76 | }
  77 | 
  78 | module.exports = LoginPage;
```