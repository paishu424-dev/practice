require('dotenv').config();

module.exports = {
    baseURL: process.env.BASE_URL,
    username: process.env.APP_USERNAME,
    password: process.env.APP_PASSWORD,
    browser: process.env.BROWSER,
    headless: process.env.HEADLESS === 'true',
    timeout: Number(process.env.TIMEOUT)
};  