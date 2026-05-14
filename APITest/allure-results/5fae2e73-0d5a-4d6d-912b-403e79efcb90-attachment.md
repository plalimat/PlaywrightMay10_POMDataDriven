# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: postput.spec.ts >> Post API Test
- Location: tests\postput.spec.ts:3:1

# Error details

```
SyntaxError: Unexpected token 'N', "Not Found" is not valid JSON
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
  11 |             checkin: "2024-01-01",
  12 |             checkout: "2024-01-05"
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
  33 |     const bookingID = respjson.bookingid;
  34 |     console.log("Booking ID:", bookingID);
  35 | 
  36 |     console.log("Response JSON:", respjson);
  37 | 
  38 |     //Correct status checks
  39 |     console.log(await resp.status());
  40 |     console.log(await resp.statusText());
  41 | 
  42 |     expect(resp.status()).toBe(200);
  43 |     expect(await resp.statusText()).toBe('OK');
  44 | 
  45 |     // Correct validations
  46 |     expect(respjson.bookingid).not.toBeNull();
  47 | 
  48 |     expect(respjson.booking.firstname).toBe('John');
  49 |     expect(respjson.booking.lastname).toBe('Doe');
  50 | 
  51 |     expect(respjson.booking.bookingdates).toEqual({
  52 |         checkin: "2024-01-01",
  53 |         checkout: "2024-01-05"
  54 |     });
  55 | 
  56 |     expect(respjson.booking.additionalneeds).toBe('Breakfast');
  57 | 
  58 | 
  59 |     const updated_authdata = {
  60 |         firstname: "John_upd",
  61 |         lastname: "Doe_upd",
  62 |         totalprice: 1001,
  63 |         depositpaid: true,
  64 |         bookingdates: {
  65 |             checkin: "2024-01-01",
  66 |             checkout: "2024-01-05"
  67 |         },
  68 |         additionalneeds: "Breakfast"
  69 |     };
  70 | 
  71 |     const updatedresponse = await request.put("https://restful-booker.herokuapp.com/booking" + 
  72 |         bookingID, 
  73 |     {
  74 |            data: updated_authdata,
  75 |             headers: {
  76 |                 'Content-type': 'application/json' ,
  77 |                 'Accept': 'application/json'
  78 |                 
  79 |          
  80 |             }
  81 | 
  82 |     } )
  83 | 
> 84 |      const updrespjson = await updatedresponse.json();
     |                          ^ SyntaxError: Unexpected token 'N', "Not Found" is not valid JSON
  85 |      console.log("Updated Response JSON:", updrespjson);
  86 | 
  87 |      expect(updrespjson.booking.firstname).toBe('John_upd');
  88 |      expect(updrespjson.booking.lastname).toBe('Doe_upd');
  89 |      expect(updatedresponse.status()).toBe(200);
  90 | 
  91 | 
  92 | });
```