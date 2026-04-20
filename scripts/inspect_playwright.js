const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('input[name="radio"][value="admin"]');
  await page.check('input[type=checkbox]');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    page.click('#signInBtn'),
  ]);
  console.log('URL', page.url());
  console.log('title', await page.title());
  console.log('product count', await page.locator('.card-footer .btn-info').count());
  const names = await page.locator('.card-title a').allTextContents();
  console.log('names', names);
  console.log('sample card html', await page.locator('.card').nth(0).innerHTML());
  await browser.close();
})();
