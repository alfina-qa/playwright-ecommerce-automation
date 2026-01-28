import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

test('Swag Labs E-commerce flow', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await page.goto('/');
  await login.login('standard_user', 'secret_sauce');

  await products.addProductToCart();
  await products.goToCart();

  await cart.verifyItemInCart();
  await cart.checkout();

  await checkout.completeCheckout();
  await checkout.verifyOrderSuccess();
});
