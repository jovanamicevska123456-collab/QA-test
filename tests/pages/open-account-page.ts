import { type Locator, type Page } from '@playwright/test';

export class OpenAccountPage {
  readonly page: Page;
  readonly fromAccountSelect: Locator;
  readonly openAccountButton: Locator;
  readonly newAccountNumber: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
    this.newAccountNumber = page.locator('#newAccountId');
  }

  async goto() {
    await this.page.goto('openaccount.htm');
  }

  async openAccount() {
    await this.fromAccountSelect.locator('option').first().waitFor({ state: 'attached' });
    await this.openAccountButton.click();
  }
}