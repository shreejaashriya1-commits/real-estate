"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

gsap.registerPlugin(ScrollTrigger);

const performanceData = [
  { name: 'Week 1', views: 4000, leads: 2 },
  { name: 'Week 2', views: 3000, leads: 1 },
  { name: 'Week 3', views: 5000, leads: 4 },
  { name: 'Week 4', views: 8780, leads: 5 },
];

export function SellerAnalytics() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(".analytics-card", 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, scrollTrigger: { trigger: containerRef.current, start: "top 95%" } }
    );
  }, []);

  return (
    <section ref={containerRef} id="performance" className="py-16 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="mb-12">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Market Reach</h2>
          <h3 className="text-4xl font-heading text-white">Listing Performance</h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 analytics-card bg-[#111111] border border-white/5 p-8 rounded-3xl">
              <h4 className="text-xl font-heading text-white mb-6">Global Views (30 Days)</h4>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="name" stroke="#6b6658" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6b6658" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#dcd4c1' }}
                    />
                    <Line type="monotone" dataKey="views" stroke="#dcd4c1" strokeWidth={3} dot={{ fill: '#dcd4c1', strokeWidth: 2 }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
           </div>

           <div className="analytics-card bg-[#2c2a24] border border-[#dcd4c1]/20 p-8 rounded-3xl flex flex-col justify-center">
              <h4 className="text-xl font-heading text-white mb-8">Inquiry Conversion</h4>
              <div className="text-center">
                 <div className="inline-flex items-center justify-center w-40 h-40 rounded-full border-8 border-[#dcd4c1] mb-6 relative">
                    <span className="text-4xl font-heading text-white">4.8%</span>
                    <span className="absolute -bottom-3 bg-[#0a0a0a] px-3 py-1 text-[10px] uppercase font-bold text-[#818263] rounded-full border border-white/10">High</span>
                 </div>
                 <p className="text-sm text-[#a39c89]">Your conversion rate is 2.1% above the luxury market average.</p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
