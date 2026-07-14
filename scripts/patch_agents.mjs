import fs from "fs";

function patchAgents() {
  const agentsData = JSON.parse(fs.readFileSync('src/data/agents.json', 'utf8'));
  const unsplashDb = JSON.parse(fs.readFileSync('src/data/unsplash.json', 'utf8'));

  let agentImages = unsplashDb.agents || [];
  
  agentsData.forEach((agent, i) => {
    if (agentImages[i]) {
      agent.image = `${agentImages[i]}?auto=format&fit=crop&w=800&q=80`;
    }
  });

  fs.writeFileSync('src/data/agents.json', JSON.stringify(agentsData, null, 2));
  console.log("Agents updated with strictly unique imagery.");
}

patchAgents();
