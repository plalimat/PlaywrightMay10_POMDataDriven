# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: waf.spec.ts >> Security: WAF blocks SQLi
- Location: tests\waf.spec.ts:11:1

# Error details

```
TypeError: apiRequestContext.post: Invalid URL
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Functional: login works', async ({ request }) => {
  4  |   const res = await request.post('/api/login', {
  5  |     data: { username: 'John', password: 'password123' },
  6  |     headers: { 'Content-Type': 'application/json', 'User-Agent': 'Playwright-Test' }
  7  |   });
  8  |   expect(res.status()).toBe(200);
  9  | });
  10 | 
  11 | test('Security: WAF blocks SQLi', async ({ request }) => {
> 12 |   const res = await request.post('/api/login', {
     |                             ^ TypeError: apiRequestContext.post: Invalid URL
  13 |     data: { username: "' OR 1=1 --", password: 'x' },
  14 |     headers: { 'Content-Type': 'application/json' }
  15 |   });
  16 |   expect(res.status()).toBe(403); // expected WAF behavior
  17 | });
```