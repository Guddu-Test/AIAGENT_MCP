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
  console.log('iphone cards', await iphoneCard.count());
  await iphoneCard.locator('button:has-text("Add")').click();
  console.log('current url', page.url());
  console.log('nav html', await page.locator('nav').innerHTML());
  const checkoutCount = await page.locator('a:has-text("Checkout")').count();
  console.log('checkout count', checkoutCount);
  if (checkoutCount) {
    console.log('checkout href', await page.locator('a:has-text("Checkout")').first().getAttribute('href'));
  }
  const cartPreviewCount = await page.locator('.cart-preview').count();
  console.log('cart preview count', cartPreviewCount);
  if (cartPreviewCount) {
    console.log('cart preview html', await page.locator('.cart-preview').innerHTML());
  }
  await browser.close();
})();
