"use client";

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function SellerAnalytics({ dataRaw }: { dataRaw?: Record<string, unknown>[] }) {
  const data = useMemo(() => {
    if (dataRaw && dataRaw.length > 0) return dataRaw;
    // Mock localized listing performance data
    return [
      { name: 'W1', views: 240, leads: 4 },
      { name: 'W2', views: 350, leads: 8 },
      { name: 'W3', views: 320, leads: 6 },
      { name: 'W4', views: 480, leads: 12 },
      { name: 'W5', views: 410, leads: 9 },
      { name: 'W6', views: 590, leads: 18 },
    ];
  }, [dataRaw]);

  return (
    <div className="h-[260px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#dcd4c1" opacity={0.6} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b6658', fontSize: 12, fontWeight: 600}} dy={10} />
          <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#6b6658', fontSize: 12, fontWeight: 600}} />
          <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#818263', fontSize: 12, fontWeight: 600}} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#2c2a24', borderRadius: '12px', border: 'none', color: '#fffaf2', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
            itemStyle={{ color: '#dcd4c1', fontWeight: 'bold' }}
            cursor={{fill: '#f0ebe1'}}
          />
          <Bar yAxisId="left" dataKey="views" name="Profile Views" fill="#818263" radius={[4, 4, 0, 0]} />
          <Bar yAxisId="right" dataKey="leads" name="Captured Leads" fill="#dcd4c1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
