import { createClient } from "@supabase/supabase-js";
import fs from 'fs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dicvudufenegbymhzaaw.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const randomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

async function runMegaSeeder() {
  console.log("Loading Massive Media Dictionary...");
  const db = JSON.parse(fs.readFileSync('src/data/unsplash_massive.json', 'utf8'));
  console.log(`Assets: Properties(${db.properties.length}), Agents(${db.agents.length}), Insights(${db.insights.length}), Destinations(${db.destinations.length})`);

  console.log("Purging all existing domain subsets for clean generation...");
  await supabase.from("property_images").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("properties").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("insights").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase.from("destinations").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  console.log("Generating 30 Agents Strategy...");
  const { data: { users } } = await supabase.auth.admin.listUsers();
  
  const agents = [];
  for (let i = 1; i <= 30; i++) {
    const email = `luxury.advisor.${i}@haven-estate.demo`;
    let user = users.find(u => u.email === email);
    if (!user) {
      const { data, error } = await supabase.auth.admin.createUser({
        email,
        password: "Password1!",
        email_confirm: true,
        user_metadata: { full_name: `Elite Advisor ${i}`, role: "agent" }
      });
      if (error) console.error("Agent Auth Error: ", error);
      if (data?.user) {
         user = data.user;
         const img = db.agents[i] || db.agents[0];
         await supabase.from('profiles').upsert({
           auth_user_id: user.id,
           full_name: `Elite Advisor ${i}`,
           role: 'agent',
           email,
           image: `${img}?auto=format&fit=crop&w=800&q=80`,
           phone: `+1 (555) 01${i.toString().padStart(2, '0')}-0000`,
           bio: `Award-winning exclusive luxury property consultant scaling institutional grade tier distributions with ID #${i}_${Date.now()}.`,
         });
      }
    }
    if (user) {
       const prof = await supabase.from('profiles').select('id').eq('auth_user_id', user.id).single();
       if (prof.data) agents.push(prof.data.id);
       else {
         const cr = await supabase.from('profiles').insert({ auth_user_id: user.id, full_name: `Elite Advisor ${i}`, role: 'agent', email }).select('id').single();
         if (cr.data) agents.push(cr.data.id);
       }
    }
  }

  console.log(`Secured ${agents.length} strictly unique agents`);

  const styles = ["Contemporary", "Mediterranean", "Minimalist", "Industrial", "Neoclassical", "Victorian", "Art Deco"];
  const types = ["Estate", "Mansion", "Villa", "Penthouse", "Chateau", "Compound", "Palace", "Residence"];
  const featureSets = [
    ["Infinity Pool", "Helipad", "Private Beach"],
    ["Wine Cellar", "Home Theater", "Tennis Court"],
    ["Smart Home Integration", "Zen Garden", "Spa"],
    ["Private Elevator", "Bowling Alley", "Library"]
  ];
  const locations = [
    {city: "Beverly Hills", state: "CA", country: "USA", lat:34.07, lng:-118.40},
    {city: "Dubai", state: "Dubai", country: "UAE", lat:25.20, lng:55.27},
    {city: "Monaco", state: "Monaco", country: "Monaco", lat:43.73, lng:7.42},
    {city: "Paris", state: "Ile-de-France", country: "France", lat:48.85, lng:2.35},
    {city: "London", state: "England", country: "UK", lat:51.50, lng:-0.12},
    {city: "Miami", state: "FL", country: "USA", lat:25.76, lng:-80.19},
    {city: "Aspen", state: "CO", country: "USA", lat:39.19, lng:-106.81},
    {city: "Geneva", state: "Geneva", country: "Switzerland", lat:46.20, lng:6.14}
  ];

  console.log("Generating 500 Properties organically...");
  let imgCursor = 0;
  for (let i = 1; i <= 500; i++) {
    const loc = randomElement(locations);
    const style = randomElement(styles);
    const type = randomElement(types);
    const beds = 3 + (i % 6);
    const baths = beds + 1;
    const sqft = 4000 + (i * 15);
    const price = 5000000 + (sqft * 1200) + (i * 10000);
    const amens = randomElement(featureSets);

    const title = `${loc.city} ${style} ${type} Collection #${i}`;
    const description = `This immaculate ${style.toLowerCase()} ${type.toLowerCase()} positioned precisely within ${loc.city}, ${loc.country} offers ${sqft.toLocaleString()} square feet of architectural masterpiece elements. The property features a dynamic layout containing ${beds} beds and ${baths} baths along with premium inclusions such as ${amens.join(', ')}. ROI projection scales optimally given regional scarcity. Unique Global ID Mapping: ${Date.now()}_${i}.`;

    const repImg = db.properties[imgCursor] || db.properties[0];
    
    const propRes = await supabase.from('properties').insert({
      title,
      slug: `property-${Date.now()}-${i}-${type.toLowerCase()}`,
      address_line: `${Math.floor(Math.random() * 9000) + 100} Premium Pkwy`,
      description,
      price,
      bedrooms: beds,
      bathrooms: baths,
      area_sqft: sqft,
      type: randomElement(["house", "apartment", "condo", "villa", "townhouse"]),
      country: loc.country,
      state: loc.state,
      city: loc.city,
      latitude: loc.lat + (Math.random() * 0.01),
      longitude: loc.lng + (Math.random() * 0.01),
      agent_id: agents[i % agents.length],
      status: i % 10 === 0 ? "sold" : "active",
      is_featured: i % 5 === 0,
      amenities: amens
    }).select('id').single();

    if (propRes.error) {
       console.error("INSERT ERROR: ", propRes.error);
       if (i === 1) process.exit(1);
    }

    if (propRes.data) {
      const pid = propRes.data.id;
      const payload = [];
      const sliceAmt = 8;
      
      const selection = db.properties.slice(imgCursor, imgCursor + sliceAmt);
      selection.forEach((raw, idx) => {
        payload.push({
          property_id: pid,
          storage_path: `${raw}?auto=format&fit=crop&w=1400&q=80`,
          sort_order: idx + 1,
          is_cover: idx === 0
        });
      });
      imgCursor += sliceAmt;
      if (imgCursor >= db.properties.length - 10) imgCursor = 0;

      await supabase.from('property_images').insert(payload);
    }
    
    if (i % 50 === 0) console.log(`Processed ${i}/500 properties...`);
  }

  console.log("Generating 20 Destinations...");
  for (let i = 1; i <= 20; i++) {
    const loc = locations[i % locations.length];
    const imageRaw = db.destinations[i] || db.destinations[0];
    await supabase.from("destinations").insert({
      name: `${loc.city} Sector ${i}`,
      slug: `dest-unique-${i}-${loc.city.toLowerCase().replace(/ /g, '-')}`,
      country: loc.country,
      description: `Incredible upscale living experience situated strictly inside ${loc.city}. Unique identity sequence ${Math.random()}`,
      image: `${imageRaw}?auto=format&fit=crop&w=1400&q=80`,
      property_count: 50 + (i * 2),
      average_price: 15000000 + (i * 500000),
      is_featured: i <= 5
    });
  }

  console.log("Generating 50 Insights...");
  for (let i = 1; i <= 50; i++) {
    const imgRaw = db.insights[i] || db.insights[0];
    await supabase.from("insights").insert({
      title: `Global Real Estate Market Trend Edition ${i}`,
      slug: `insight-volume-${i}-${Date.now()}`,
      category: i % 2 === 0 ? "Trends" : "Investment",
      excerpt: `An exhaustive analysis into institutional tier real estate acquisitions within ${locations[i % locations.length].city}. ID: ${Math.random()}`,
      content: `Extensive documentation covering macroeconomic trends impacting ${locations[i % locations.length].city}... [Content ID: ${Date.now()}_${i}]`,
      image: `${imgRaw}?auto=format&fit=crop&w=1400&q=80`,
      author_id: agents[i % agents.length],
      published_at: new Date().toISOString(),
      read_time_minutes: 5 + (i % 8)
    });
  }

  console.log("Megaseeder Protocol Completed Successfully! 100% Uniqueness Scale Achieved.");
}

runMegaSeeder().catch(console.error);
