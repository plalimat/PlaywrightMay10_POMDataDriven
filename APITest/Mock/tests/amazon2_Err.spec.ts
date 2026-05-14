import { test } from '@playwright/test';

test('Block Images Properly', async ({ page }) => {

    /*
    Network interception and blocking should be done
    Before loading the webpage
    we need to intercept the network requests and block the image requests.
    Else it has no meaning to block the images after the page is loaded as they would have already been loaded by then.
    */

    await page.route('**/*.{png,jpg,jpeg,webp,svg,gif}', route => {

  

     
            route.abort();
       
    });

    await page.goto('https://www.amazon.in/');

    await page.pause();

    await page.waitForTimeout(5000);
});