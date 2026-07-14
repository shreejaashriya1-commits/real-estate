import { createClient } from "@supabase/supabase-js";
import { faker } from "@faker-js/faker";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dicvudufenegbymhzaaw.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
const supabase = createClient(supabaseUrl, supabaseKey);

// Huge pool of luxury Unsplash images
const IMM_POOL = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4ea0d?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1600607688969-a5bfcd64bd19?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1560185009-8dcb480e4cb4?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b46a?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1628169993213-91b36916fbcc?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1613490901594-55447a151b5c?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4e59f?auto=format&fit=crop&q=80"
];

const PROPERTY_TYPES = ['house', 'apartment', 'condo', 'townhouse', 'villa', 'penthouse', 'estate'];
const CITIES = ["Dubai", "London", "New York", "Los Angeles", "Miami", "Singapore", "Tokyo", "Paris", "Milan", "Sydney", "Toronto", "Vancouver", "Zurich", "Monaco", "Hong Kong"];

async function seed() {
  console.log("Starting Advanced Seed Engine...");

  // Generate 20 Agents
  const agentProfiles = [];
  for (let i = 0; i < 20; i++) {
    const email = faker.internet.email().toLowerCase();
    const fullName = faker.person.fullName();
    const { data: { user }, error: authErr } = await supabase.auth.admin.createUser({
      email,
      password: "password123",
      email_confirm: true,
      user_metadata: { full_name: fullName, role: 'agent' }
    });
    
    // Ignore already registered emails and bypass
    let authUser = user;
    if (authErr && authErr.message.includes('already')) {
        const {data: {users}} = await supabase.auth.admin.listUsers();
        authUser = users.find(u => u.email === email);
    }
    
    if (authUser) {
      const { data: profile } = await supabase.from('profiles').upsert([{ 
        auth_user_id: authUser.id, 
        full_name: fullName, 
        role: 'agent',
        bio: faker.lorem.paragraph(5),
        specialties: [faker.word.adjective(), faker.lorem.word()],
        phone: faker.phone.number()
      }], { onConflict: 'auth_user_id' }).select().single();
      if (profile) agentProfiles.push(profile);
    }
  }
  console.log("Agents generated:", agentProfiles.length);

  if (agentProfiles.length === 0) throw new Error("No agents available for foreign keys.");

  // Generate 100 properties
  let successCount = 0;
  for (let i = 0; i < 110; i++) {
    const type = faker.helpers.arrayElement(PROPERTY_TYPES);
    const city = faker.helpers.arrayElement(CITIES);
    const title = `${faker.word.adjective()} ${faker.helpers.arrayElement(['Estate', 'Penthouse', 'Villa', 'Mansion', 'Compound'])} in ${city}`;
    const slug = faker.helpers.slugify(title).toLowerCase() + '-' + faker.string.alphanumeric(4);
    
    // Generative JSON metadata (overriding JSONB array schema limitation)
    const richMetadata = [
      {
        tags: [faker.word.adjective(), "Infinity Pool", "Smart Home", "Wine Cellar", "Helipad"],
        schools: [{ name: `${city} Prep`, rating: "10/10" }, { name: "International Academy", rating: "9/10" }],
        roi: { estimate: faker.number.float({ min: 4, max: 12, fractionDigits: 1 }) + "%", history: "Consistent baseline growth." },
        floor_plans: [{ title: "Main Level", area: faker.number.int({min: 2000, max: 5000}) + " sq ft" }],
        market_stats: { demand: "High", neighborhood_growth: "+5% YOY" },
        virtual_tour_url: "https://my.matterport.com/show/?m=JeaedefX2"
      }
    ];

    const agent = faker.helpers.arrayElement(agentProfiles);

    const { data: propRow, error: pErr } = await supabase.from('properties').upsert([{
      agent_id: agent.id,
      title,
      slug,
      description: faker.lorem.paragraphs(4),
      price: faker.number.int({ min: 2000000, max: 85000000 }),
      status: "active",
      type: type,
      address_line: faker.location.streetAddress(),
      city: city,
      state: faker.location.state({ abbreviated: true }),
      country: faker.location.country(),
      bedrooms: faker.number.int({ min: 3, max: 15 }),
      bathrooms: faker.number.int({ min: 3, max: 15 }),
      area_sqft: faker.number.int({ min: 3000, max: 35000 }),
      latitude: faker.location.latitude(),
      longitude: faker.location.longitude(),
      is_featured: faker.datatype.boolean(),
      amenities: JSON.stringify(richMetadata)
    }], { onConflict: 'slug' }).select().single();

    if (pErr) {
       console.log("Property failed:", pErr.message);
       continue;
    }

    if (propRow) {
      successCount++;
      // Inject images (8 to 15 per limit request)
      const numImages = faker.number.int({ min: 8, max: 15 });
      const imagesToInsert = Array.from({ length: numImages }).map((_, idx) => ({
        property_id: propRow.id,
        storage_path: faker.helpers.arrayElement(IMM_POOL) + "&sig=" + faker.string.uuid(),
        sort_order: idx + 1,
        is_cover: idx === 0
      }));
      await supabase.from('property_images').delete().eq('property_id', propRow.id);
      await supabase.from('property_images').insert(imagesToInsert);
    }
  }

  console.log(`Advanced Seeding complete! Injected ${successCount} total massive properties.`);
}

seed().catch(console.error);
