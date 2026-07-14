/* eslint-disable @typescript-eslint/no-require-imports */
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const issues = {};

  page.on('console', msg => {
    if (msg.type() === 'error') {
      const text = msg.text();
      // associate error with current url
      const url = page.url();
      const route = new URL(url).pathname;
      if (!issues[route]) issues[route] = { consoleErrors: [], networkFailures: [] };
      issues[route].consoleErrors.push(text);
    }
  });

  page.on('requestfailed', request => {
    const url = page.url();
    const route = new URL(url).pathname;
    if (!issues[route]) issues[route] = { consoleErrors: [], networkFailures: [] };
    issues[route].networkFailures.push(request.url());
  });

  const routes = [
    '/', '/properties', '/properties/mock-slug', '/agents', '/agents/elena-rostova', '/destinations', 
    '/contact', '/about', '/login', '/register', '/forgot-password', '/reset-password',
    '/dashboard', '/dashboard/buyer', '/dashboard/seller', '/dashboard/admin', 
    '/favorites', '/inquiries', '/settings', '/list-property'
  ];

  for (const route of routes) {
    console.log(`Testing ${route}...`);
    try {
      const safeName = route === '/' ? 'home' : route.replace(/\//g, '_');
      await page.goto(`http://127.0.0.1:3000${route}`, { waitUntil: 'networkidle2', timeout: 10000 });
      await new Promise(r => setTimeout(r, 1500)); // allow GSAP / animations
      
      if (!fs.existsSync('screenshots')) fs.mkdirSync('screenshots');
      await page.screenshot({ path: path.join(__dirname, `screenshots/${safeName}.png`) });
    } catch (err) {
      console.log(`Failed to navigate to ${route}: ${err.message}`);
    }
  }

  fs.writeFileSync('route_verification.json', JSON.stringify(issues, null, 2));
  await browser.close();
  console.log('Verification finished.');
})();
