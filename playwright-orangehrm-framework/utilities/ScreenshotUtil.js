const fs = require('fs');
const path = require('path');

class ScreenshotUtil {

  static async capture(page, testTitle, stepName) {

    const folder = testTitle.replace(/[<>:"/\\|?*]/g, '').replace(/\s+/g, '_');

    const dir = path.join('screenshots', folder);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    await page.screenshot({
      path: path.join(dir, `${stepName}.png`)
    });

  }

}

module.exports = ScreenshotUtil;