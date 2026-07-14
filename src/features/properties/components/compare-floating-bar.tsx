"use client";

import { useCompare } from "@/hooks/use-compare";
import { X, Scale, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { CompareModal } from "./compare-modal";

export function CompareFloatingBar() {
    const { compared, toggleCompare, clearCompare } = useCompare();
    const [modalOpen, setModalOpen] = useState(false);

    if (compared.length === 0) return null;

    return (
        <>
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#2c2a24] text-white p-4 rounded-2xl shadow-2xl flex items-center gap-6 backdrop-blur-xl border border-white/10 w-max max-w-[90vw]">
                <div className="flex gap-3">
                    {compared.map(p => (
                        <div key={p.slug} className="relative w-12 h-12 rounded-lg overflow-hidden group">
                           <Image src={p.image} alt={p.title} fill className="object-cover group-hover:brightness-50 transition" sizes="48px" />
                           <button onClick={(e) => { e.preventDefault(); toggleCompare(p); }} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/60 transition"><X size={16} /></button>
                        </div>
                    ))}
                    {Array.from({ length: 4 - compared.length }).map((_, i) => (
                        <div key={`empty-${i}`} className="w-12 h-12 rounded-lg bg-white/5 border border-dashed border-white/20 flex items-center justify-center text-white/30 text-xs">
                          {i + compared.length + 1}
                        </div>
                    ))}
                </div>
                
                <div className="flex gap-3 border-l border-white/20 pl-6">
                   <button onClick={() => setModalOpen(true)} disabled={compared.length < 2} className="bg-[#818263] hover:bg-white hover:text-black transition text-white px-6 py-2.5 rounded-lg font-bold uppercase tracking-widest text-xs flex items-center gap-2 disabled:opacity-50 disabled:hover:bg-[#818263] disabled:hover:text-white">
                      <Scale size={14} /> {compared.length < 2 ? "Add More to Compare" : "Compare"}
                   </button>
                   <button onClick={clearCompare} className="p-2.5 text-white/60 hover:text-red-400 hover:bg-white/10 rounded-lg transition" aria-label="Clear All">
                      <Trash2 size={16} />
                   </button>
                </div>
            </div>
            
            {modalOpen && <CompareModal properties={compared} onClose={() => setModalOpen(false)} />}
        </>
    );
}
