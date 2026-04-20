const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../POM/loginPage');
const { ShopPage } = require('../POM/shopPage');
const { CartPage } = require('../POM/cartPage');

test('login, add iPhone X to cart, and verify at checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const shopPage = new ShopPage(page);
  const cartPage = new CartPage(page);

  await loginPage.goto();
  await loginPage.login('rahulshettyacademy', 'Learning@830$3mK2');

  await expect(page).toHaveURL(/.*\/angularpractice\/shop/);

  await shopPage.addProductToCart('iphone X');
  await shopPage.gotoCheckout();

  await cartPage.verifyProductInCart('iphone X');
});
