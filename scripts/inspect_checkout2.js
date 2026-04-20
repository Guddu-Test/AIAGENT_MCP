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
  const checkoutCount = await page.locator('a:has-text("Checkout")').count();
  console.log('checkout count', checkoutCount);
  if (checkoutCount) {
    const checkoutLink = page.locator('a:has-text("Checkout")').first();
    console.log('checkout outerHTML', await checkoutLink.evaluate(node => node.outerHTML));
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle' }),
      checkoutLink.click(),
    ]);
    console.log('checkout url', page.url());
    const cartRows = await page.locator('tr').count();
    console.log('table rows', cartRows);
    if (cartRows) {
      const html = await page.locator('table').first().innerHTML().catch(() => 'no table');
      console.log('table html snippet', html.slice(0, 1000));
    }
  }
  await browser.close();
})();
