const { test, expect } = require('../../fixtures/test-fixtures');

test.describe('Inventory', () => {
  // loggedInPage runs the login flow before each test in this block.
  test.beforeEach(async ({ loggedInPage }) => {});

  test('displays the full product catalogue', async ({ inventoryPage }) => {
    expect(await inventoryPage.itemCount()).toBe(6);
  });

  test('adding an item updates the cart badge', async ({ inventoryPage }) => {
    expect(await inventoryPage.cartCount()).toBe(0);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    expect(await inventoryPage.cartCount()).toBe(1);
  });

  test('sorting by price (low to high) orders items ascending', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});
