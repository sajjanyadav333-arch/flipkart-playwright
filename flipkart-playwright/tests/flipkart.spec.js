const { test, expect } = require('@playwright/test');

test('Open Flipkart URL', async ({ page }) => {

  await page.goto('https://www.flipkart.com');

  await expect(page).toHaveTitle(/Flipkart/);

});