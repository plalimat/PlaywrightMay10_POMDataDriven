# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: posts.spec.ts >> ReqRes POST API Test
- Location: tests\posts.spec.ts:3:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "John"
Received: undefined
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('ReqRes POST API Test', async ({ request }) => {
  4  | 
  5  |     const response = await request.post(
  6  |         'https://reqres.in/api/users',
  7  |         {
  8  |             data: {
  9  |                 name: "John",
  10 |                 job: "QA Engineer"
  11 |             }
  12 |         }
  13 |     );
  14 | 
  15 |     const respJson = await response.json();
  16 | 
  17 |     console.log("Response:", respJson);
  18 |     console.log("Status:", response.status());
  19 | 
  20 |     expect(response.status()).toBe(401);
> 21 |     expect(respJson.name).toBe("John");
     |                           ^ Error: expect(received).toBe(expected) // Object.is equality
  22 | });
```