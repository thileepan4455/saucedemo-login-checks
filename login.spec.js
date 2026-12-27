const { test, expect } = require('@playwright/test');

// SauceDemo publishes this shared practice password on its login screen.
const home = 'https://www.saucedemo.com/';
const demoPassword = 'secret_sauce';

async function submitLogin(page, username, password) {
  await page.goto(home);
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
}

async function expectRefusal(page, message) {
  const error = page.getByTestId('error');
  await expect(error).toBeVisible();
  await expect(error).toHaveText(message);
  await expect(page).toHaveURL(home);
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeEnabled();
  await expect(page.getByTestId('inventory-list')).toBeHidden();
}

test('L01 | standard_user reaches a populated Products page', async ({ page }) => {
  await submitLogin(page, 'standard_user', demoPassword);
  await expect(page).toHaveURL(home + 'inventory.html');
  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page.getByTestId('inventory-item').first()).toBeVisible();
  await expect(page.getByTestId('error')).toBeHidden();
});

test('L02 | locked_out_user sees the lockout message', async ({ page }) => {
  await submitLogin(page, 'locked_out_user', demoPassword);
  await expectRefusal(page, 'Epic sadface: Sorry, this user has been locked out.');
});

test('L03 | standard_user sees the mismatch message for a wrong password', async ({ page }) => {
  await submitLogin(page, 'standard_user', 'incorrect_demo_password');
  await expectRefusal(page, 'Epic sadface: Username and password do not match any user in this service');
});
