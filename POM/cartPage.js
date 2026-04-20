const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.cartTable = page.locator('table');
  }

  async verifyProductInCart(productName) {
    await expect(this.cartTable).toBeVisible();
    await expect(this.cartTable).toContainText(productName);
  }
}

module.exports = { CartPage };