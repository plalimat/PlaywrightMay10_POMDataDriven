# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: del.spec.ts >> ReqRes DELETE API Test
- Location: tests\del.spec.ts:3:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 204
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('ReqRes DELETE API Test', async ({ request }) => {
  4  | 
  5  |     const API_KEY = 'free_user_3CtHV9dwZHvOndfTjEcuf45rP1v';
  6  | 
  7  |     const response = await request.post(
  8  |         'https://reqres.in/api/users',
  9  |         {
  10 |             data: {
  11 |                 name: "John",
  12 |                 job: "QA Engineer"
  13 |             },
  14 |             headers: {
  15 |                 'x-api-key': API_KEY  
  16 |             }
  17 |         }
  18 |     );
  19 | 
  20 |     const respJson = await response.json();
  21 | 
  22 |     const userId = respJson.id;
  23 |     console.log("Created User ID:", userId);
  24 | 
  25 |     console.log("Response:", respJson);
  26 |     console.log("Status:", response.status());
  27 | 
  28 |     expect(response.status()).toBe(201);
  29 |     expect(respJson.name).toBe("John");
  30 | 
  31 |     const deleteResponse = await request.delete(
  32 |         `https://reqres.in/api/users/${userId}`,
  33 |         {
  34 |         
  35 |             headers: {
  36 |                 'x-api-key': API_KEY  
  37 |             }
  38 |         }
  39 |     );
  40 | 
  41 |    
  42 |     /* no need to conver to json as delete response is empty */
  43 |     console.log("Deleted Status:", deleteResponse.status());
  44 | 
> 45 |     expect(deleteResponse.status()).toBe(200);
     |                                     ^ Error: expect(received).toBe(expected) // Object.is equality
  46 | 
  47 | });
```