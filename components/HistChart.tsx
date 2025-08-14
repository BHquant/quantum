
'use client';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function HistChart({ data }:{ data:{x:number,y:number}[] }){
  return (
    <div style={{width:'100%',height:300}}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#0f172a" strokeDasharray="3 3" />
          <XAxis dataKey="x" tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <Tooltip contentStyle={{ background: '#0b1220', border: '1px solid #1f2937' }} />
          <Area type="monotone" dataKey="y" stroke="#60a5fa" fill="url(#g1)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
