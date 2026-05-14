# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: get.spec.ts >> ReqRes GET API Test
- Location: tests\get.spec.ts:3:1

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
  3  | test('ReqRes GET API Test', async ({ request }) => {
  4  | 
  5  |     const API_KEY = 'free_user_3CtHV9dwZHvOndfTjEcuf45rP1v';
  6  | 
  7  |     const URL = 'https://reqres.in/api/users?page=2';
  8  | 
  9  |     const getresp = await request.get(
  10 |         URL  ,
  11 |         {
  12 |             
  13 |             headers: {
  14 |                 'x-api-key': API_KEY  
  15 |             }
  16 |         }
  17 |     );
  18 | 
  19 |     const respJson = await getresp.json();
  20 | 
  21 |     console.log("Response:", respJson);
  22 |     console.log("Status:", getresp.status());
  23 | 
  24 |     expect(getresp.status()).toBe(200);
> 25 |     expect(respJson.name).toBe("John");
     |                           ^ Error: expect(received).toBe(expected) // Object.is equality
  26 | });
```