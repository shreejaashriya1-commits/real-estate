"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { ArrowRight, MapPin, Sparkles, Bed, Bath, Maximize, Star, ChevronRight, Bookmark } from "lucide-react";
import { routes } from "@/config/routes";
import { useGsapReveal } from "../hooks/use-gsap-reveal";

export interface PropertyItem {
  id?: string | number;
  title: string;
  slug?: string | null;
  location?: string | null;
  city?: string | null;
  price: string | number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area?: string | number | null;
  area_sqft?: string | number | null;
  image?: string | null;
  property_images?: Array<{ storage_path: string }>;
}

const featuredProperties: PropertyItem[] = [
  {
    title: "The Aurora Residence",
    location: "Beverly Hills, CA",
    price: "$8,900,000",
    bedrooms: 5,
    bathrooms: 6,
    area: "8,200",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Cedar Point Estate",
    location: "Aspen, CO",
    price: "$12,400,000",
    bedrooms: 7,
    bathrooms: 9,
    area: "12,400",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Marina Horizon Villa",
    location: "Miami Beach, FL",
    price: "$18,500,000",
    bedrooms: 6,
    bathrooms: 7,
    area: "9,600",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
  },
];

const collections = [
  { name: "Waterfront Estates", image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80" },
  { name: "Skyline Penthouses", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" },
  { name: "Private Islands", image: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=800&q=80" },
  { name: "Mountain Retreats", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80" },
];

const destinations = [
  { name: "Dubai", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-2 md:row-span-2" },
  { name: "London", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-1 md:row-span-1" },
  { name: "New York", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-1 md:row-span-1" },
  { name: "Los Angeles", image: "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-1 md:row-span-1" },
  { name: "Miami", image: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-1 md:row-span-1" },
  { name: "Lake Como", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80", colSpan: "md:col-span-2 md:row-span-1" },
];

const advisors = [
  { name: "Elena Rostova", position: "Senior Partner", experience: "18 Years", sales: "$450M+", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "Marcus Sterling", position: "Managing Director", experience: "22 Years", sales: "$820M+", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" },
  { name: "Diana Chen", position: "Director of Estates", experience: "14 Years", sales: "$310M+", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
];

const testimonials = [
  { quote: "An unparalleled experience from selection to closing. The exclusivity and discretion provided were exactly what we required.", name: "James & Sarah T.", rating: 5, avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80" },
  { quote: "Haven Estate redefined luxury service for us. Their portfolio of private listings offered choices we couldn't find anywhere else.", name: "Victoria L.", rating: 5, avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80" },
  { quote: "Every detail was managed with absolute precision. Their global network and local expertise are unmatched in the industry.", name: "Ricardo M.", rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" },
];

const insights = [
  { title: "The Rise of Ultra-Luxury Penthouses in 2026", date: "July 12, 2026", image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=600&q=80" },
  { title: "Sustainable Architecture in Modern Estates", date: "July 08, 2026", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80" },
  { title: "Investing in Private Islands: A Guide", date: "June 25, 2026", image: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=600&q=80" },
];

function StatsCounter({ value, label, prefix = "", suffix = "" }: { value: number; label: string; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const animation = { value: 0 };
    const tween = gsap.to(animation, {
      value,
      duration: 2,
      ease: "power2.out",
      onUpdate() {
        setDisplayValue(Math.round(animation.value));
      },
      scrollTrigger: {
        trigger: `.${label.replace(/\s+/g, '-')}`,
        start: "top 95%",
        once: true,
      }
    });

    return () => {
      tween.kill();
    };
  }, [value, label]);

  return (
    <div className={`text-center ${label.replace(/\s+/g, '-')}`}>
      <p className="text-4xl md:text-5xl font-heading font-semibold text-[#818263]">
        {prefix}{(displayValue / (value > 999 ? 1000 : 1)).toFixed(value > 999 && displayValue > 999 && displayValue % 1000 !== 0 ? 1 : 0).replace('.0', '')}{value > 999 ? "k" : ""}{suffix}
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#dcd4c1]">{label}</p>
    </div>
  );
}

export function MockupHomePage({ fetchedProperties }: { fetchedProperties?: PropertyItem[] }) {
  const statsRef = useGsapReveal<HTMLDivElement>();
  const cardsRef = useGsapReveal<HTMLDivElement>();
  const collectionsRef = useGsapReveal<HTMLDivElement>();
  const destinationsRef = useGsapReveal<HTMLDivElement>();
  const advisorsRef = useGsapReveal<HTMLDivElement>();
  const testimonialsRef = useGsapReveal<HTMLDivElement>();
  const ctaRef = useGsapReveal<HTMLDivElement>();

  const activeProperties = fetchedProperties && fetchedProperties.length > 0 
      ? fetchedProperties 
      : featuredProperties; // Use fallback mock array if db is empty (per requirements)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-word', 
        { y: '100%', opacity: 0 }, 
        { y: '0%', opacity: 1, duration: 1.2, ease: "power4.out", stagger: 0.1, delay: 0.2 }
      );
      gsap.fromTo('.hero-stagger', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.15, delay: 0.6 });
      gsap.fromTo('.hero-search', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 1 });
      
      gsap.to('.hero-bg', {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden bg-[#fffaf2] text-[#2c2a24] font-body selection:bg-[#818263] selection:text-white -mt-[168px]">
      {/* 1. HERO SECTION WITH CINEMATIC IMAGE */}
      <section className="hero-section relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 h-[130%] bg-black -top-[15%] pointer-events-none">
          <div className="hero-bg w-full h-full relative opacity-80">
            <Image
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=2560"
              alt="Luxury Estate"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.65),rgba(0,0,0,0.35))] z-0" />

        <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-12 pt-32 pb-48 text-center flex flex-col items-center">
          <div className="hero-stagger mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#f6ead4] backdrop-blur-md">
            <Sparkles className="size-3" />
            Exclusive Access to the World&apos;s Premier Real Estate Market
          </div>
          <h1 className="hero-headline font-heading text-6xl leading-tight text-white md:text-7xl lg:text-8xl lg:leading-[0.95] max-w-4xl mx-auto drop-shadow-sm flex flex-wrap justify-center overflow-hidden">
            {['Find', 'Your', 'Perfect', 'Property'].map((w, i) => (
              <span key={i} className="overflow-hidden inline-block mr-4"><span className="hero-word inline-block">{w}</span></span>
            ))}
          </h1>
          <p className="hero-stagger mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl drop-shadow-sm font-medium">
            Buy, sell, and discover premium real-estate opportunities through Haven Estate.
          </p>
          <div className="hero-stagger mt-10 flex flex-wrap justify-center gap-5">
            <Link href={routes.properties} className="inline-flex h-14 items-center rounded-full bg-[#818263] px-8 text-sm font-bold text-white transition-all hover:bg-[#949576] hover:scale-105 shadow-xl hover:shadow-2xl">
              Explore Properties
              <ArrowRight className="ml-2 size-4" />
            </Link>
            <Link href={routes.agents} className="inline-flex h-14 items-center rounded-full border border-white bg-white/10 px-8 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#2c2a24]">
              Meet Our Advisors
            </Link>
          </div>
        </div>

        {/* Search Bar - Glassmorphism */}
        <div className="hero-search absolute bottom-12 w-full max-w-5xl px-4 z-20">
          <form action="/search" method="GET" className="rounded-3xl border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-xl">
            <div className="grid gap-2 md:grid-cols-[1.5fr_1.5fr_1.5fr_1fr]">
              <label className="flex flex-col justify-center rounded-2xl bg-white/90 hover:bg-white px-5 py-3 transition-colors group cursor-text">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#818263]">
                  Location
                </span>
                <input name="q" aria-label="Location" className="w-full bg-transparent text-sm font-semibold text-[#2c2a24] outline-none placeholder-[#2c2a24]/40 mt-1" placeholder="City, Neighborhood, or Zip" />
              </label>
              <label className="flex flex-col justify-center rounded-2xl bg-white/90 hover:bg-white px-5 py-3 transition-colors cursor-pointer select-none">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#818263]">
                  Property Type
                </span>
                <select name="type" className="w-full bg-transparent text-sm font-semibold text-[#2c2a24] outline-none cursor-pointer mt-1" defaultValue="">
                  <option value="">All Properties</option>
                  <option value="villa">Luxury Villa</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="house">Private Estate</option>
                  <option value="commercial">Commercial</option>
                </select>
              </label>
              <label className="flex flex-col justify-center rounded-2xl bg-white/90 hover:bg-white px-5 py-3 transition-colors cursor-pointer select-none">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#818263]">
                  Budget
                </span>
                <select className="w-full bg-transparent text-sm font-semibold text-[#2c2a24] outline-none cursor-pointer mt-1" defaultValue="">
                  <option value="" disabled>Any Price</option>
                  <option value="5m">$5M - $10M</option>
                  <option value="10m">$10M - $20M</option>
                  <option value="20m">$20M+</option>
                </select>
              </label>
              <button type="submit" className="flex items-center justify-center rounded-2xl bg-[#2c2a24] px-5 py-4 text-sm font-bold text-white transition-all hover:bg-[#403d35] shadow-lg">
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. HERO STATS */}
      <section className="bg-[#1a1b18] py-16">
        <div ref={statsRef} className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-10 divide-x divide-white/10">
          <StatsCounter value={12500} label="Properties" suffix="+" />
          <StatsCounter value={85} label="Cities" suffix="+" />
          <StatsCounter value={4200} label="Clients" suffix="+" />
          <StatsCounter value={8.4} label="Transactions" prefix="$" suffix="B" />
        </div>
      </section>

      {/* 5. FEATURED PROPERTIES */}
      <section className="px-4 py-24 md:py-32 md:px-8 lg:px-12 bg-[#fffaf2]">
        <div ref={cardsRef} className="mx-auto max-w-7xl space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#2c2a24]">Featured Properties</h2>
              <p className="text-lg text-[#6b6658]">Hand-selected luxury properties from our exclusive portfolio.</p>
            </div>
            <Link href={routes.properties} className="group inline-flex items-center text-sm font-bold uppercase tracking-widest text-[#818263] hover:text-[#5c5d3f] transition-colors">
              View All Listings
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {activeProperties.map((property) => (
              <Link href={`${routes.properties}/${property.slug || (property.title || '').toLowerCase().replace(/\s+/g, '-')}`} key={property.id || property.title} className="group overflow-hidden bg-white shadow-[0_12px_40px_rgba(129,130,99,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(129,130,99,0.12)] cursor-pointer flex flex-col border border-gray-100">
                <div className="relative h-72 w-full overflow-hidden">
                  <div className="absolute top-4 right-4 z-10">
                    <button className="bg-white/90 backdrop-blur-md p-2 rounded-full text-[#2c2a24] hover:bg-[#818263] hover:text-white transition-colors" aria-label="Save property">
                      <Bookmark className="size-4" />
                    </button>
                  </div>
                  <Image src={property.image || (property.property_images?.[0]?.storage_path || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80")} alt={property.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-2xl font-semibold text-[#2c2a24] font-heading line-clamp-2">{property.title}</h3>
                    <span className="text-xl font-semibold text-[#818263] whitespace-nowrap">{typeof property.price === 'number' ? `$${(property.price/1000000).toFixed(1)}M` : property.price}</span>
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#6b6658] mb-8 flex items-center gap-1.5"><MapPin className="size-4" /> {property.city || property.location}</p>
                  
                  <div className="mt-auto pt-6 border-t border-[#dcd4c1]/50 grid grid-cols-3 text-sm font-medium text-[#2c2a24]">
                    <div className="flex items-center gap-2"><Bed className="size-4 text-[#818263]" /> {property.bedrooms} Beds</div>
                    <div className="flex items-center gap-2"><Bath className="size-4 text-[#818263]" /> {property.bathrooms} Baths</div>
                    <div className="flex items-center gap-2"><Maximize className="size-4 text-[#818263]" /> {property.area_sqft || property.area} Sq Ft</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXCLUSIVE COLLECTIONS */}
      <section className="px-4 py-24 md:py-32 md:px-8 lg:px-12 bg-[#2c2a24] text-white">
        <div ref={collectionsRef} className="mx-auto max-w-7xl space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-heading font-semibold">Exclusive Collections</h2>
            <p className="text-lg text-white/70">Discover distinct lifestyles crafted for the extraordinary.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {collections.map((coll) => (
              <div key={coll.name} className="group relative h-96 w-full overflow-hidden cursor-pointer shadow-xl">
                <Image src={coll.image} alt={coll.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:from-black/90" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-bold font-heading mb-2">{coll.name}</h3>
                  <div className="flex items-center text-sm font-semibold tracking-wider text-[#dcd4c1] uppercase opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    Explore Collection <ChevronRight className="size-4 ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LUXURY DESTINATIONS */}
      <section className="px-4 py-24 md:py-32 md:px-8 lg:px-12 bg-[#fffaf2]">
        <div ref={destinationsRef} className="mx-auto max-w-7xl space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#2c2a24]">Global Destinations</h2>
              <p className="text-lg text-[#6b6658]">Iconic locations for unparalleled luxury living.</p>
            </div>
            <Link href="/destinations" className="group inline-flex items-center text-sm font-bold uppercase tracking-widest text-[#818263] hover:text-[#5c5d3f] transition-colors">
              Explore All <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-4 md:h-[600px]">
            {destinations.map((dest) => (
              <div key={dest.name} className={`group relative overflow-hidden cursor-pointer w-full h-[300px] md:h-auto ${dest.colSpan}`}>
                <Image src={dest.image} alt={dest.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                <h3 className="absolute bottom-6 left-6 text-3xl font-heading font-bold text-white drop-shadow-md">{dest.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ELITE ADVISORS */}
      <section className="px-4 py-24 md:py-32 md:px-8 lg:px-12 bg-[#f6ead4]">
        <div ref={advisorsRef} className="mx-auto max-w-7xl space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#2c2a24]">Elite Advisors</h2>
            <p className="text-lg text-[#6b6658]">Guided by experience. Defined by discretion. Delivered with perfection.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {advisors.map((adv) => (
              <div key={adv.name} className="group bg-white p-6 shadow-md hover:shadow-xl transition-shadow text-center flex flex-col items-center">
                <div className="relative w-32 h-32 rounded-full overflow-hidden mb-6 filter grayscale sepia-[0.3] group-hover:grayscale-0 transition-all duration-700">
                  <Image src={adv.image} alt={adv.name} fill sizes="128px" className="object-cover" />
                </div>
                <h3 className="text-2xl font-semibold font-heading text-[#2c2a24]">{adv.name}</h3>
                <p className="text-sm font-bold uppercase tracking-widest text-[#818263] mt-2 mb-6">{adv.position}</p>
                
                <div className="grid grid-cols-2 w-full gap-4 pt-6 border-t border-[#dcd4c1] mb-6">
                  <div>
                    <p className="text-xl font-semibold text-[#2c2a24]">{adv.experience}</p>
                    <p className="text-xs uppercase text-[#6b6658] mt-1">Experience</p>
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-[#2c2a24]">{adv.sales}</p>
                    <p className="text-xs uppercase text-[#6b6658] mt-1">Total Sales</p>
                  </div>
                </div>
                
                <Link href={`${routes.agents}/${(adv.name || '').toLowerCase().replace(' ', '-')}`} className="mt-auto w-full py-3 border border-[#2c2a24] text-sm font-bold text-[#2c2a24] hover:bg-[#2c2a24] hover:text-white transition-colors">
                  Contact Advisor
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="px-4 py-24 md:py-32 md:px-8 lg:px-12 bg-white">
        <div ref={testimonialsRef} className="mx-auto max-w-7xl space-y-16">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#2c2a24]">Client Experiences</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {testimonials.map((test, i) => (
              <div key={i} className="bg-[#fffaf2] p-10 border border-[#dcd4c1] shadow-[0_10px_30px_rgba(129,130,99,0.05)] flex flex-col">
                <div className="flex gap-1 mb-8 text-[#818263]">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="size-5 fill-current" />
                  ))}
                </div>
                <p className="text-lg leading-relaxed text-[#2c2a24] italic mb-10 flex-1">&quot;{test.quote}&quot;</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image src={test.avatar} alt={test.name} fill sizes="48px" className="object-cover" />
                  </div>
                  <div className="font-bold uppercase tracking-wider text-sm text-[#2c2a24]">{test.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. MARKET INSIGHTS */}
      <section className="px-4 py-24 md:py-32 md:px-8 lg:px-12 bg-[#fffaf2]">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl md:text-5xl font-heading font-semibold text-[#2c2a24]">Editorial & Insights</h2>
              <p className="text-lg text-[#6b6658]">Perspectives on global luxury real estate trends.</p>
            </div>
            <Link href="/insights" className="group inline-flex items-center text-sm font-bold uppercase tracking-widest text-[#818263] hover:text-[#5c5d3f] transition-colors">
              Read Journal <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {insights.map((insight, i) => (
              <article key={i} className="group cursor-pointer">
                <div className="relative h-60 w-full overflow-hidden mb-6">
                  <Image src={insight.image} alt={insight.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#818263]">{insight.date}</p>
                  <h3 className="text-2xl font-semibold font-heading text-[#2c2a24] group-hover:text-[#818263] transition-colors">{insight.title}</h3>
                  <div className="text-sm font-semibold uppercase tracking-wider text-[#2c2a24] flex items-center group-hover:tracking-widest transition-all">
                    Read More <ArrowRight className="size-3 ml-2" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. SELL PROPERTY CTA */}
      <section ref={ctaRef} className="bg-[#1a1b18] text-white">
        <div className="mx-auto max-w-7xl px-4 py-24 md:py-32 md:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-12 bg-gradient-to-r from-[#818263] to-[#606144] rounded-3xl transform -translate-y-12">
          <div className="max-w-2xl space-y-6">
            <h2 className="text-4xl md:text-5xl font-heading font-bold drop-shadow-sm">Ready to List Your Property?</h2>
            <p className="text-xl text-white/90 font-medium">Connect with our advisors and reach qualified buyers worldwide via our exclusive network.</p>
          </div>
          <Link href="/list-property" className="shrink-0 rounded-full bg-white px-10 py-5 text-sm font-bold uppercase tracking-wider text-[#2c2a24] shadow-xl hover:bg-[#f6ead4] hover:shadow-2xl transition-all hover:-translate-y-1">
            List Your Property
          </Link>
        </div>
      </section>

    </div>
  );
}
