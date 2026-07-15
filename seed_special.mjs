import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dicvudufenegbymhzaaw.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
const supabase = createClient(supabaseUrl, supabaseKey);

const properties = [
  { title: "Dubai Waterfront Mansion", price: 24500000, offer: 21900000, city: "Dubai", country: "United Arab Emirates", type: "house", beds: 8, baths: 10, area: 15000 },
  { title: "Monaco Sky Penthouse", price: 18800000, offer: 17500000, city: "Monaco", country: "Monaco", type: "apartment", beds: 4, baths: 5, area: 6500 },
  { title: "Paris Historic Chateau", price: 12600000, offer: 11900000, city: "Paris", country: "France", type: "house", beds: 12, baths: 10, area: 22000 },
  { title: "London Luxury Villa", price: 9400000, offer: 8750000, city: "London", country: "United Kingdom", type: "villa", beds: 6, baths: 7, area: 9000 },
  { title: "Malibu Ocean Estate", price: 31000000, offer: 28500000, city: "Malibu", country: "United States", type: "house", beds: 7, baths: 9, area: 12500 },
  { title: "Aspen Mountain Retreat", price: 15200000, offer: 13950000, city: "Aspen", country: "United States", type: "house", beds: 5, baths: 6, area: 8500 }
];

async function seed() {
  console.log("Seeding special luxury inventory...");
  
  // Get an agent ID
  const { data: agents } = await supabase.from('profiles').select('id').eq('role', 'agent').limit(1);
  if (!agents || agents.length === 0) throw new Error("No agents found");
  const agentId = agents[0].id;

  const IMM_POOL = [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80"
  ];

  for (let i = 0; i < properties.length; i++) {
    const p = properties[i];
    const slug = p.title.toLowerCase().replace(/ /g, '-') + "-special";
    
    // Embed offer price in amenities JSON to avoid schema changes
    const richMetadata = [{
      offer_price: p.offer,
      special_badge: "HOT DEAL"
    }];

    const { data: propRow, error: pErr } = await supabase.from('properties').upsert([{
      agent_id: agentId,
      title: p.title,
      slug: slug,
      description: "Exceptional luxury property representing the pinnacle of global real estate.",
      price: p.price,
      status: "active",
      type: p.type,
      address_line: "Exclusive Address",
      city: p.city,
      state: "",
      country: p.country,
      bedrooms: p.beds,
      bathrooms: p.baths,
      area_sqft: p.area,
      is_featured: true,
      amenities: JSON.stringify(richMetadata)
    }], { onConflict: 'slug' }).select().single();

    if (pErr) {
       console.error("Failed to insert", p.title, pErr);
       continue;
    }

    if (propRow) {
      // Add images
      const imagesToInsert = [
        { property_id: propRow.id, storage_path: IMM_POOL[i % IMM_POOL.length], sort_order: 1, is_cover: true },
        { property_id: propRow.id, storage_path: IMM_POOL[(i+1) % IMM_POOL.length], sort_order: 2, is_cover: false }
      ];
      await supabase.from('property_images').delete().eq('property_id', propRow.id);
      await supabase.from('property_images').insert(imagesToInsert);
      console.log(`Inserted ${p.title}`);
    }
  }
  console.log("Special inventory seeded.");
}

seed().catch(console.error);
