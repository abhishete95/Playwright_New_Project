const { test, expect } = require('@playwright/test');

test('Verify Google page in all browsers', async ({ page, browserName }) => {

    await page.goto('https://www.google.com');

    console.log(`Running on: ${browserName}`);

    await expect(page).toHaveTitle(/Google/);

    console.log(`Test passed on: ${browserName}`);
});