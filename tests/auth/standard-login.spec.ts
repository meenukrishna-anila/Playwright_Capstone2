import { test, expect } from '../../src/fixtures/base';
import users from '../data/users.json';
import { InventoryPage } from '../../src/pages/InventoryPage';
import { LoginPage } from '../../src/pages/LoginPage';

test('standard user logs in and sees inventory @smoke @critical', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);

  const inventoryPage = new InventoryPage(page);
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(inventoryPage.addToCartButtons).toHaveCount(6);
  await expect(loginPage.errorAlert).toBeHidden();
});

test('locked-out user is shown an error @smoke @critical', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.locked.username, users.locked.password);

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.errorAlert).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.'
  );
  await expect(loginPage.loginButton).toBeVisible();
});

test('empty username is rejected @smoke @critical', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.passwordField.fill(users.standard.password);
  await loginPage.loginButton.click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.errorAlert).toHaveText('Epic sadface: Username is required');
});

test('empty password is rejected @smoke @critical', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.usernameField.fill(users.standard.username);
  await loginPage.loginButton.click();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.errorAlert).toHaveText('Epic sadface: Password is required');
});

test('invalid credentials are rejected @smoke @critical', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('foo', 'bar');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(loginPage.errorAlert).toHaveText(
    'Epic sadface: Username and password do not match any user in this service'
  );
});
