# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: get.spec.ts >> Get API Test
- Location: tests\get.spec.ts:3:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "OK"
Received: "Not Found"
```

# Test source

```ts
  1  | import {test , expect} from '@playwright/test';
  2  | 
  3  | test('Get API Test', async ({request}) => {
  4  | 
  5  |     /*
  6  |     Use await whenever the command is returning a promise. 
  7  |     This ensures that the code waits for the promise to resolve
  8  |      before moving on to the next line. 
  9  |      In this case, we are awaiting the response from the GET request 
  10 |      to ensure we have the data before trying to log it.
  11 |     */
  12 | 
  13 |     const resp = await request.get('https://jsonplaceholder.typicode.com/posts/101');
  14 | 
  15 | 
  16 |     const respjson = await resp.json();
  17 |     //Get the resp as JSON
  18 |     console.log(await resp.json());
  19 | 
  20 |     //Get the resp headers
  21 |     console.log(await resp.headers());
  22 | 
  23 |     console.log(await resp.headersArray());
  24 | 
  25 | 
  26 |     //Get the resp status
  27 |     console.log(await resp.status());
  28 |     console.log(await resp.statusText());
> 29 |     expect(await resp.statusText()).toBe('OK');
     |                                     ^ Error: expect(received).toBe(expected) // Object.is equality
  30 | 
  31 |      expect(resp.status()).toBe(200);
  32 |      //expect(resp.status()).toBe(201);
  33 |      //
  34 | 
  35 |      expect(respjson).toHaveProperty('id',1);
  36 |      expect(respjson.title).toContain('sunt aut');
  37 |      expect(respjson.body).toContain('quia et suscipit');
  38 |      expect(respjson).toHaveProperty('userId',1);
  39 | 
  40 | })
```