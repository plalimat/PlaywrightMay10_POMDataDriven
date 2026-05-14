# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: postdel.spec.ts >> Post API Test
- Location: tests\postdel.spec.ts:3:1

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
  5  |     const postdata = {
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
  17 |     const URL = 'https://restful-booker.herokuapp.com/booking';
  18 |  
  19 | 
  20 |     const resp = await request.post(
  21 |         URL,
  22 |         {
  23 |             data: postdata,
  24 |             headers: {
  25 |                 'Content-type': 'application/json' 
  26 |             }
  27 |         }
  28 |     );
  29 | 
  30 |     // Get JSON once
  31 |     const respjson = await resp.json();
  32 | 
  33 |     
  34 |  
  35 | 
  36 |     const bookingID = respjson.bookingid;
  37 |     console.log("Booking ID:", bookingID);
  38 | 
  39 |     console.log("Response JSON:", respjson);
  40 | 
  41 |     //Correct status checks
  42 |     console.log(await resp.status());
  43 |     console.log(await resp.statusText());
  44 | 
  45 |     expect(resp.status()).toBe(200);
  46 |     expect(await resp.statusText()).toBe('OK');
  47 | 
  48 |     const authResp = await request.post(
  49 |        URL + '/auth',
  50 |         {
  51 |             data: {
  52 |                 username: "admin",
  53 |                 password: "password123"
  54 |             }
  55 |         }
  56 |     );
  57 | 
> 58 |     const authJson = await authResp.json();
     |                      ^ SyntaxError: Unexpected token 'N', "Not Found" is not valid JSON
  59 |     const authtoken = authJson.token;
  60 | 
  61 |     console.log("Auth Token:", authtoken);
  62 | 
  63 |     /* No need of any data as we are going to delete the booking created by us. 
  64 |     Just need to pass the booking ID in the URL and auth token in the header */
  65 | 
  66 |     const del_request = await request.delete(URL + '/' + bookingID, {
  67 |         headers: {
  68 |             'Content-type': 'application/json',
  69 |             'Cookie': `token=${authtoken}`
  70 |         }
  71 | 
  72 |         });
  73 |     
  74 |    const del_json = await del_request.json();
  75 |     console.log("Delete Response JSON:", del_json);
  76 | 
  77 |     console.log("Delete json status is: ",del_json.status());
  78 | 
  79 |     console.log("Delete json status text is: ",del_json.statusText());
  80 | 
  81 |     expect(del_request.status()).toBe(201);
  82 |     
  83 |     
  84 |     });
  85 | 
  86 | 
  87 | 
  88 | 
  89 |     
```