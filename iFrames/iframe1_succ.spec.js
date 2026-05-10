import { test, expect } from '@playwright/test';

test ("Handle Frames", async({page}) => {
    await page.goto("https://docs.oracle.com/javase/8/docs/api")

    const iframe = await page.frameLocator('//frame[@name="packageListFrame"]');

    /*
    This will FAIL
    This element is within Frame
    How to handle
    Switch to the frame then handle it
    */
   /*
    await page.locator("//a[text()='java.applet']").click();
    */
    await iframe.locator("//a[text()='java.applet']").click();

    await page.close();
   
})