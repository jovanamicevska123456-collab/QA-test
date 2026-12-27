import { test, expect } from '@playwright/test';

test('returns the customer when the login details are correct', async ({ request }) => {
  const response = await request.get('services/bank/login/john/demo', {
    headers: { Accept: 'application/json' },
  });

  expect(response.status()).toBe(200);

  const customer = await response.json();
  await test.info().attach('Response body', {
    body: JSON.stringify(customer, null, 2),
    contentType: 'application/json',
  });

  expect(customer.id).toBe(12212);
  expect(customer.firstName).toBe('John');
  expect(customer.lastName).toBe('Smith');
});