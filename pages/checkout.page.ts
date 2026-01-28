import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  private page: Page;
  private firstName: Locator;
  private lastName: Locator;
  private zip: Locator;
  private continueBtn: Locator;
  private finishBtn: Locator;
  private successMsg: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.zip = page.locator('#postal-code');
    this.continueBtn = page.locator('#continue');
    this.finishBtn = page.locator('#finish');
    this.successMsg = page.locator('.complete-header');
  }

  async completeCheckout() {
    await this.firstName.fill('Test');
    await this.lastName.fill('User');
    await this.zip.fill('12345');
    await this.continueBtn.click();
    await this.finishBtn.click();
  }

  async verifyOrderSuccess() {
    await expect(this.successMsg).toHaveText('Thank you for your order!');
  }
}
