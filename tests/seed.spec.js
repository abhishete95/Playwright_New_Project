
import { test, expect } from '../src/fixtures/base.js';

test.describe('Seed — environment baseline @smoke', () => {
  test('SauceDemo login page loads @smoke', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    await expect(
      page.getByRole('textbox', { name: 'Username' })
    ).toBeVisible();

    await expect(
      page.getByRole('textbox', { name: 'Password' })
    ).toBeVisible();
  });
});
