import { test, expect } from '@playwright/test';

test('Mock API Test', async ({ page }) => {

    //Mock API request and response

    await page.route('*/**/api-mocking/api/v1/fruits', async route => {

        console.log("✅ API intercepted!");

        const json = [
            { id: 1, name: "AAA_TEST"},
            { id: 2, name: "BBB_TEST"}
        ];

        await route.fulfill({
           
            json
        });
    });

    await page.goto('http://demo.playwright.dev/api-mocking');

    // ✅ WAIT for UI to update
    await expect(page.getByText('AAA_TEST')).toBeVisible();
    await expect(page.getByText('BBB_TEST')).toBeVisible();

    console.log("✅ Mock working!");

    await page.waitForTimeout(3000);
});