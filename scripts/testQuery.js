const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

async function check() {
  const supabaseUrl = "https://dicvudufenegbymhzaaw.supabase.co";
  const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data, error } = await supabase
    .from('properties')
    .select('*, profiles(full_name, avatar_url, phone), property_images(id, storage_path, is_cover)')
    .eq('slug', 'beverly-hills-estate')
    .is('deleted_at', null)
    .single();

  if (error) {
    console.error("DB Error:", error);
  } else {
    console.log(JSON.stringify(data, null, 2));
  }
}
check();
