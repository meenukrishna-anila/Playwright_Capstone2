import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';
import { LoginPage } from '../../src/pages/LoginPage';

// spec: specs/saucedemo-cart-checkout.md
// seed: tests/auth/standard-login.spec.ts

test.describe('Cart and Checkout', () => {
  test('Review item and total details before placing an order @smoke @critical', async ({ page }) => {
    // 1. Start from a fresh standard_user session, add Sauce Labs Backpack, open the cart, and select Checkout.
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await page.getByRole('button', { name: 'Cart, 1 items' }).click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page.getByText('Checkout: Your Information', { exact: true })).toBeVisible();

    // 2. Enter Ada in First Name, Lovelace in Last Name, and 12345 in Zip/Postal Code, then select Continue.
    await page.getByRole('textbox', { name: 'First Name' }).fill('Ada');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Lovelace');
    await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
    await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await expect(page.getByText('SauceCard #31337', { exact: true })).toBeVisible();
    await expect(page.getByText('Free Pony Express Delivery!', { exact: true })).toBeVisible();
    await expect(page.getByText('Item total: $29.99', { exact: true })).toBeVisible();
    await expect(page.getByText('Tax: $2.40', { exact: true })).toBeVisible();
    await expect(page.getByText('Total: $32.39', { exact: true })).toBeVisible();
  });
});
