const { expect } = require('@playwright/test');

class ShopPage {
  constructor(page) {
    this.page = page;
    this.checkoutLink = page.locator('a:has-text("Checkout")').first();
  }

  async addProductToCart(productName) {
    const productCard = this.page.locator('.card').filter({ hasText: productName });
    await expect(productCard).toBeVisible();
    await productCard.locator('button:has-text("Add")').click();
  }

  async gotoCheckout() {
    await expect(this.checkoutLink).toBeVisible();
    await this.checkoutLink.click();
  }
}

module.exports = { ShopPage };