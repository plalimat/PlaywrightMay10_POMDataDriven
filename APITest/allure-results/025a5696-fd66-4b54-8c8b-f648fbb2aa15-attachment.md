# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: post.spec.ts >> Post API Test
- Location: tests\post.spec.ts:6:1

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Matcher error: received value must not be null nor undefined

Received has value: undefined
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
  21 |     const authdata= {
  22 |         username: 'admin',
  23 |         password: 'password'
  24 |     }
  25 |     const resp = await request.post('https://jsonplaceholder.typicode.com/posts', {
  26 |         data: {
  27 |             title: 'foo',
  28 |             body: 'bar',
  29 |             userId: 1
  30 |         },
  31 |         headers:{
  32 |             'Content-type': 'application/json; charset=UTF-8'
  33 |         }
  34 |     });
  35 | 
  36 |     //Get the resp as JSON
  37 |     console.log(await resp.json());
  38 | 
  39 |     //Get the resp headers
  40 |     console.log(await resp.headers());
  41 | 
  42 |     console.log(await resp.headersArray());
  43 | 
  44 | 
  45 |     //Get the resp status
  46 |     console.log(await resp.status());
  47 |     console.log(await resp.statusText());
  48 |     expect(await resp.statusText()).toBe('Created');
  49 | 
  50 |     /*
  51 |     For Post - 201
  52 |         For Get - 200
  53 |     */
  54 |      expect(resp.status()).toBe(201);
  55 |      //expect(resp.status()).toBe(201);
  56 |      //
  57 | 
  58 |     /*expect(resp.json).toHaveProperty('id',1); */
> 59 |         expect(resp.json.title).toContain('foo');
     |                                 ^ Error: expect(received).toContain(expected) // indexOf
  60 |      expect(resp.json).toHaveProperty('userId',1);
  61 | 
  62 | })
```