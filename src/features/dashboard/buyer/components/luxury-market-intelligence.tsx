"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

gsap.registerPlugin(ScrollTrigger);

const appreciationData = [
  { year: '2022', value: 100 },
  { year: '2023', value: 112 },
  { year: '2024', value: 125 },
  { year: '2025', value: 131 },
  { year: '2026', value: 148 },
];

const cityData = [
  { name: 'Dubai', demand: 95 },
  { name: 'Monaco', demand: 88 },
  { name: 'Miami', demand: 82 },
  { name: 'London', demand: 75 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl">
        <p className="text-[10px] uppercase tracking-widest text-[#a39c89] mb-2">{label}</p>
        <p className="text-xl font-heading text-white">{payload[0].value}{payload[0].name === 'demand' ? ' Index' : 'M'}</p>
      </div>
    );
  }
  return null;
};

export function LuxuryMarketIntelligence() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".chart-card", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="mb-16">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Data-Driven Decisions</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-white">Luxury Market Intelligence</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
           
           {/* Chart 1: Appreciation Trend */}
           <div className="chart-card bg-[#111111] border border-white/5 p-8 md:p-12 rounded-3xl">
              <div className="mb-8 flex justify-between items-end">
                 <div>
                    <h4 className="text-2xl font-heading text-white mb-2">Prime Appreciation Trend</h4>
                    <p className="text-sm text-[#a39c89]">Global Top 5% properties index</p>
                 </div>
                 <div className="text-green-400 text-sm font-bold bg-green-400/10 px-3 py-1 rounded-full">+48% 5Y</div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={appreciationData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#818263" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="#818263" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="year" stroke="#6b6658" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#6b6658" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => val} />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
                    <Area type="monotone" dataKey="value" stroke="#818263" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           {/* Chart 2: Buyer Demand Heatmap */}
           <div className="chart-card bg-[#111111] border border-white/5 p-8 md:p-12 rounded-3xl">
              <div className="mb-8">
                 <h4 className="text-2xl font-heading text-white mb-2">UHNW Buyer Demand</h4>
                 <p className="text-sm text-[#a39c89]">Activity index across target markets</p>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cityData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                    <XAxis type="number" stroke="#6b6658" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis dataKey="name" type="category" stroke="#dcd4c1" fontSize={12} tickLine={false} axisLine={false} width={80} />
                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} content={<CustomTooltip />} />
                    <Bar dataKey="demand" radius={[0, 4, 4, 0]} barSize={32}>
                      {cityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#dcd4c1' : '#818263'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
}
