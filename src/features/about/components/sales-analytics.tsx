"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

gsap.registerPlugin(ScrollTrigger);

const luxurySalesData = [
  { name: 'Residential', value: 45 },
  { name: 'Villas', value: 25 },
  { name: 'Penthouses', value: 15 },
  { name: 'Commercial', value: 10 },
  { name: 'Islands', value: 5 },
];
const COLORS = ['#dcd4c1', '#818263', '#2c2a24', '#5a5649', '#a39c89'];

const revenueData = [
  { year: '2019', value: 1.8 },
  { year: '2020', value: 2.3 },
  { year: '2021', value: 3.1 },
  { year: '2022', value: 4.6 },
  { year: '2023', value: 6.2 },
  { year: '2024', value: 8.1 },
  { year: '2025', value: 12.8 },
];

const transactionData = [
  { name: 'Dubai', value: 4200 },
  { name: 'London', value: 3800 },
  { name: 'Monaco', value: 2100 },
  { name: 'Paris', value: 2900 },
  { name: 'New York', value: 3500 },
  { name: 'LA', value: 2400 },
  { name: 'Singapore', value: 1600 },
];

const marketShareData = [
  { name: 'Haven Estate', value: 42 },
  { name: 'Competitor A', value: 28 },
  { name: 'Competitor B', value: 18 },
  { name: 'Competitor C', value: 12 },
];

const CustomTooltip = ({ active, payload, label, prefix = "", suffix = "" }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1a1a]/95 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl">
        <p className="text-[#a39c89] text-xs uppercase tracking-widest mb-1">{label || payload[0].name}</p>
        <p className="text-[#dcd4c1] font-heading font-medium text-2xl">
          {prefix}{payload[0].value}{suffix}
        </p>
      </div>
    );
  }
  return null;
};

export function SalesAnalytics() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".chart-card", 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 75%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#818263] mb-4">Enterprise Intelligence</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-white">Sales Analytics Center</h3>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          
          <div className="chart-card bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 shadow-2xl">
            <h4 className="text-xl font-heading text-white mb-8">Annual Revenue Growth</h4>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="year" stroke="#a39c89" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#a39c89" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}B`} />
                  <Tooltip content={<CustomTooltip prefix="$" suffix="B" />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
                  <Line type="monotone" dataKey="value" stroke="#dcd4c1" strokeWidth={3} dot={{ r: 4, fill: '#818263', strokeWidth: 0 }} activeDot={{ r: 6, fill: '#dcd4c1' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 shadow-2xl">
            <h4 className="text-xl font-heading text-white mb-8">Luxury Sales Distribution</h4>
            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={luxurySalesData} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={2} dataKey="value">
                    {luxurySalesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip suffix="%" />} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#a39c89' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none -mt-8">
                 <span className="text-white font-heading text-3xl font-light">Asset Class</span>
              </div>
            </div>
          </div>

          <div className="chart-card bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 shadow-2xl">
            <h4 className="text-xl font-heading text-white mb-8">Global Transactions by Region</h4>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={transactionData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="#a39c89" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                  <Bar dataKey="value" fill="#818263" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 shadow-2xl">
            <h4 className="text-xl font-heading text-white mb-8">Luxury Market Share</h4>
            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={marketShareData} cx="50%" cy="50%" innerRadius={90} outerRadius={110} paddingAngle={5} dataKey="value" stroke="none">
                    {marketShareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#dcd4c1' : 'rgba(255,255,255,0.1)'} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip suffix="%" />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 <span className="text-5xl font-heading text-white">42%</span>
                 <span className="text-xs uppercase tracking-widest text-[#a39c89] mt-2">Haven Estate</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
