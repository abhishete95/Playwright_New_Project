import { test, expect } from '../../src/fixtures/base.js';
import { LoginPage } from '../../src/pages/LoginPage.js';
import users from '../data/users.json' with { type: 'json' };

test.describe('Standard user login', () => {
  test('logs in successfully @smoke @critical', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    const inventoryPage = await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.heading).toBeVisible();
    await expect(inventoryPage.firstInventoryItem).toBeVisible();
  });
});
