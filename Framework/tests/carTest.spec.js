import { test, expect } from '@playwright/test';
import { CarPage } from '../pages/carPage.js';

test('Ford Car Test', async ({ page }) => {

    const carPage = new CarPage(page);

    await carPage.open();

    await expect(page).toHaveTitle(/Example/);

});