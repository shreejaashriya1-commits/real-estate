import fs from 'fs';

async function fetchImages(query, limit) {
    const urls = new Set();
    let page = 1;
    while(urls.size < limit && page <= 50) {
        console.log(`Fetching page ${page} for ${query}`);
        try {
            const res = await fetch(`https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=30&page=${page}`);
            const data = await res.json();
            if(!data.results || data.results.length === 0) break;
            
            for(const item of data.results) {
                const raw = item.urls.raw.split('?')[0]; 
                if(!urls.has(raw)) urls.add(raw);
                if(urls.size >= limit) break;
            }
        } catch(e) {
            console.error(e);
            break;
        }
        page++;
        await new Promise(r => setTimeout(r, 600)); 
    }
    return Array.from(urls);
}

async function run() {
    console.log("Commencing 5,000+ asset extraction protocol...");
    
    const p1 = await fetchImages("luxury real estate mansion", 1000);
    const p2 = await fetchImages("modern architecture villa", 1000);
    const p3 = await fetchImages("penthouse interior design", 1000);
    const p4 = await fetchImages("waterfront estate luxury", 500);
    const p5 = await fetchImages("dubai luxury real estate", 500);
    const p6 = await fetchImages("luxury home exterior", 500);
    const properties = [...new Set([...p1, ...p2, ...p3, ...p4, ...p5, ...p6])];

    const agents = await fetchImages("premium corporate headshot", 50);
    const insights = await fetchImages("architectural abstract interior", 60);
    const destinations = await fetchImages("luxury travel destination city skyline", 40);
    
    const db = { properties, agents, insights, destinations };
    fs.writeFileSync('src/data/unsplash_massive.json', JSON.stringify(db, null, 2));
    console.log(`Extraction Complete. Saved ${properties.length} properties, ${agents.length} agents, ${insights.length} insights, ${destinations.length} destinations.`);
}
run();
