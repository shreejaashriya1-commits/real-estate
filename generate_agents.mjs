import fs from 'fs';
import { faker } from '@faker-js/faker';

const specialties = ["Equestrian Estates", "Waterfront & Islands", "Penthouse & Urban Luxury", "Architectural Marvels", "New Development", "International Estates", "Legacy Vineyards", "Historical Manors"];

const languages = ["English", "Spanish", "French", "German", "Mandarin", "Italian", "Russian", "Arabic"];
const certs = ["Luxury Home Specialist", "International Real Estate", "Global Relocation", "Commercial Brokerage"];

const agents = Array.from({ length: 25 }).map(() => {
  const isSenior = faker.datatype.boolean();
  const salesVal = faker.number.int({ min: 100, max: 900 });
  const selectedLangs = faker.helpers.arrayElements(languages, faker.number.int({ min: 1, max: 3 }));
  if (!selectedLangs.includes("English")) selectedLangs.unshift("English");
  const name = faker.person.fullName();
  
  return {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    position: isSenior ? "Managing Director" : "Senior Advisor",
    experience: faker.number.int({ min: 5, max: 25 }) + " Years",
    sales: `$${salesVal}M+`,
    propertiesSold: faker.number.int({ min: 30, max: 300 }),
    image: "https://images.unsplash.com/photo-" + faker.helpers.arrayElement([
      "1560250097-0b93528c311a", "1573496359142-b8d87734a5a2", "1580489944761-15a19d654956", "1472099645785-5658abf4ff4e", "1583608205776-bfd35f0d9f83", "1519085360753-af0119f7cbe7"
    ]) + "?auto=format&fit=crop&w=400&q=80",
    specialization: faker.helpers.arrayElement(specialties),
    languages: selectedLangs,
    bio: faker.lorem.paragraphs(3),
    certifications: faker.helpers.arrayElements(certs, faker.number.int({ min: 1, max: 3 })),
    social_links: {
      linkedin: `https://linkedin.com/in/${name.toLowerCase().replace(/ /g, '-')}`,
      instagram: `https://instagram.com/${name.toLowerCase().replace(/ /g, '_')}`
    },
    testimonials: [
       { author: faker.person.fullName(), text: faker.lorem.sentences(2) },
       { author: faker.person.fullName(), text: faker.lorem.sentences(2) }
    ]
  };
});

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/agents.json', JSON.stringify(agents, null, 2));
console.log("SUCCESS: Generated 24 high-fidelity agents to src/data/agents.json");
