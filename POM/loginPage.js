const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.adminRadio = page.locator('input[name="radio"][value="admin"]');
    this.termsCheckbox = page.locator('input[type="checkbox"]');
    this.signInButton = page.locator('#signInBtn');
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async login(username, password) {
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.adminRadio.check();
    await this.termsCheckbox.check();
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle' }),
      this.signInButton.click(),
    ]);
  }
}

module.exports = { LoginPage };