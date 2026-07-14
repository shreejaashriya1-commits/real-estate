# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\navigation.spec.ts >> Navigate to /destinations
- Location: tests\navigation.spec.ts:15:7

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/destinations
Call log:
  - navigating to "http://localhost:3000/destinations", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const urls = [
  4  |     '/',
  5  |     '/properties',
  6  |     '/agents',
  7  |     '/destinations',
  8  |     '/insights',
  9  |     '/contact',
  10 |     '/login',
  11 |     '/register'
  12 | ];
  13 | 
  14 | for (const url of urls) {
  15 |   test(`Navigate to ${url}`, async ({ page }) => {
  16 |     const pageErrors: Error[] = [];
  17 |     page.on('pageerror', (err) => pageErrors.push(err));
  18 | 
> 19 |     const res = await page.goto(`http://localhost:3000${url}`, { waitUntil: 'load', timeout: 30000 });
     |                            ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/destinations
  20 |     expect(res?.status()).toBe(200);
  21 |     
  22 |     await expect(page.locator('body')).toBeVisible({ timeout: 5000 });
  23 |     
  24 |     // Test that the major layout skeleton generated without crashing
  25 |     const errorCatch = await page.locator('text=Record Inaccessible').count();
  26 |     expect(errorCatch).toBe(0);
  27 |   });
  28 | }
  29 | 
```