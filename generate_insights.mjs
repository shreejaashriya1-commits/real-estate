import fs from 'fs';
import { faker } from '@faker-js/faker';

const categories = ["Market Reports", "Investment Strategies", "Architecture", "Smart Homes", "Luxury Trends", "International Investing", "Tax Guides", "City Reports"];
const tagsPool = ["Real Estate", "ROI", "Global Market", "Design", "Tax Evasion", "Smart Tech", "Sustainability", "Portfolio"];

const insights = Array.from({ length: 32 }).map(() => ({
  id: faker.string.uuid(),
  title: faker.lorem.words({ min: 4, max: 8 }).split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') + " in Luxury Real Estate",
  slug: faker.lorem.slug(),
  category: faker.helpers.arrayElement(categories),
  tags: faker.helpers.arrayElements(tagsPool, { min: 2, max: 4 }),
  author: {
    name: faker.person.fullName(),
    avatar: faker.image.avatar()
  },
  published_at: faker.date.past({ years: 1 }).toISOString(),
  read_time: faker.number.int({ min: 3, max: 12 }) + " min read",
  image: "https://images.unsplash.com/photo-" + faker.helpers.arrayElement([
    "1600585154340-be6161a56a0c", "1512917774080-9991f1c4c750", "1600607687920-4e2a09cf159d", "1449844908441-8829872d2607", "1518780664697-55e3ad937233", "1600596542815-ffad4c1539a9", "1559128010-7c1ad6e1b6a5", "1613545325278-f24b0cae1224"
  ]) + "?auto=format&fit=crop&w=800&q=80",
  excerpt: faker.lorem.sentences(2),
  content: faker.lorem.paragraphs(12, '\n\n')
}));
// Post process to randomly assign related articles by slug
insights.forEach(insight => {
   insight.related = faker.helpers.arrayElements(insights.filter(i => i.id !== insight.id).map(i => i.slug), { min: 1, max: 3 });
});

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/insights.json', JSON.stringify(insights, null, 2));
console.log("SUCCESS: Generated 32 high-fidelity insight articles to src/data/insights.json");
