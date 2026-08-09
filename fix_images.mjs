import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dicvudufenegbymhzaaw.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
const supabase = createClient(supabaseUrl, supabaseKey);

const BROKEN_IDS = [
  "1600585154526-990dced4ea0d",
  "1600607688969-a5bfcd64bd19",
  "1560185009-8dcb480e4cb4",
  "1580587771525-78b9dba3b46a",
  "1628169993213-91b36916fbcc",
  "1613490901594-55447a151b5c",
  "1600585154526-990dced4e59f"
];

const VALID_URLS = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
  "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83"
];

async function fix() {
  let fixCount = 0;
  for (const id of BROKEN_IDS) {
    const { data: images, error } = await supabase.from('property_images').select('id, storage_path').ilike('storage_path', `%${id}%`);
    if (error) {
      console.error("Error fetching images for", id, error);
      continue;
    }
    
    for (const img of images) {
      if (img.storage_path) {
        const newBase = VALID_URLS[Math.floor(Math.random() * VALID_URLS.length)];
        const urlObj = new URL(img.storage_path);
        const newPath = newBase + urlObj.search;
        
        await supabase.from('property_images').update({ storage_path: newPath }).eq('id', img.id);
        fixCount++;
      }
    }
  }
  console.log(`Fixed ${fixCount} property_images.`);

}

fix();
