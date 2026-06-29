const { test, expect } = require('../../fixtures/test-fixtures');

test.describe('Checkout', () => {
  test('completes an end-to-end purchase', async ({
    loggedInPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    expect(await inventoryPage.cartCount()).toBe(2);

    await inventoryPage.openCart();
    expect(await cartPage.itemCount()).toBe(2);

    await cartPage.checkout();
    await checkoutPage.fillInformation('Saim', 'QA', '54000');
    await checkoutPage.finish();

    expect(await checkoutPage.getConfirmationMessage()).toBe(
      'Thank you for your order!'
    );
  });
});
