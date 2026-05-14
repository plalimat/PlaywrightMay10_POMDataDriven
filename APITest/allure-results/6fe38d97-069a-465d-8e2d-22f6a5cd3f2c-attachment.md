# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: postBook.spec.ts >> Post API Test
- Location: tests\postBook.spec.ts:6:1

# Error details

```
TypeError: respjson.headers is not a function
```

# Test source

```ts
  1  | import {test , expect} from '@playwright/test';
  2  | 
  3  | /*
  4  | request is a fixture in playwright that allows you to make HTTP requests.
  5  | */
  6  | test('Post API Test', async ({request}) => {
  7  | 
  8  |     /*
  9  |     Use await whenever the command is returning a promise. 
  10 |     This ensures that the code waits for the promise to resolve
  11 |      before moving on to the next line. 
  12 |      In this case, we are awaiting the response from the POST request 
  13 |      to ensure we have the data before trying to log it.
  14 |     */
  15 | 
  16 |      /*
  17 |      Post
  18 |      Input - URL, body (data), headers, query params
  19 |      Output - status code, status text, headers, body (data)
  20 |      */
  21 |     const authdata= 
  22 |             {
  23 |             "firstname": "John",
  24 |             "lastname": "Doe",
  25 |             "totalprice": 1000,
  26 |             "depositpaid": true,
  27 |             "bookingdates": {
  28 |                 "checkin": "2024-01-01",
  29 |                 "checkout": "2024-01-05"
  30 |             },
  31 |             "additionalneeds": "Breakfast"
  32 |             }
  33 |     
  34 |     const resp = await request.post('https://restful-booker.herokuapp.com/booking', {
  35 |         data:  authdata,
  36 |         headers:{
  37 |             'Content-type': 'application/json; charset=UTF-8'
  38 |         }
  39 |     });
  40 |     
  41 |     const respjson = await resp.json();
  42 |     //Get the resp as JSON
  43 |     console.log(await respjson);
  44 | 
  45 |     //Get the resp headers
> 46 |     console.log(await respjson.headers());
     |                                ^ TypeError: respjson.headers is not a function
  47 | 
  48 |     console.log(await respjson.headersArray());
  49 | 
  50 | 
  51 |     //Get the resp status
  52 |     console.log(await respjson.status());
  53 |     console.log(await respjson.statusText());
  54 |     expect(await respjson.statusText()).toBe('OK');
  55 | 
  56 |     /*
  57 |     For Post - 201
  58 |         For Get - 200
  59 |     */
  60 |      expect(respjson.status()).toBe(200);
  61 |      //expect(resp.status()).toBe(201);
  62 |      //
  63 | 
  64 |     console.log("Response JSON:", respjson);
  65 |         expect(respjson.bookingid).not.toBeNull();
  66 |         expect(respjson.booking.firstname).toContain('John');
  67 |      expect(respjson.token).not.toBeNull();
  68 |       
  69 | 
  70 | })
```