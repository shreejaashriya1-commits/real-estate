import { test, expect } from '@playwright/test';

const urls = [
    '/',
    '/properties',
    '/agents',
    '/destinations',
    '/insights',
    '/contact',
    '/login',
    '/register'
];

for (const url of urls) {
  test(`Navigate to ${url}`, async ({ page }) => {
    const pageErrors: Error[] = [];
    page.on('pageerror', (err) => pageErrors.push(err));

    const res = await page.goto(`http://localhost:3000${url}`, { waitUntil: 'load', timeout: 30000 });
    expect(res?.status()).toBe(200);
    
    await expect(page.locator('body')).toBeVisible({ timeout: 5000 });
    
    // Test that the major layout skeleton generated without crashing
    const errorCatch = await page.locator('text=Record Inaccessible').count();
    expect(errorCatch).toBe(0);
  });
}
