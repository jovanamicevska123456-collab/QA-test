import { randomUUID } from 'crypto';

export function createCustomer() {
  return {
    firstName: 'Test',
    lastName: 'Customer',
    street: '1 Test Street',
    city: 'Testville',
    state: 'CA',
    zipCode: '90210',
    phone: '5550100',
    ssn: '000-00-0000',
    username: `user-${randomUUID().slice(0, 8)}`,
    password: 'Test-password-1',
  };
}

export type Customer = ReturnType<typeof createCustomer>;