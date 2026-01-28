import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private page: Page;
  private username: Locator;
  private password: Locator;
  private loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.page.waitForTimeout(2000); // waits 2 seconds

    await this.loginBtn.click();
  }
}
