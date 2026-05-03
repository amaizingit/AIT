"use client";

import { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  Clock, 
  Zap, 
  Shield,
  Activity,
  BarChart3,
  Sparkles
} from "lucide-react";

const data = [
  { name: 'Mon', messages: 4000, orders: 2400, leads: 2400 },
  { name: 'Tue', messages: 3000, orders: 1398, leads: 2210 },
  { name: 'Wed', messages: 2000, orders: 9800, leads: 2290 },
  { name: 'Thu', messages: 2780, orders: 3908, leads: 2000 },
  { name: 'Fri', messages: 1890, orders: 4800, leads: 2181 },
  { name: 'Sat', messages: 2390, orders: 3800, leads: 2500 },
  { name: 'Sun', messages: 3490, orders: 4300, leads: 2100 },
];

const performanceData = [
  { name: 'Response Time', value: 85, fill: '#f43f5e' },
  { name: 'Resolution Rate', value: 72, fill: '#3b82f6' },
  { name: 'Customer Satisf.', value: 92, fill: '#10b981' },
];

export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-10">
      <header className="space-y-2">
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">ANALYTICS</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Intelligence Output & Data Visualization</p>
      </header>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatItem icon={<TrendingUp className="text-emerald-400" />} label="Growth" value="24.8%" status="UP" />
        <StatItem icon={<MessageSquare className="text-blue-400" />} label="Avg Response" value="1.2m" status="GOOD" />
        <StatItem icon={<Clock className="text-amber-400" />} label="Resolution" value="4h 30m" status="NORMAL" />
        <StatItem icon={<Zap className="text-rose-400" />} label="AI Conversion" value="68%" status="PREMIUM" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Main Traffic Chart */}
        <div className="bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-xl">
           <div className="flex justify-between items-center mb-8">
             <h3 className="text-xl font-black text-white flex items-center gap-3">
               <Activity className="w-5 h-5 text-rose-500" />
               TRAFFIC ANALYTICS
             </h3>
             <select className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-[10px] font-black text-white uppercase outline-none">
               <option>Last 7 Days</option>
               <option>Last 30 Days</option>
             </select>
           </div>
           <div className="h-[400px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={data}>
                 <defs>
                   <linearGradient id="colorMsg" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                 <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                 <YAxis stroke="#64748b" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px' }}
                   itemStyle={{ fontWeight: 'bold' }}
                 />
                 <Area type="monotone" dataKey="messages" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorMsg)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Intelligence Matrix */}
        <div className="space-y-8">
          <div className="bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-xl">
            <h3 className="text-xl font-black text-white mb-8 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-500" />
              INTELLIGENCE MATRIX
            </h3>
            <div className="space-y-6">
              {performanceData.map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                    <span>{item.name}</span>
                    <span className="text-white">{item.value}%</span>
                  </div>
                  <div className="h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/50 shadow-inner">
                    <div 
                      className="h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${item.value}%`, backgroundColor: item.fill }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform" />
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-[2rem] bg-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-900/40">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <div>
                <h4 className="text-2xl font-black text-white">HEALTH SCORE</h4>
                <p className="text-emerald-500 font-bold uppercase tracking-[0.2em] text-xs">Excellence Guaranteed</p>
              </div>
              <div className="flex-1 text-right">
                <span className="text-5xl font-black text-white">96</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatItem({ icon, label, value, status }: any) {
  return (
    <div className="bg-[#1e293b]/30 border border-slate-800/50 p-6 rounded-[2rem] hover:bg-[#1e293b]/50 transition-all flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800">
          {icon}
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</p>
          <p className="text-2xl font-black text-white">{value}</p>
        </div>
      </div>
      <div className="text-[9px] font-black italic text-slate-600 tracking-tighter uppercase px-2 py-1 bg-white/5 rounded-lg border border-white/5">
        {status}
      </div>
    </div>
  );
}
