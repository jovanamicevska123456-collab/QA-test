import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register-page';
import { createCustomer } from '../data/customer';

test('registers a new customer and logs them in', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const customer = createCustomer();

  await registerPage.goto();
  await registerPage.register(customer);

  await expect(page.getByRole('heading', { name: `Welcome ${customer.username}` })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();
});