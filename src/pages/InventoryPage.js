import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByText('Products', { exact: true });
    this.firstInventoryItem = page.getByText('Sauce Labs Backpack', { exact: true });
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }
}
