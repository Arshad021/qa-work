const { test, expect } = require('../../fixtures/test-fixtures');
const { users } = require('../../test-data/users');

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', async ({ loginPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('locked-out user sees a lockout error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    expect(await loginPage.getErrorMessage()).toContain('locked out');
  });

  test('invalid credentials are rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    expect(await loginPage.getErrorMessage()).toContain(
      'Username and password do not match'
    );
  });
});
