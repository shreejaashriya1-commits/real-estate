import { createClient } from "@supabase/supabase-js";
import fs from "fs";

// Parse .env.local manually since dotenv might not be installed
const envFile = fs.readFileSync(".env.local", "utf-8");
const env = {};
envFile.split("\n").forEach(line => {
  const [key, ...values] = line.split("=");
  if (key && values.length > 0) env[key.trim()] = values.join("=").trim();
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const fallbackImages = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1600607687983-a01c7ceaf3c3?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1628108426027-142823055444?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
];

async function checkUrl(url) {
  try {
    const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(4000) });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function checkSlug(slug) {
  try {
    const res = await fetch(`http://localhost:3000/properties/${slug}`, { signal: AbortSignal.timeout(5000) });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function run() {
  console.log("Fetching properties...");
  const { data: properties, error } = await supabase.from("properties").select("id, title, slug");
  const { data: propImages, error: imgError } = await supabase.from("property_images").select("id, property_id, storage_path");

  if (error || imgError) {
    console.error("DB Error:", error || imgError);
    return;
  }

  console.log(`Found ${properties.length} properties.`);
  
  let i = 0;
  for (const property of properties) {
    const images = propImages.filter(img => img.property_id === property.id);
    let imageLoads = false;
    let url = null;

    if (images.length > 0) {
      url = images[0].storage_path;
      if (!url.startsWith('http')) {
        url = `${supabaseUrl}/storage/v1/object/public/listings/${url}`;
      }
      imageLoads = await checkUrl(url);
    }

    console.log(`Property: [${property.id}] ${property.title}`);
    console.log(`  Slug: ${property.slug}`);
    console.log(`  Image URL: ${url}`);
    console.log(`  Image Loads: ${imageLoads ? "yes" : "no"}`);

    if (!imageLoads) {
      // Fix broken image
      const newUrl = fallbackImages[i % fallbackImages.length];
      i++;
      if (images.length > 0) {
        await supabase.from("property_images")
          .update({ storage_path: newUrl })
          .eq("id", images[0].id);
      } else {
        await supabase.from("property_images")
          .insert({ property_id: property.id, storage_path: newUrl, is_cover: true });
      }
      console.log(`  [FIXED] Replaced with: ${newUrl}`);
    }

    const slugWorks = await checkSlug(property.slug);
    console.log(`  Slug Working: ${slugWorks}`);
    console.log(`-------------------------------------------`);
  }

  console.log("Phase 3 & 4 Audit and Auto-fixes completed.");
}

run();
