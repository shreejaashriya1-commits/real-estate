/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unused-vars */
const http = require('http');
const https = require('https');
const fs = require('fs');

const BASE_URL = 'http://localhost:3002';
const visited = new Set();
const queue = [BASE_URL];
const brokenLinks = [];
const imageChecks = new Set();
const brokenImages = [];

async function fetchUrl(url) {
  return new Promise((resolve) => {
    const client = url.startsWith('https') ? https : http;
    client.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', (err) => resolve({ status: 500, error: err.message, data: '' }));
  });
}

function extractLinks(html, baseUrl) {
  const links = [];
  const hrefRegex = /href=["'](\/[^"']*)["']/g;
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const fullUrl = BASE_URL + match[1];
    if (!visited.has(fullUrl) && !queue.includes(fullUrl)) {
      links.push(fullUrl);
    }
  }
  return links;
}

function extractImages(html) {
  const imgRegex = /<img[^>]+src=["']([^"']+)["']/g;
  let match;
  while ((match = imgRegex.exec(html)) !== null) {
    let src = match[1];
    if (src.startsWith('/_next/image?url=')) {
        src = decodeURIComponent(src.split('_next/image?url=')[1].split('&')[0]);
    }
    imageChecks.add(src.startsWith('/') ? BASE_URL + src : src);
  }
}

async function run() {
  console.log("Starting QA Crawler Phase 1-4...");
  
  const additionalRoutes = ['/properties', '/agents', '/destinations', '/about', '/contact', '/login', '/register', '/dashboard', '/dashboard/buyer', '/dashboard/seller', '/dashboard/admin', '/favorites', '/search', '/list-property'];
  additionalRoutes.forEach(r => queue.push(BASE_URL + r));

  let count = 0;
  while (queue.length > 0 && count < 200) { // Safety limit 200 URLs
    const url = queue.shift();
    if (visited.has(url)) continue;
    visited.add(url);
    count++;
    
    console.log(`Checking ${url}...`);
    const { status, data } = await fetchUrl(url);
    
    // Ignore external routes redirects for dashboard if auth intercepts
    if (status >= 400 || data.includes("Property Not Found") || data.includes("Application error") || (status === 200 && data.includes("404"))) {
      brokenLinks.push({ url, status, issue: data.includes("Property Not Found") ? "Data Missing" : data.includes("404") ? "404 Page" : status });
    }
    extractImages(data);
    queue.push(...extractLinks(data, url));
  }

  console.log(`\n\nImage Audit Phase 3: Checking ${imageChecks.size} images...`);
  let imgCount = 0;
  for (const src of imageChecks) {
    if(imgCount > 50) break; // Limit image checks if there are hundreds
    try {
        const { status } = await fetchUrl(src);
        if (status >= 400) brokenImages.push({ src, status });
    } catch(e) {}
    imgCount++;
  }
  
  const finalReport = `QA REPORT:\nBroken Links: ${JSON.stringify(brokenLinks, null, 2)}\nBroken Images: ${JSON.stringify(brokenImages, null, 2)}`;
  fs.writeFileSync('qa_results_pure.txt', finalReport, 'utf8');
}

run();
