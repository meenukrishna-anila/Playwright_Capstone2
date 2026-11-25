import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';
import { LoginPage } from '../../src/pages/LoginPage';

// spec: specs/saucedemo-cart-checkout.md
// seed: tests/auth/standard-login.spec.ts

test.describe('Cart and Checkout', () => {
  test('Complete checkout and verify confirmation @smoke @critical', async ({ page }) => {
    // 1. Start from a fresh standard_user session, add Sauce Labs Backpack, open the cart, select Checkout, enter Ada, Lovelace, and 12345 in the checkout fields, then select Continue.
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await page.getByRole('button', { name: 'Cart, 1 items' }).click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Ada');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Lovelace');
    await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();

    // 2. Select Finish.
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(
      page.getByText(
        'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
        { exact: true }
      )
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Back Home' })).toBeVisible();
  });
});
