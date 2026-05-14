# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hybui.spec.ts >> Post and Delete Booking
- Location: tests\hybui.spec.ts:3:1

# Error details

```
TypeError: respjson.status is not a function
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Post and Delete Booking', async ({ request }) => {
  4  |     const postdata = {
  5  |         "firstname": "Jim",
  6  |         "lastname": "Brown",
  7  |         "totalprice": 111,
  8  |         "depositpaid": true,
  9  |         "bookingdates": {
  10 |             "checkin": "2018-01-01",
  11 |             "checkout": "2019-01-01"
  12 |         },
  13 |         "additionalneeds": "Breakfast"
  14 |     }
  15 | 
  16 |     const resp = await request.post('https://restful-booker.herokuapp.com/booking', {
  17 |         data: postdata,
  18 |         headers: {
  19 |             'Content-Type': 'application/json'
  20 |         }
  21 |     });
  22 | 
  23 |     const respjson = await resp.json();
  24 |     console.log("Response JSON:", respjson);
  25 | 
> 26 |     expect(respjson.status()).toBe(200);
     |                     ^ TypeError: respjson.status is not a function
  27 |     expect(respjson.statusText()).toBe('OK');
  28 | 
  29 |     const bookingID = respjson.bookingid;
  30 |     console.log("Booking ID:", bookingID);
  31 | 
  32 | 
  33 | });
```