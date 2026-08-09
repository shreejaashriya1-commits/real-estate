"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

gsap.registerPlugin(ScrollTrigger);

const commissionData = [
  { name: 'Q1', value: 1200000 },
  { name: 'Q2', value: 1800000 },
  { name: 'Q3', value: 950000 },
  { name: 'Q4', value: 2400000 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl">
        <p className="text-[10px] uppercase tracking-widest text-[#a39c89] mb-2">{label}</p>
        <p className="text-xl font-heading text-white">
          ${(payload[0].value / 1000000).toFixed(1)}M
        </p>
      </div>
    );
  }
  return null;
};

export function AgentCommissions() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(".comm-card", 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, scrollTrigger: { trigger: containerRef.current, start: "top 95%" } }
    );
  }, []);

  return (
    <section ref={containerRef} id="commissions" className="py-16 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="mb-12">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Performance</h2>
          <h3 className="text-4xl font-heading text-white">Commission Analytics</h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
           <div className="comm-card bg-[#111111] border border-[#dcd4c1]/20 p-8 rounded-3xl flex flex-col justify-center">
              <h4 className="text-xl font-heading text-white mb-8">YTD Gross Commission</h4>
              <div className="text-center">
                 <p className="text-5xl font-heading text-[#dcd4c1] mb-4">$6.35M</p>
                 <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden flex items-center relative mb-4">
                    <div className="h-full bg-[#dcd4c1]" style={{ width: '75%' }} />
                 </div>
                 <p className="text-sm text-[#a39c89]">75% to Annual Target ($8.5M)</p>
              </div>
           </div>

           <div className="lg:col-span-2 comm-card bg-[#111111] border border-white/5 p-8 rounded-3xl">
              <h4 className="text-xl font-heading text-white mb-6">Quarterly Revenue Trajectory</h4>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={commissionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="name" stroke="#6b6658" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6b6658" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000000}M`} />
                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} content={<CustomTooltip />} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                      {commissionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 3 ? '#dcd4c1' : '#818263'} />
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
