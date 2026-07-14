import { createClient } from "@supabase/supabase-js";
import https from "https";
import http from "http";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dicvudufenegbymhzaaw.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkUrl(url) {
  return new Promise((resolve) => {
    const client = url.startsWith("https") ? https : http;
    const req = client.get(url, (res) => {
      resolve(res.statusCode);
      req.abort();
    });
    req.on("error", () => resolve(0));
    req.setTimeout(5000, () => {
      resolve(408);
      req.abort();
    });
  });
}

function normalizeUrl(url) {
  try {
    const u = new URL(url);
    // Ignore dynamic resize query params because Unsplash uses the path UUID for uniqueness
    if (u.hostname.includes("unsplash.com")) {
      return u.origin + u.pathname;
    }
    return url;
  } catch(e) {
    return url;
  }
}

async function runAudit() {
  console.log("Starting Visual Content Audit...");
  const stats = {
    total: 0,
    duplicateUrls: 0,
    duplicateCores: 0,
    broken: 0,
    uniqueUrls: 0,
    uniqueCores: 0
  };

  const images = [];

  // Fetch agents
  const { data: agents } = await supabase.from('profiles').select('id, image').not('image', 'is', null);
  if (agents) {
    agents.forEach(a => images.push({ type: 'agent', id: a.id, url: a.image }));
  }

  // Fetch property images
  const { data: props } = await supabase.from('property_images').select('id, storage_path');
  if (props) {
    props.forEach(p => images.push({ type: 'property', id: p.id, url: p.storage_path }));
  }
  
  // Also properties directly in case there are single images
  const { data: directProps } = await supabase.from('properties').select('id, image').not('image', 'is', null);
  if (directProps) {
      directProps.forEach(p => images.push({ type: 'property_direct', id: p.id, url: p.image }));
  }

  stats.total = images.length;

  const urlMap = new Map();
  const coreMap = new Map();
  const urlsToCheck = [];

  for (const img of images) {
    if (!img.url) continue;

    // Strict URL Match
    if (urlMap.has(img.url)) {
      stats.duplicateUrls++;
    } else {
      urlMap.set(img.url, true);
    }

    // Normalized Core Match (Unsplash ID)
    const core = normalizeUrl(img.url);
    if (coreMap.has(core)) {
      stats.duplicateCores++;
    } else {
      coreMap.set(core, true);
      urlsToCheck.push(img.url);
    }
  }

  stats.uniqueUrls = urlMap.size;
  stats.uniqueCores = coreMap.size;

  console.log(`Checking ${urlsToCheck.length} unique URLs over the network for HTTP 200...`);
  
  // Batch check in parallel to speed it up
  let checked = 0;
  const BATCH_SIZE = 50;
  
  for (let i = 0; i < urlsToCheck.length; i += BATCH_SIZE) {
      const batch = urlsToCheck.slice(i, i + BATCH_SIZE);
      const statuses = await Promise.all(batch.map(checkUrl));
      statuses.forEach((status, idx) => {
          if (status !== 200 && status !== 301 && status !== 302 && status !== 308) {
              stats.broken++;
              console.log(`[BROKEN] HTTP ${status} -> ${batch[idx]}`);
          }
      });
      checked += batch.length;
  }

  console.log("\n==================================");
  console.log("       Visual Audit Report        ");
  console.log("==================================");
  console.log(`Total Images Processed:  ${stats.total}`);
  console.log(`Duplicate Core Images:   ${stats.duplicateCores}`);
  console.log(`Broken Links (Network):  ${stats.broken}`);
  console.log(`Unique Image Assets:     ${stats.uniqueCores}`);
  console.log("==================================\n");

  if (stats.duplicateCores > 0 || stats.broken > 0) {
      console.log("FAIL: The environment does not meet the 0-duplicate, 0-broken threshold limit.");
      process.exit(1);
  } else {
      console.log("PASS: The environment meets absolute premium production constraints.");
      process.exit(0);
  }
}

runAudit();
