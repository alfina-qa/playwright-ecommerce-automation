import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  private page: Page;
  private checkoutBtn: Locator;
  private cartItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutBtn = page.locator('#checkout');
    this.cartItem = page.locator('.cart_item');
  }

  async verifyItemInCart() {
    await expect(this.cartItem).toBeVisible();
  }

  async checkout() {
    await this.page.waitForTimeout(2000); // waits 2 seconds

    await this.checkoutBtn.click();
  }
}
