import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';
import { LoginPage } from '../../src/pages/LoginPage';

// spec: specs/saucedemo-cart-checkout.md
// seed: tests/auth/standard-login.spec.ts

test.describe('Cart and Checkout', () => {
  test('Validate required checkout information fields @smoke @critical', async ({ page }) => {
    // 1. Start from a fresh standard_user session, add Sauce Labs Backpack, open the cart, and select Checkout.
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await page.getByRole('button', { name: 'Cart, 1 items' }).click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page.getByRole('form', { name: 'Checkout information' })).toBeVisible();

    // 2. Leave First Name, Last Name, and Zip/Postal Code empty and select Continue.
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page.getByRole('alert')).toHaveText('Error: First Name is required');

    // 3. Enter Ada in First Name and select Continue, leaving the other fields empty.
    await page.getByRole('textbox', { name: 'First Name' }).fill('Ada');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page.getByRole('alert')).toHaveText('Error: Last Name is required');

    // 4. Enter Lovelace in Last Name and select Continue, leaving Zip/Postal Code empty.
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Lovelace');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    await expect(page.getByRole('alert')).toHaveText('Error: Postal Code is required');
  });
});
