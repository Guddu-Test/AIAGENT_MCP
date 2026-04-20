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
  const iphoneCard = page.locator('.card').filter({ hasText: 'iphone X' });
  await iphoneCard.locator('button:has-text("Add")').click();
  const checkoutLink = page.locator('a:has-text("Checkout")').first();
  await checkoutLink.click();
  await page.waitForSelector('table', { timeout: 60000 });
  console.log('checkout url', page.url());
  console.log('table count', await page.locator('table').count());
  console.log('body snippet', await page.locator('body').innerText().then(txt => txt.slice(0, 1000)));
  await browser.close();
})();
