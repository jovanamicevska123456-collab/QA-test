import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test('shows an error when the login details are wrong', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('unknown-user', 'wrong-password');

  await expect(page.getByText('The username and password could not be verified.')).toBeVisible();
});