
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
import { InventoryPage } from '../../../pages/InventoryPage';

const products = [
  {
    id: 'sauce-labs-backpack',
    name: 'Sauce Labs Backpack'
  },
  {
    id: 'sauce-labs-bike-light',
    name: 'Sauce Labs Bike Light'
  }
];

test.describe('Shopping cart tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('User can add product to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart('sauce-labs-backpack');

    await expect(
      page.locator(inventoryPage.cartBadge)
    ).toHaveText('1');
  });

  test('User can see added product in cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.openCart();

    await expect(
      inventoryPage.getCartProduct('Sauce Labs Backpack')
    ).toBeVisible();
  });

  test('User can remove product from cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.openCart();

    await inventoryPage.removeProductFromCart('sauce-labs-backpack');

    await expect(
      inventoryPage.getCartProduct('Sauce Labs Backpack')
    ).toHaveCount(0);

    await expect(
      page.locator(inventoryPage.cartBadge)
    ).toHaveCount(0);
  });

  test('User can add two products to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.addProductToCart('sauce-labs-bike-light');

    await expect(
      page.locator(inventoryPage.cartBadge)
    ).toHaveText('2');

    await inventoryPage.openCart();

    await expect(
      inventoryPage.getCartProduct('Sauce Labs Backpack')
    ).toBeVisible();

    await expect(
      inventoryPage.getCartProduct('Sauce Labs Bike Light')
    ).toBeVisible();
  });

  for (const product of products) {
    test(`User can add ${product.name} to cart`, async ({ page }) => {
      const inventoryPage = new InventoryPage(page);

      await inventoryPage.addProductToCart(product.id);
      await inventoryPage.openCart();

      await expect(
        inventoryPage.getCartProduct(product.name)
      ).toBeVisible();
    });
  }
});