
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';

test('Add product to shopping cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const cartPage = new CartPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.login('standard_user', 'secret_sauce');

  await cartPage.addProductToCart();
  await cartPage.openCart();

  await expect(cartPage.cartItem).toHaveCount(1);

  await expect(cartPage.cartProductName)
    .toHaveText('Sauce Labs Backpack');
});

test('Remove product from shopping cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const cartPage = new CartPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.login('standard_user', 'secret_sauce');

  await cartPage.addProductToCart();
  await cartPage.openCart();

  await expect(cartPage.cartItem).toHaveCount(1);

  await cartPage.removeProductFromCart();

  await expect(cartPage.cartItem).toHaveCount(0);
});
