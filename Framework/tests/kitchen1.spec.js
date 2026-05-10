//const { test } = require('@playwright/test');

// Modern ES Ways
import { test, expect } from '@playwright/test';

test('Writing assertions', async ({ page }) => {

     await page.goto('https://kitchen.applitools.com/');

     //await page.pause(); // to debug the application when it is running

     // Assertions

     //await page.locator('text=The Kitchen');
    const kitchen = page.getByRole('heading', { name: 'The Kitchen' });
       // get count
    const count = await kitchen.count();
    console.log("Count:", count);

     await expect(kitchen).toHaveCount(1);

      // click only if element exists
  if (await kitchen.isVisible()) {
    console.log("Kitchen heading is visible");
  }

  // check element visible
  await expect(kitchen).toBeVisible();

  // check enabled
  await expect(kitchen).toBeEnabled();

  // check attribute / class
  await expect(kitchen).toHaveClass(/css-dpmy2a/);

  // check URL and title
  await expect(page).toHaveURL('https://kitchen.applitools.com/');
  await expect(page).toHaveTitle(/Kitchen/);

  // screenshot validation
  await expect(page).toHaveScreenshot();

});