import { createClient } from "@supabase/supabase-js";
const supabase = createClient("https://dicvudufenegbymhzaaw.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY");
async function run() {
  const { data, error } = await supabase.from('properties').upsert([{ 
    title: "Test", slug: "test", price: 100, status: "active", type: "house", city: "Test"
  }], { onConflict: 'slug' }).select();
  console.log("Error:", error);
  console.log("Data:", data);
}
run();
