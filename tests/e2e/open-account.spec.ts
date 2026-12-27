import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register-page';
import { OpenAccountPage } from '../pages/open-account-page';
import { AccountsOverviewPage } from '../pages/accounts-overview-page';
import { createCustomer } from '../data/customer';

test('opens a new account with $100 from the first account', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const openAccountPage = new OpenAccountPage(page);
  const overviewPage = new AccountsOverviewPage(page);

  await registerPage.goto();
  await registerPage.register(createCustomer());
  await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();

  await overviewPage.goto();
  const firstAccount = await overviewPage.firstAccountLink.innerText();
  const balanceBefore = await overviewPage.getBalance(firstAccount);

  await openAccountPage.goto();
  await openAccountPage.openAccount();
  await expect(openAccountPage.newAccountNumber).toBeVisible();
  const newAccount = await openAccountPage.newAccountNumber.innerText();

  await overviewPage.goto();
  expect(await overviewPage.getBalance(newAccount)).toBe(100);
  expect(await overviewPage.getBalance(firstAccount)).toBe(balanceBefore - 100);
});