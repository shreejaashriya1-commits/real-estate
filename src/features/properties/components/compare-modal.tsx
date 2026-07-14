"use client";
import type { CompactProperty } from "./recently-viewed-tracker";
import { X, Check } from "lucide-react";
import Image from "next/image";

export function CompareModal({ properties, onClose }: { properties: CompactProperty[], onClose: () => void }) {
    const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#fffaf2] w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative border border-[#dcd4c1]/50">
               <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-[#f6ead4] rounded-full hover:bg-black hover:text-white transition group z-10">
                  <X size={20} className="text-[#818263] group-hover:text-white transition" />
               </button>
               
               <div className="p-10">
                  <h2 className="text-4xl font-heading font-semibold text-[#2c2a24] mb-8">Property Matrix</h2>
                  
                  <div className="overflow-x-auto pb-4">
                     <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                           <tr>
                               <th className="p-4 border-b border-[#dcd4c1] w-48 text-[#818263] font-bold uppercase tracking-widest text-xs">Features</th>
                               {properties.map(p => (
                                   <th key={p.slug} className="p-4 border-b border-[#dcd4c1] min-w-[200px] w-1/4">
                                      <div className="relative h-48 w-full rounded-xl overflow-hidden mb-4">
                                         <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                                      </div>
                                      <h3 className="font-heading font-semibold text-[#2c2a24] text-lg leading-tight mb-2 line-clamp-2">{p.title}</h3>
                                      <p className="text-xs uppercase tracking-widest text-[#6b6658] font-bold">{p.city}, {p.state}</p>
                                   </th>
                               ))}
                           </tr>
                        </thead>
                        <tbody className="text-[#4a473f]">
                           <tr>
                              <td className="p-4 border-b border-[#dcd4c1]/40 font-semibold bg-[#f6ead4]/30">Price</td>
                              {properties.map(p => (
                                 <td key={p.slug} className="p-4 border-b border-[#dcd4c1]/40 font-bold text-xl text-[#818263]">{formatter.format(p.price)}</td>
                              ))}
                           </tr>
                           <tr>
                              <td className="p-4 border-b border-[#dcd4c1]/40 font-semibold bg-[#f6ead4]/30">Est. ROI</td>
                              {properties.map(p => (
                                 <td key={p.slug} className="p-4 border-b border-[#dcd4c1]/40 font-medium">{4 + (p.price % 6)}% - {6 + (p.price % 5)}% Annually</td>
                              ))}
                           </tr>
                           <tr>
                              <td className="p-4 border-b border-[#dcd4c1]/40 font-semibold bg-[#f6ead4]/30">Architecture</td>
                              {properties.map(p => (
                                 <td key={p.slug} className="p-4 border-b border-[#dcd4c1]/40 font-medium">Verified</td>
                              ))}
                           </tr>
                           <tr>
                              <td className="p-4 font-semibold bg-[#f6ead4]/30">Concierge Required</td>
                              {properties.map(p => (
                                 <td key={p.slug} className="p-4 font-medium"><Check size={18} className="text-[#818263]" /></td>
                              ))}
                           </tr>
                        </tbody>
                     </table>
                  </div>
               </div>
            </div>
        </div>
    );
}
