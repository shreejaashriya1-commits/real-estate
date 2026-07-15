"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { PropertyGrid } from "./property-grid";
import type { Property } from "../types";
import { Search, Map as MapIcon, SlidersHorizontal, MapPin, Save, Bookmark, X } from "lucide-react";
import { StatsBar } from "./stats-bar";
import Image from "next/image";

export function ClientPropertyExplorer({ initialProperties }: { initialProperties: Property[] }) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const initialPrice = Number(searchParams.get("price")) || 85000000;
    const initialBeds = Number(searchParams.get("beds")) || 0;
    const initialBaths = Number(searchParams.get("baths")) || 0;
    const initialType = searchParams.get("type") || "all";
    const initialSearch = searchParams.get("q") || "";

    const [priceRange, setPriceRange] = useState(initialPrice);
    const [bedrooms, setBedrooms] = useState(initialBeds);
    const [bathrooms, setBathrooms] = useState(initialBaths);
    const [type, setType] = useState(initialType);
    const [search, setSearch] = useState(initialSearch);
    const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
    
    // Sort mode state
    const [sortMode, setSortMode] = useState<"featured" | "newest" | "price-asc" | "price-desc" | "popular">("featured");

    const [savedSearches, setSavedSearches] = useState<{ name: string, query: string }[]>([]);

    useEffect(() => {
        const _saved = localStorage.getItem('haven_saved_searches');
        if (_saved) {
            setSavedSearches(JSON.parse(_saved));
        }
    }, []);

    const updateUrlParams = useCallback(() => {
        const params = new URLSearchParams();
        if (priceRange < 85000000) params.set("price", priceRange.toString());
        if (bedrooms > 0) params.set("beds", bedrooms.toString());
        if (bathrooms > 0) params.set("baths", bathrooms.toString());
        if (type !== "all") params.set("type", type);
        if (search) params.set("q", search);

        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    }, [priceRange, bedrooms, bathrooms, type, search, pathname, router]);

    useEffect(() => {
        const t = setTimeout(() => { updateUrlParams(); }, 300);
        return () => clearTimeout(t);
    }, [priceRange, bedrooms, bathrooms, type, search, updateUrlParams]);

    const handleSaveSearch = () => {
        const params = new URLSearchParams(searchParams.toString());
        if (params.toString() === "") {
            alert("Select filters to save a search configuration.");
            return;
        }
        const name = search || type !== "all" ? `${type} in ${search || 'Any'}` : `Max $${(priceRange / 1000000).toFixed(0)}M`;
        const newSaved = [...savedSearches, { name: `Query target: ${name}`, query: params.toString() }];
        setSavedSearches(newSaved);
        localStorage.setItem('haven_saved_searches', JSON.stringify(newSaved));
    };

    const loadSavedSearch = (query: string) => {
        router.push(`${pathname}?${query}`);
    };
    
    // Filter properties (client-side backup matching server filters)
    let filtered = initialProperties.filter(p => {
        if (priceRange < 85000000 && p.price > priceRange) return false;
        if (bedrooms > 0 && (p.bedrooms || 0) < bedrooms) return false;
        if (bathrooms > 0 && (p.bathrooms || 0) < bathrooms) return false;
        if (type !== "all" && p.type !== type) return false;
        if (search) {
            const q = search.toLowerCase();
            if (!p.title.toLowerCase().includes(q) && !(p.city && p.city.toLowerCase().includes(q))) {
                return false;
            }
        }
        return true;
    });
    
    // Client-side sorting
    filtered = [...filtered].sort((a, b) => {
        if (sortMode === "price-asc") return a.price - b.price;
        if (sortMode === "price-desc") return b.price - a.price;
        if (sortMode === "newest") return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        // Featured and popular fall back to default order for now, with featured bubbled up
        if (sortMode === "featured") return a.is_featured === b.is_featured ? 0 : a.is_featured ? -1 : 1;
        return 0;
    });

    const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
    
    // Stats calc
    const totalAvailable = filtered.length;
    const avgPrice = totalAvailable > 0 ? filtered.reduce((acc, p) => acc + p.price, 0) / totalAvailable : 0;
    const totalVillas = filtered.filter(p => p.type === 'villa').length;
    const totalExclusive = filtered.filter(p => p.is_featured).length;

    return (
        <div>
            {/* Control Bar */}
            <div className="bg-[#2c2a24] p-6 rounded-2xl mb-12 shadow-2xl flex flex-col gap-6 border border-white/10 relative z-20">
                <div className="flex flex-col xl:flex-row gap-6 xl:items-end">
                    {/* Search String */}
                    <div className="flex-1">
                        <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest block mb-2">Location or Title</label>
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 size-5" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="e.g. Monaco, Oceanfront..."
                                className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#818263]"
                            />
                        </div>
                    </div>

                    {/* Filters Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-[3]">
                        <div className="col-span-2 md:col-span-1">
                            <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest flex justify-between mb-2">
                                <span>Max Price</span>
                                <span className="text-[#818263] text-xs">{formatter.format(priceRange)}</span>
                            </label>
                            <input
                                type="range"
                                min={1000000}
                                max={85000000}
                                step={500000}
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                className="w-full h-8 accent-[#818263]"
                            />
                        </div>
                        <div>
                            <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest block mb-2">Bedrooms</label>
                            <select value={bedrooms} onChange={(e) => setBedrooms(Number(e.target.value))} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#818263] appearance-none">
                                <option value={0} className="bg-[#2c2a24]">Any</option>
                                <option value={3} className="bg-[#2c2a24]">3+</option>
                                <option value={5} className="bg-[#2c2a24]">5+</option>
                                <option value={8} className="bg-[#2c2a24]">8+</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest block mb-2">Bathrooms</label>
                            <select value={bathrooms} onChange={(e) => setBathrooms(Number(e.target.value))} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#818263] appearance-none">
                                <option value={0} className="bg-[#2c2a24]">Any</option>
                                <option value={3} className="bg-[#2c2a24]">3+</option>
                                <option value={5} className="bg-[#2c2a24]">5+</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-white/50 text-[10px] uppercase font-bold tracking-widest block mb-2">Typology</label>
                            <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#818263] appearance-none">
                                <option value="all" className="bg-[#2c2a24]">All Categories</option>
                                <option value="house" className="bg-[#2c2a24]">House / Mansion</option>
                                <option value="villa" className="bg-[#2c2a24]">Villa</option>
                                <option value="penthouse" className="bg-[#2c2a24]">Penthouse</option>
                                <option value="estate" className="bg-[#2c2a24]">Estate</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Save and View Controls */}
                <div className="flex border-t border-white/10 pt-4 justify-between items-center">
                    <div className="flex items-center gap-4">
                        <button onClick={handleSaveSearch} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#818263] hover:text-white transition">
                            <Save size={14} /> Save Filter Setting
                        </button>
                        {savedSearches.length > 0 && (
                            <div className="hidden md:flex gap-2">
                                <div className="w-px h-4 bg-white/20 mx-2" />
                                {savedSearches.map((s, i) => (
                                    <button key={i} onClick={() => loadSavedSearch(s.query)} className="flex items-center gap-1.5 text-[10px] text-white/60 hover:text-white bg-white/5 px-2 py-1 rounded">
                                        <Bookmark size={10} /> {s.name}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setViewMode("grid")} className={`p-2 px-4 rounded-lg flex items-center justify-center gap-2 border transition ${viewMode === 'grid' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/20 hover:bg-white/10'}`}>
                            <SlidersHorizontal size={14} /> <span className="font-bold text-xs tracking-wider uppercase">Grid</span>
                        </button>
                        <button onClick={() => setViewMode("map")} className={`p-2 px-4 rounded-lg flex items-center justify-center gap-2 border transition ${viewMode === 'map' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/20 hover:bg-white/10'}`}>
                            <MapIcon size={14} /> <span className="font-bold text-xs tracking-wider uppercase">Map</span>
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Stats Bar (new) */}
            <StatsBar total={totalAvailable} avgPrice={avgPrice} villas={totalVillas} exclusive={totalExclusive} />

            {/* Results Header */}
            <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#dcd4c1] pb-6 mt-12 gap-6">
                <div>
                    <h2 className="text-3xl lg:text-4xl font-heading font-medium text-[#2c2a24]">Global Portfolio Map</h2>
                    <p className="text-[#6b6658] text-sm mt-2 select-none">Yielding {filtered.length} exceptional verified properties matching the strict criteria.</p>
                </div>
                
                {/* Sorting Controls */}
                <div className="flex items-center gap-3">
                   <label className="text-[#6b6658] text-xs font-bold uppercase tracking-widest whitespace-nowrap">Sort By:</label>
                   <select 
                     value={sortMode}
                     onChange={(e) => setSortMode(e.target.value as any)}
                     className="bg-transparent border border-[#dcd4c1] rounded-lg px-4 py-2 text-[#2c2a24] font-medium text-sm focus:outline-none focus:border-[#818263]"
                   >
                       <option value="featured">Featured First</option>
                       <option value="newest">Newest Additions</option>
                       <option value="price-desc">Price: High to Low</option>
                       <option value="price-asc">Price: Low to High</option>
                       <option value="popular">Most Popular</option>
                   </select>
                </div>
            </div>

            {/* View Layer */}
            {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 border border-[#dcd4c1] rounded-3xl bg-[#f6ead4]/30 text-center px-4 shadow-inner">
                    <div className="bg-[#2c2a24] p-6 rounded-full mb-8 shadow-2xl relative">
                        <MapIcon className="size-10 text-[#dcd4c1]" />
                        <div className="absolute top-0 right-0 w-4 h-4 bg-[#818263] rounded-full animate-ping"></div>
                    </div>
                    <h3 className="text-3xl font-heading font-medium text-[#2c2a24] mb-4">No estates match your criteria.</h3>
                    <p className="text-[#6b6658] max-w-md mx-auto mb-8 text-lg">We curate the world's most exclusive properties. Adjust your filters to explore our available portfolio.</p>
                    <button 
                      onClick={() => {
                          setPriceRange(85000000);
                          setBedrooms(0);
                          setBathrooms(0);
                          setType("all");
                          setSearch("");
                          router.push(pathname);
                      }}
                      className="flex items-center gap-2 bg-[#2c2a24] text-[#fffaf2] px-8 py-4 rounded-full hover:bg-[#818263] transition uppercase tracking-widest text-sm font-bold shadow-xl hover:-translate-y-1"
                    >
                        <X size={18} /> Reset Filters
                    </button>
                </div>
            ) : viewMode === "grid" ? (
                <PropertyGrid properties={filtered} />
            ) : (
                <div className="relative w-full h-[700px] bg-[#1a1915] rounded-3xl overflow-hidden shadow-2xl border-t-8 border-t-[#818263]">
                    <div className="absolute inset-0 bg-[#e4dfd4] opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')]" />
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center opacity-80 pointer-events-none z-0">
                        <MapIcon className="size-32 text-white/5 mb-4" />
                        <p className="text-white/30 font-heading text-2xl tracking-widest">INTERACTIVE GEOGRAPHICAL LAYER</p>
                    </div>
                    {/* Simulated Map Pins spread algorithmically */}
                    {filtered.slice(0, 15).map((p, i) => (
                        <div key={p.id} className="absolute flex flex-col items-center group cursor-pointer hover:z-50 transition drop-shadow-xl"
                            style={{ top: `${20 + (i * 13) % 60}%`, left: `${10 + (i * 17) % 80}%` }}>
                            <div className="bg-[#fffaf2] opacity-0 group-hover:opacity-100 transition duration-300 absolute bottom-full mb-3 w-56 p-4 rounded-xl shadow-2xl border border-white/20 translate-y-4 group-hover:translate-y-0 pointer-events-none z-50">
                                <div className="text-[10px] uppercase font-bold text-[#818263] mb-1">{p.city}</div>
                                <div className="text-sm font-heading font-semibold text-[#2c2a24] line-clamp-1 truncate leading-tight mb-2">{p.title}</div>
                                <div className="text-sm font-bold text-[#2c2a24] border-t border-[#dcd4c1] pt-2">{formatter.format(p.price)}</div>
                            </div>
                            <div className="bg-[#2c2a24] text-white p-2.5 rounded-full shadow-lg group-hover:bg-[#818263] border-2 border-[#fffaf2] transition scale-90 group-hover:scale-110">
                                <MapPin size={18} />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
