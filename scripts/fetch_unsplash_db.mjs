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
                if(!urls.has(raw)) {
                    urls.add(raw);
                }
                if(urls.size >= limit) break;
            }
        } catch(e) {
            console.error(e);
            break;
        }
        page++;
        await new Promise(r => setTimeout(r, 500)); 
    }
    return Array.from(urls);
}

async function run() {
    console.log("Scraping Unsplash for strictly unique metadata...");
    const properties = await fetchImages("luxury real estate mansion", 1000);
    const agents = await fetchImages("premium corporate headshot", 50);
    const insights = await fetchImages("architectural abstract interior", 50);
    
    const db = { properties, agents, insights };
    fs.writeFileSync('src/data/unsplash.json', JSON.stringify(db, null, 2));
    console.log(`Saved ${properties.length} properties, ${agents.length} agents, ${insights.length} insight imagery elements.`);
}
run();
