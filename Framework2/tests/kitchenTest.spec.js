import { test, expect } from '@playwright/test';
import { KitchenPage } from '../pages/kitchenPage.js';
import { getCurrentDateTime } from '../utils/dateUtil.js';

test('Kitchen Page Assertions Test', async ({ page }) => {

    console.log("Test Started:", getCurrentDateTime());

    const kitchenPage = new KitchenPage(page);

    await kitchenPage.openWebsite();

    const count = await kitchenPage.getKitchenCount();
    console.log("Kitchen Heading Count:", count);

    await expect(kitchenPage.kitchenHeading).toHaveCount(1);

    if (await kitchenPage.isKitchenVisible()) {
        console.log("Kitchen heading is visible");
    }

    await expect(kitchenPage.kitchenHeading).toBeVisible();
    await expect(kitchenPage.kitchenHeading).toBeEnabled();
    //await expect(kitchenPage.kitchenHeading).toHaveClass(/css-dpmy2a/);
    await expect(kitchenPage.kitchenHeading).toBeVisible();

    await expect(page).toHaveURL('https://kitchen.applitools.com/');
    await expect(page).toHaveTitle(/Kitchen/);

    //await expect(page).toHaveScreenshot();

    console.log("Test Finished:", getCurrentDateTime());

});