# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: postBook.spec.ts >> Post API Test
- Location: tests\postBook.spec.ts:3:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "John1"
Received: "John"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Post API Test', async ({ request }) => {
  4  | 
  5  |     const authdata = {
  6  |         firstname: "John",
  7  |         lastname: "Doe",
  8  |         totalprice: 1000,
  9  |         depositpaid: true,
  10 |         bookingdates: {
  11 |             checkin: "2026-04-27",
  12 |             checkout: "2026-04-27"
  13 |         },
  14 |         additionalneeds: "Breakfast"
  15 |     };
  16 | 
  17 |     const resp = await request.post(
  18 |         'https://restful-booker.herokuapp.com/booking',
  19 |         {
  20 |             data: authdata,
  21 |             headers: {
  22 |                 'Content-type': 'application/json'
  23 |             }
  24 |         }
  25 |     );
  26 | 
  27 |     // Get JSON once
  28 |     const respjson = await resp.json();
  29 | 
  30 |     const authtoken = respjson.token;
  31 |     console.log("Auth Token:", authtoken);
  32 | 
  33 |     console.log("Response JSON:", respjson);
  34 | 
  35 |     //Correct status checks
  36 |     console.log(await resp.status());
  37 |     console.log(await resp.statusText());
  38 | 
  39 |     expect(resp.status()).toBe(200);
  40 |     expect(await resp.statusText()).toBe('OK');
  41 | 
  42 |     // Correct validations
  43 |     expect(respjson.bookingid).not.toBeNull();
  44 | 
> 45 |     expect(respjson.booking.firstname).toBe('John1');
     |                                        ^ Error: expect(received).toBe(expected) // Object.is equality
  46 |     expect(respjson.booking.lastname).toBe('Doe');
  47 | 
  48 |     expect(respjson.booking.bookingdates).toEqual({
  49 |         checkin: "2026-04-27",
  50 |         checkout: "2026-04-27"
  51 |     });
  52 | 
  53 |     expect(respjson.booking.additionalneeds).toBe('Breakfast');
  54 | 
  55 | });
```