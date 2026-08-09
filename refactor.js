const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;

      // 1. Swap next/image for LuxuryImage
      if (content.includes('import Image from "next/image"')) {
        content = content.replace('import Image from "next/image";', 'import { LuxuryImage } from "@/components/ui/luxury-image";');
        changed = true;
      }
      
      // 2. Replace <Image ... /> with <LuxuryImage fallbackType="property" ... />
      if (content.includes('<Image ')) {
        content = content.replace(/<Image /g, '<LuxuryImage fallbackType="property" ');
        changed = true;
      }

      // 3. Fix GSAP ScrollTrigger start values
      // Find `start: "top XX%"` and replace with `start: "top 95%"`
      const startRegex = /start:\s*["']top\s+\d+%["']/g;
      if (startRegex.test(content)) {
        content = content.replace(startRegex, 'start: "top 95%"');
        changed = true;
      }

      // 4. Reduce py-24 to py-16 to reduce empty space as requested
      if (content.includes('py-24')) {
         content = content.replace(/py-24/g, 'py-16');
         changed = true;
      }

      if (changed) {
        fs.writeFileSync(fullPath, content);
        console.log('Updated', fullPath);
      }
    }
  }
}

processDir('src/features/dashboard');
console.log('Refactor complete.');
