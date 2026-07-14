"use client";

import { useMemo } from 'react';
import { ComposedChart, Area, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function AdminAnalytics({ dataRaw }: { dataRaw?: Record<string, unknown>[] }) {
  const data = useMemo(() => {
    if (dataRaw && dataRaw.length > 0) return dataRaw;
    return [
      { name: 'Jan', traffic: 4000, leads: 2400 },
      { name: 'Feb', traffic: 3000, leads: 1398 },
      { name: 'Mar', traffic: 2000, leads: 9800 },
      { name: 'Apr', traffic: 2780, leads: 3908 },
      { name: 'May', traffic: 1890, leads: 4800 },
      { name: 'Jun', traffic: 2390, leads: 3800 },
      { name: 'Jul', traffic: 3490, leads: 4300 },
    ];
  }, [dataRaw]);

  return (
    <div className="h-[260px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dcd4c1" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#dcd4c1" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0ebe1" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b6658', fontSize: 12, fontWeight: 600}} dy={10} />
          <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#6b6658', fontSize: 12, fontWeight: 600}} />
          <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#818263', fontSize: 12, fontWeight: 600}} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#2c2a24', borderRadius: '12px', border: 'none', color: '#fffaf2', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
            itemStyle={{ color: '#dcd4c1', fontWeight: 'bold' }}
          />
          <Area yAxisId="left" type="monotone" dataKey="traffic" name="Network Traffic" stroke="#dcd4c1" strokeWidth={3} fillOpacity={1} fill="url(#colorTraffic)" activeDot={{ r: 6, fill: "#2c2a24", stroke: "#dcd4c1", strokeWidth: 3 }} />
          <Bar yAxisId="right" dataKey="leads" name="Qualified Leads" fill="#818263" radius={[4, 4, 0, 0]} maxBarSize={40} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
