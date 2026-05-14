import { test } from '@playwright/test';

test('Block Images Properly', async ({ page }) => {

    await page.route('**/*', route => {

        const type = route.request().resourceType();

        if (type === 'image') {
            console.log("🚫 Blocking image:", route.request().url());
            route.abort();
        } else {
            route.continue();
        }
    });

    await page.goto('https://www.amazon.in/');

    /*
    While running the program uncomment
    */
    //await page.pause();

    await page.waitForTimeout(1000);
});