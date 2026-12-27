import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register-page';
import { createCustomer } from '../data/customer';

test('returns the customer when the login details are correct', async ({ page, request }) => {
  const registerPage = new RegisterPage(page);
  const newCustomer = createCustomer();

  await registerPage.goto();
  await registerPage.register(newCustomer);
  await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();

  const response = await request.get(`services/bank/login/${newCustomer.username}/${newCustomer.password}`, {
    headers: { Accept: 'application/json' },
  });

  expect(response.status()).toBe(200);

  const customer = await response.json();
  await test.info().attach('Response body', {
    body: JSON.stringify(customer, null, 2),
    contentType: 'application/json',
  });

  expect(customer.firstName).toBe(newCustomer.firstName);
  expect(customer.lastName).toBe(newCustomer.lastName);
});