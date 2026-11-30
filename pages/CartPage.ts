
import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly cartLink: Locator;
  readonly cartItem: Locator;
  readonly removeButton: Locator;
  readonly cartProductName: Locator;

  constructor(page: Page) {
    this.page = page;

    this.addToCartButton = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );

    this.cartLink = page.locator('.shopping_cart_link');
    this.cartItem = page.locator('.cart_item');

    this.removeButton = page.locator(
      '[data-test="remove-sauce-labs-backpack"]'
    );

    this.cartProductName = page.locator(
      '.cart_item .inventory_item_name'
    );
  }

  async addProductToCart() {
    await this.addToCartButton.click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async removeProductFromCart() {
    await this.removeButton.click();
  }
}
