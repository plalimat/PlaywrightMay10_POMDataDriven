# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mock.spec.ts >> Mock API Test
- Location: tests\mock.spec.ts:3:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#fruits')
Expected substring: "Playwright"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('#fruits')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "Render a List of Fruits" [level=1] [ref=e3]
  - paragraph [ref=e4]: This demo app renders a list of fruits. The tests for this app mock the api call to return only mocked data, intercept the request and add a new fruit to the response and use HAR files to mock the API
  - paragraph [ref=e5]:
    - link "Check out the tests for this repo" [ref=e6] [cursor=pointer]:
      - /url: https://github.com/microsoft/playwright-examples/blob/main/tests/api-mocking/api-mocking.spec.ts
  - paragraph [ref=e7]:
    - link "Learn more on API mocking in Playwright" [ref=e8] [cursor=pointer]:
      - /url: https://playwright.dev/docs/mock
  - list [ref=e12]:
    - listitem [ref=e13]: Playwright
    - listitem [ref=e14]: Selenium
    - listitem [ref=e15]: Cypress
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Mock API Test', async ({ page }) => {
  4  | 
  5  |     await page.route('**/api-mocking/api/v1/fruits', async route => {
  6  | 
  7  |         console.log("API intercepted!");
  8  | 
  9  |         const json = [
  10 |             { id: 1, name: "Playwright", color: "Testing" },
  11 |             { id: 2, name: "Selenium", color: "Testing" },
  12 |             { id: 3, name: "Cypress", color: "Testing" }
  13 |         ];
  14 | 
  15 |         await route.fulfill({
  16 |             status: 200,
  17 |             contentType: 'application/json',
  18 |             body: JSON.stringify(json)
  19 |         });
  20 |     });
  21 | 
  22 |     await page.goto('http://demo.playwright.dev/api-mocking');
  23 | 
  24 |     // ✅ Wait + verify
  25 |     await expect(page.locator('#fruits'))
> 26 |         .toContainText('Playwright');
     |          ^ Error: expect(locator).toContainText(expected) failed
  27 | 
  28 |     await expect(page.locator('#fruits'))
  29 |         .toContainText('Selenium');
  30 | 
  31 |     await expect(page.locator('#fruits'))
  32 |         .toContainText('Cypress');
  33 | 
  34 |     console.log("Mock verified successfully");
  35 | 
  36 |     await page.waitForTimeout(3000);
  37 | });
```