# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: post.spec.ts >> GOREST APICASE STUDY
- Location: tests\post.spec.ts:3:1

# Error details

```
ReferenceError: delete_url is not defined
```

# Test source

```ts
  1  | import {test , expect} from '@playwright/test';
  2  | 
  3  | test('GOREST APICASE STUDY', async({request}) => {
  4  |   
  5  |   const url = 'https://gorest.co.in/public/v2/users';
  6  | 
  7  |   const headers = {
  8  | 
  9  |     "Accept": "application/json",
  10 |     "Content-Type": "application/json",
  11 |     "Authorization": "Bearer e3f4c90617a62aeac7cb9624a3473dd324b6932cb4494be5175ee72b580a8baf"
  12 | } 
  13 | 
  14 | const payload = {
  15 | 
  16 |     "name": "John  MichaelX6",
  17 |      email: `john${Math.floor(Math.random() * 10000)}@gmail.com`, // template literals
  18 |     "gender": "male",
  19 |     "status": "active"
  20 | 
  21 | }
  22 | 
  23 | const response = await request.post(url, {
  24 |     headers: headers,
  25 |     data: payload
  26 |   });
  27 | 
  28 |   console.log(await response.json());
  29 | 
  30 |   expect(response.status()).toBe(201);
  31 | 
  32 |   const responseBody = await response.json();
  33 | 
  34 |   const userId = responseBody.id;
  35 | 
  36 |   expect(responseBody.name).toBe(payload.name);
  37 | 
  38 |   /*
  39 |   PATCH
  40 |   */
  41 | 
  42 |   /*
  43 |   Patch payload here
  44 |   */
  45 |  const patch_payload = {
  46 | 
  47 |     "name": "John  MichaelX6 updated" 
  48 |  }
  49 |  const patch_url = `${url}/${userId}`
  50 | 
  51 | const patch_response = await request.patch(patch_url, {
  52 |     headers: headers,
  53 |     data: patch_payload
  54 |   });
  55 | 
  56 | 
  57 | 
  58 | const patch_Respjson = await patch_response.json();
  59 | console.log("Patch response is : ", patch_Respjson);
  60 | 
  61 | expect(patch_response.status()).toBe(200);
  62 | expect(patch_Respjson.name).toBe(patch_payload.name)
  63 | /*
  64 | 
  65 | delete api
  66 | */
  67 | 
> 68 | delete_url = `${url}/${userId}`
     |           ^ ReferenceError: delete_url is not defined
  69 | 
  70 | 
  71 | const delete_response = await request.delete(delete_url, {
  72 |     headers: headers
  73 |     
  74 |   });
  75 | 
  76 | 
  77 | 
  78 | //const delete_Respjson = await delete_response.json();
  79 | console.log("Delete response is : ", delete_response);
  80 | 
  81 | expect(delete_response.status()).toBe(204);
  82 |  
  83 | });
```