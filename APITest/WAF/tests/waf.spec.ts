import { test, expect } from '@playwright/test';

test('Functional: login works', async ({ request }) => {
  const res = await request.post('https://www.example.com/api/login', {
    data: { username: 'John', password: 'password123' },
    headers: { 'Content-Type': 'application/json', 'User-Agent': 'Playwright-Test' }
  });
  expect(res.status()).toBe(200);
});

test('Security: WAF blocks SQLi', async ({ request }) => {
  const res = await request.post('https://www.example.com/api/login', {
    data: { username: "' OR 1=1 --", password: 'x' },
    headers: { 'Content-Type': 'application/json' }
  });
  expect(res.status()).toBe(405); // expected WAF behavior
});