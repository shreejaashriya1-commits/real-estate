import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  try {
    const supabaseUrl = "https://dicvudufenegbymhzaaw.supabase.co";
    const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
    const supabase = createClient(supabaseUrl, supabaseKey);

    const PROPERTIES = [
      { title: "Dubai Marina Penthouse", price: 12500000, type: "apartment", city: "Dubai", state: "", coords: [25.0805, 55.1403], beds: 5, baths: 6, sqft: 8500, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80" },
      { title: "Beverly Hills Estate", price: 35000000, type: "villa", city: "Beverly Hills", state: "CA", coords: [34.0736, -118.4004], beds: 8, baths: 12, sqft: 18000, img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80" },
      { title: "Manhattan Sky Residence", price: 28000000, type: "apartment", city: "New York", state: "NY", coords: [40.7128, -74.006], beds: 4, baths: 5, sqft: 6000, img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1400&q=80" },
      { title: "Luxury Waterfront Villa", price: 18500000, type: "villa", city: "Miami", state: "FL", coords: [25.7617, -80.1918], beds: 6, baths: 7, sqft: 12000, img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80" },
      { title: "Modern Glass Mansion", price: 42000000, type: "house", city: "Los Angeles", state: "CA", coords: [34.0522, -118.2437], beds: 7, baths: 9, sqft: 14500, img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80" },
      { title: "Lake Como Retreat", price: 22000000, type: "villa", city: "Lombardy", state: "Italy", coords: [45.989, 9.2572], beds: 6, baths: 6, sqft: 9000, img: "https://images.unsplash.com/photo-1581452934661-893c52a32c25?auto=format&fit=crop&w=1400&q=80" },
      { title: "Aspen Mountain Lodge", price: 31000000, type: "house", city: "Aspen", state: "CO", coords: [39.1911, -106.8175], beds: 7, baths: 8, sqft: 11000, img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=80" },
      { title: "Bel Air Compound", price: 65000000, type: "villa", city: "Los Angeles", state: "CA", coords: [34.0833, -118.4478], beds: 12, baths: 15, sqft: 25000, img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1400&q=80" },
      { title: "Tribeca Triplex", price: 45000000, type: "apartment", city: "New York", state: "NY", coords: [40.7181, -74.0078], beds: 5, baths: 6, sqft: 8000, img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80" },
      { title: "Monaco Palace", price: 55000000, type: "house", city: "Monte Carlo", state: "Monaco", coords: [43.7384, 7.4246], beds: 9, baths: 11, sqft: 16000, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80" },
      { title: "Pacific Coast Estate", price: 24000000, type: "villa", city: "Malibu", state: "CA", coords: [34.0259, -118.7798], beds: 6, baths: 8, sqft: 10500, img: "https://images.unsplash.com/photo-1600607686196-880bb6be7234?auto=format&fit=crop&w=1400&q=80" },
      { title: "London Townhouse", price: 18000000, type: "townhouse", city: "London", state: "UK", coords: [51.5074, -0.1278], beds: 5, baths: 5, sqft: 5000, img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80" },
      { title: "Parisian Mansion", price: 29000000, type: "house", city: "Paris", state: "France", coords: [48.8566, 2.3522], beds: 7, baths: 8, sqft: 12000, img: "https://images.unsplash.com/photo-1600585154526-990dced4e59f?auto=format&fit=crop&w=1400&q=80" },
      { title: "Tokyo Penthouse", price: 15000000, type: "apartment", city: "Tokyo", state: "Japan", coords: [35.6762, 139.6503], beds: 4, baths: 4, sqft: 4500, img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=80" },
      { title: "Sydney Skyline Apartment", price: 11000000, type: "apartment", city: "Sydney", state: "Australia", coords: [-33.8688, 151.2093], beds: 3, baths: 3, sqft: 3500, img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80" },
      { title: "Hamptons Oceanfront", price: 38000000, type: "villa", city: "East Hampton", state: "NY", coords: [40.9634, -72.1848], beds: 7, baths: 9, sqft: 13000, img: "https://images.unsplash.com/photo-1600585153282-55038ec202ca?auto=format&fit=crop&w=1400&q=80" },
      { title: "Silicon Valley Tech Estate", price: 21000000, type: "house", city: "Palo Alto", state: "CA", coords: [37.4419, -122.1430], beds: 6, baths: 7, sqft: 9500, img: "https://images.unsplash.com/photo-1600607687931-cebf09695d66?auto=format&fit=crop&w=1400&q=80" },
      { title: "Geneva Villa", price: 41000000, type: "villa", city: "Geneva", state: "Switzerland", coords: [46.2044, 6.1432], beds: 8, baths: 9, sqft: 14000, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80" },
      { title: "Singapore Harbor Penthouse", price: 19000000, type: "apartment", city: "Singapore", state: "Singapore", coords: [1.3521, 103.8198], beds: 5, baths: 5, sqft: 6500, img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80" },
      { title: "Ibiza Cliffside Compound", price: 33000000, type: "villa", city: "Ibiza", state: "Spain", coords: [38.9067, 1.4206], beds: 6, baths: 8, sqft: 11500, img: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=80" },
      { title: "Bora Bora Water Villa", price: 10500000, type: "villa", city: "Bora Bora", state: "FP", coords: [-16.5004, -151.7415], beds: 3, baths: 4, sqft: 4000, img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1400&q=80" },
      { title: "Maldives Private Island", price: 85000000, type: "house", city: "Malé", state: "Maldives", coords: [4.1755, 73.5093], beds: 15, baths: 18, sqft: 35000, img: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=1400&q=80" },
      { title: "St Moritz Chalet", price: 26000000, type: "villa", city: "St Moritz", state: "Switzerland", coords: [46.4908, 9.8355], beds: 6, baths: 8, sqft: 12000, img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=80" },
      { title: "Mykonos Cliff Villa", price: 14500000, type: "villa", city: "Mykonos", state: "Greece", coords: [37.4467, 25.3289], beds: 5, baths: 6, sqft: 7500, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80" },
      { title: "Chicago Skyline Penthouse", price: 16000000, type: "apartment", city: "Chicago", state: "IL", coords: [41.8781, -87.6298], beds: 4, baths: 5, sqft: 5500, img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1400&q=80" },
      { title: "Cape Town Coast Estate", price: 13500000, type: "house", city: "Cape Town", state: "South Africa", coords: [-33.9249, 18.4241], beds: 7, baths: 8, sqft: 9800, img: "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&w=1400&q=80" },
      { title: "Hong Kong Peak Residence", price: 34000000, type: "apartment", city: "Hong Kong", state: "HK", coords: [22.2759, 114.1455], beds: 5, baths: 6, sqft: 7200, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80" },
      { title: "Maui Beachfront Estate", price: 27500000, type: "villa", city: "Maui", state: "HI", coords: [20.7984, -156.3319], beds: 8, baths: 10, sqft: 14500, img: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&w=1400&q=80" },
      { title: "Vancouver Modern Home", price: 17500000, type: "house", city: "Vancouver", state: "BC", coords: [49.2827, -123.1207], beds: 6, baths: 7, sqft: 8500, img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80" },
      { title: "Barcelona City Villa", price: 11000000, type: "villa", city: "Barcelona", state: "Spain", coords: [41.3851, 2.1734], beds: 5, baths: 6, sqft: 6000, img: "https://images.unsplash.com/photo-1581452934661-893c52a32c25?auto=format&fit=crop&w=1400&q=80" },
      { title: "Rio de Janeiro Penthouse", price: 9500000, type: "apartment", city: "Rio de Janeiro", state: "Brazil", coords: [-22.9068, -43.1729], beds: 4, baths: 4, sqft: 4800, img: "https://images.unsplash.com/photo-1600585154526-990dced4e59f?auto=format&fit=crop&w=1400&q=80" }
    ];

    const { data: { users } } = await supabase.auth.admin.listUsers();
    let adminUser = users.find(u => u.email === 'demoadmin@haven.com');
    if (!adminUser) {
      const res = await supabase.auth.admin.createUser({ email: 'demoadmin@haven.com', password: 'password123', email_confirm: true, user_metadata: { full_name: 'Haven Demo Admin', role: 'agent' } });
      adminUser = res.data.user as NonNullable<typeof adminUser>;
    }
    const { data: adminProfile } = await supabase.from('profiles').upsert([{ auth_user_id: adminUser?.id, full_name: 'Haven Demo Admin', role: 'agent' }], { onConflict: 'auth_user_id' }).select().single();

    // Create 5 more agents (Total 6 agents)
    const agentProfiles = [adminProfile];
    for (let i = 1; i <= 5; i++) {
        let agent = users.find(u => u.email === `agent${i}@haven.com`);
        if (!agent) {
           const res = await supabase.auth.admin.createUser({ email: `agent${i}@haven.com`, password: 'password123', email_confirm: true, user_metadata: { full_name: `Luxury Agent ${i}`, role: 'agent' } });
           agent = res.data.user as NonNullable<typeof agent>;
        }
        const { data: agentProf } = await supabase.from('profiles').upsert([{ auth_user_id: agent?.id, full_name: `Luxury Agent ${i}`, role: 'agent' }], { onConflict: 'auth_user_id' }).select().single();
        if (agentProf) agentProfiles.push(agentProf);
    }

    // Create 10 leads (buyers)
    const buyers = [];
    for (let i = 1; i <= 10; i++) {
        let buyer = users.find(u => u.email === `buyer${i}@haven.com`);
        if (!buyer) {
           const res = await supabase.auth.admin.createUser({ email: `buyer${i}@haven.com`, password: 'password123', email_confirm: true, user_metadata: { full_name: `Demo Buyer ${i}`, role: 'buyer' } });
           buyer = res.data.user as NonNullable<typeof buyer>;
        }
        const { data: bProf } = await supabase.from('profiles').upsert([{ auth_user_id: buyer?.id, full_name: `Demo Buyer ${i}`, role: 'buyer' }], { onConflict: 'auth_user_id' }).select().single();
        if (bProf) buyers.push(bProf);
    }

    const logs: string[] = [];
    const insertedProperties = [];
    for (let i = 0; i < PROPERTIES.length; i++) {
      const property = PROPERTIES[i];
      const assignedAgent = agentProfiles[i % agentProfiles.length];
      
      const slug = property.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const { data: propRow } = await supabase.from('properties').upsert([{
        agent_id: assignedAgent?.id,
        title: property.title,
        slug: slug,
        description: "An unbelievable luxury experience featuring panoramic views, bespoke architectural finishes, and unmatched privacy. Curated strictly for the elite buyer looking to expand their portfolio into world-class real estate.",
        price: property.price,
        status: "active",
        type: property.type,
        address_line: "100 Prestige Blvd",
        city: property.city,
        state: property.state || 'Local',
        country: "Global",
        bedrooms: property.beds,
        bathrooms: property.baths,
        area_sqft: property.sqft,
        latitude: property.coords[0],
        longitude: property.coords[1],
        is_featured: property.price > 20000000,
      }], { onConflict: 'slug' }).select().single();

      if (propRow) {
          insertedProperties.push(propRow);
          logs.push(`Inserted: ${propRow.title}`);
          await supabase.from('property_images').delete().eq('property_id', propRow.id);
          await supabase.from('property_images').insert([
            { property_id: propRow.id, storage_path: property.img, sort_order: 1, is_cover: true },
            { property_id: propRow.id, storage_path: property.img, sort_order: 2, is_cover: false },
            { property_id: propRow.id, storage_path: property.img, sort_order: 3, is_cover: false },
          ]);
      }
    }

    // Insert 10 saved properties and 10 inquiries
    if (insertedProperties.length > 0 && buyers.length >= 10) {
      for (let i = 0; i < 10; i++) {
         const p = insertedProperties[i % insertedProperties.length];
         const b = buyers[i];
         
         await supabase.from('saved_properties').upsert([{ user_id: b.id, property_id: p.id }]);
         
         await supabase.from('leads').insert([{ 
           profile_id: b.id, 
           agent_id: p.agent_id,
           property_id: p.id,
           name: b.full_name,
           email: `buyer${i+1}@haven.com`,
           phone: "555-0199",
           message: "I am interested in this luxury property.",
           status: "NEW"
         }]);
      }
      logs.push("Inserted 10 saved properties and 10 inquiries.");
    }

    return NextResponse.json({ status: "success", logs });
  } catch (error: unknown) {
    const err = error as Error;
    return NextResponse.json({ status: "error", message: err.message }, { status: 500 });
  }
}
