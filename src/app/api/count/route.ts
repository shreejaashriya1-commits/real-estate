import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabaseUrl = "https://dicvudufenegbymhzaaw.supabase.co";
  const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
  
  const supabase = createClient(supabaseUrl, supabaseKey);
  
  const { count: properties } = await supabase.from('properties').select('*', { count: 'exact', head: true });
  const { count: images } = await supabase.from('property_images').select('*', { count: 'exact', head: true });
  const { count: leads } = await supabase.from('leads').select('*', { count: 'exact', head: true });
  const { count: profiles } = await supabase.from('profiles').select('*', { count: 'exact', head: true });

  return NextResponse.json({
    table_counts: {
      properties,
      property_images: images,
      leads,
      profiles,
    }
  });
}
