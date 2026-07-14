"use client";

import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function BuyerAnalytics({ dataRaw }: { dataRaw?: Record<string, unknown>[] }) {
  const data = useMemo(() => {
    if (dataRaw && dataRaw.length > 0) return dataRaw;
    // Mock localized luxury trajectory if unprovided
    return [
      { name: 'Jan', value: 12.5 },
      { name: 'Feb', value: 12.8 },
      { name: 'Mar', value: 13.1 },
      { name: 'Apr', value: 12.9 },
      { name: 'May', value: 13.5 },
      { name: 'Jun', value: 14.2 },
    ];
  }, [dataRaw]);

  return (
    <div className="h-[300px] w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818263" stopOpacity={0.5}/>
              <stop offset="95%" stopColor="#818263" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#dcd4c1" opacity={0.6} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b6658', fontSize: 12, fontWeight: 600}} dy={10} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b6658', fontSize: 12, fontWeight: 600}} tickFormatter={(val) => `$${val}M`} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#2c2a24', borderRadius: '12px', border: 'none', color: '#fffaf2', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
            itemStyle={{ color: '#dcd4c1', fontWeight: 'bold' }}
            formatter={(value) => [`$${value}M`, 'Estimated Value']}
            labelStyle={{ color: '#fffaf2', fontWeight: 600, paddingBottom: '4px' }}
          />
          <Area type="monotone" dataKey="value" stroke="#818263" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" activeDot={{ r: 6, fill: "#2c2a24", stroke: "#818263", strokeWidth: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
