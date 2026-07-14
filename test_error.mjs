import { createClient } from "@supabase/supabase-js";
const supabase = createClient("https://dicvudufenegbymhzaaw.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY");
async function run() {
  const { data: propRow, error: pErr } = await supabase.from('properties').upsert([{
    title: "Test Prop",
    slug: "test-prop",
    price: 15000000,
    status: "active",
    type: "villa",
    address_line: "100 Prestige Blvd",
    city: "Test",
    state: "Local",
    country: "Global",
    bedrooms: 5,
    bathrooms: 5,
    area_sqft: 5000,
    latitude: 0,
    longitude: 0,
    is_featured: false
  }], { onConflict: 'slug' }).select().single();

  console.log("TEST ERR:", JSON.stringify(pErr));
}
run();
