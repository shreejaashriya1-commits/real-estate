export const FALLBACK_IMAGES = {
  property: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200"
  ],
  agent: [
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800"
  ],
  destination: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1920",
  insight: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
  hero: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2560"
};

export const getRegistryImage = (type: keyof typeof FALLBACK_IMAGES, seed?: number | string): string => {
  const collection = FALLBACK_IMAGES[type];
  if (Array.isArray(collection)) {
    if (seed !== undefined) {
      const idx = typeof seed === 'number' ? seed : seed.length;
      return collection[idx % collection.length];
    }
    return collection[0];
  }
  return collection;
};

// Next.js universal blur placeholder base64
export const shimmerObj = (w: number, h: number) => `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#2c2a24" offset="20%" />
      <stop stop-color="#403d35" offset="50%" />
      <stop stop-color="#2c2a24" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#2c2a24" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
</svg>`;

export const toBase64 = (str: string) =>
  typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str);
