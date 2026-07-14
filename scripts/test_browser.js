const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERR:', err));
  
  await page.goto('http://localhost:3000/properties/beverly-hills-estate', {waitUntil: 'networkidle2'});
  
  console.log("DONE");
  await browser.close();
})();
