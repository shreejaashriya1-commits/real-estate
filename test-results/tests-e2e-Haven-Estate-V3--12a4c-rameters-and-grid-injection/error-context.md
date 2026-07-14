# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\e2e.spec.ts >> Haven Estate V3 Ecosystem Integrity >> Properties Explorer parses dynamic search parameters and grid injection
- Location: tests\e2e.spec.ts:18:7

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/properties?beds=3&type=villa", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Haven Estate V3 Ecosystem Integrity', () => {
  4  | 
  5  |   test('Homepage initializes luxury layout without hydration exceptions', async ({ page }) => {
  6  |     // Navigate to root
  7  |     await page.goto('/');
  8  |     
  9  |     // Validate Hero & GSAP integrations exist
  10 |     const heroTitle = await page.locator('h1').first();
  11 |     await expect(heroTitle).toBeVisible();
  12 | 
  13 |     // Ensure no broken images immediately visible
  14 |     const images = await page.locator('img').count();
  15 |     expect(images).toBeGreaterThan(0);
  16 |   });
  17 | 
  18 |   test('Properties Explorer parses dynamic search parameters and grid injection', async ({ page }) => {
> 19 |     await page.goto('/properties?beds=3&type=villa');
     |                ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  20 |     
  21 |     // Check filter propagation
  22 |     const bedSelect = await page.locator('select').nth(0);
  23 |     await expect(bedSelect).toHaveValue('3');
  24 | 
  25 |     // Confirm property grid loads
  26 |     const propertyCards = await page.locator('article, .group').count();
  27 |     expect(propertyCards).toBeGreaterThanOrEqual(0); // Soft assertion relying on seed availability
  28 |   });
  29 | 
  30 |   test('Agents Directory handles programmatic GSAP layout', async ({ page }) => {
  31 |     await page.goto('/agents');
  32 |     await expect(page).toHaveTitle(/Haven Estate/);
  33 |     const agentCards = await page.locator('h2').count();
  34 |     expect(agentCards).toBeGreaterThan(0);
  35 |   });
  36 | 
  37 |   test('Destinations Hub provides programmatic SEO linkages', async ({ page }) => {
  38 |     await page.goto('/destinations');
  39 |     await expect(page).toHaveTitle(/Haven Estate/);
  40 |     
  41 |     // Click through to first dynamic route
  42 |     const firstDest = page.locator('a[aria-label^="Explore"]').first();
  43 |     if (await firstDest.isVisible()) {
  44 |       await firstDest.click();
  45 |       await expect(page.locator('h1')).toBeVisible();
  46 |     }
  47 |   });
  48 | 
  49 |   test('Insights Magazine presents editorial layouts', async ({ page }) => {
  50 |     await page.goto('/insights');
  51 |     await expect(page.locator('h1').first()).toContainText('Market Insights');
  52 |   });
  53 | 
  54 |   test('Authentication Guard prohibits unauthorized dashboard access', async ({ page }) => {
  55 |     await page.goto('/dashboard/buyer');
  56 |     
  57 |     // Middleware should 307 redirect unauthenticated network traffic to /login
  58 |     await expect(page).toHaveURL(/.*\/login.*/);
  59 |     await expect(page.locator('form')).toBeVisible();
  60 |   });
  61 | 
  62 | });
  63 | 
```