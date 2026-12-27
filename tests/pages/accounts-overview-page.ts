import { type Locator, type Page } from '@playwright/test';

export class AccountsOverviewPage {
  readonly page: Page;
  readonly firstAccountLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstAccountLink = page.locator('#accountTable tbody a').first();
  }

  async goto() {
    await this.page.goto('overview.htm');
  }

  async getBalance(accountNumber: string) {
    const row = this.page.getByRole('row').filter({ hasText: accountNumber });
    const balance = await row.getByRole('cell').nth(1).innerText();
    return Number(balance.replace(/[$,]/g, ''));
  }
}