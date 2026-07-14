const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:3000/properties/beverly-hills-estate', {waitUntil: 'networkidle2'});
  
  await page.screenshot({ path: 'test_screenshot.png' });
  
  console.log("SCREENSHOT SAVED");
  await browser.close();
})();
