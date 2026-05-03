"use client";

import { useState, useEffect } from 'react';
import RealtimeSubscriber from '@/components/RealtimeSubscriber';
import { supabase } from '@/src/lib/supabase';
import { 
  BarChart3, 
  Users, 
  ShoppingCart, 
  MessageSquare,
  TrendingUp,
  ArrowUpRight,
  Activity,
  CheckCircle2
} from "lucide-react";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalChats: 0,
    totalEmployees: 0,
    totalOrders: 0,
    activeLeads: 0
  });

  const [recentMessages, setRecentMessages] = useState<any[]>([]);

  useEffect(() => {
    async function fetchInitialData() {
      // Fetch initial counts from Supabase
      const { count: chatsCount } = await supabase.from('chats').select('*', { count: 'exact', head: true });
      const { count: employeesCount } = await supabase.from('app_users').select('*', { count: 'exact', head: true });
      const { count: ordersCount } = await supabase.from('orders').select('*', { count: 'exact', head: true });
      
      setStats({
        totalChats: chatsCount || 0,
        totalEmployees: employeesCount || 0,
        totalOrders: ordersCount || 0,
        activeLeads: 0 // Placeholder
      });

      // Fetch recent messages
      const { data: messages } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);
      
      if (messages) setRecentMessages(messages);
    }

    fetchInitialData();
  }, []);

  const handleRealtimeMessage = (newMsg: any) => {
    setRecentMessages(prev => {
      // Check if message already exists to avoid duplicates (though INSERT event should be unique)
      if (prev.some(m => m.id === newMsg.id)) return prev;
      return [newMsg, ...prev.slice(0, 4)];
    });
  };

  const handleRealtimeChat = (updatedChat: any) => {
    // If it's a new chat, increment count
    setStats(prev => ({ ...prev, totalChats: prev.totalChats + 1 }));
  };

  return (
    <div className="p-8 space-y-10">
      <RealtimeSubscriber 
        onMessageReceived={handleRealtimeMessage}
        onChatUpdate={handleRealtimeChat}
      />

      <header className="space-y-2">
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">DASHBOARD</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Omni Inbox Intelligence Center</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<MessageSquare className="w-6 h-6 text-blue-400" />}
          label="Total Chats"
          value={stats.totalChats}
          trend="+12%"
        />
        <StatCard 
          icon={<Users className="w-6 h-6 text-emerald-400" />}
          label="Employees"
          value={stats.totalEmployees}
          trend="+2"
        />
        <StatCard 
          icon={<ShoppingCart className="w-6 h-6 text-rose-400" />}
          label="Total Orders"
          value={stats.totalOrders}
          trend="৳ 45K"
        />
        <StatCard 
          icon={<TrendingUp className="w-6 h-6 text-amber-400" />}
          label="Active Leads"
          value={stats.activeLeads}
          trend="8 Hot"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16" />
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            Live Activity Feed
          </h3>
          <div className="space-y-4">
            {recentMessages.length === 0 ? (
              <p className="text-slate-500 text-sm italic">Waiting for incoming messages...</p>
            ) : (
              recentMessages.map((msg, i) => (
                <div key={msg.id || i} className="flex items-center justify-between p-4 bg-[#0f172a]/50 rounded-2xl border border-slate-800/50 hover:border-slate-700 transition-colors group animate-in slide-in-from-right-4 duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-slate-300">
                      {msg.sender_name?.charAt(0) || "U"}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-none">{msg.sender_name || "Unknown User"}</p>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{msg.text || msg.body}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest">LIVE</p>
                    <p className="text-[10px] text-slate-600 font-mono">
                      {msg.created_at ? new Date(msg.created_at).toLocaleTimeString() : 'Now'}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-xl">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            System Health
          </h3>
          <div className="space-y-6">
            <HealthItem label="Supabase Connection" status="Online" color="emerald" />
            <HealthItem label="Viber API" status="Online" color="emerald" />
            <HealthItem label="FB Messenger" status="Healthy" color="emerald" />
            <HealthItem label="WAHA Server" status="Active" color="emerald" />
            <HealthItem label="Realtime Engine" status="Listening" color="blue" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }: any) {
  return (
    <div className="bg-[#1e293b]/50 border border-slate-800 p-8 rounded-[2rem] shadow-xl hover:bg-[#1e293b]/70 transition-all group relative overflow-hidden">
      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
      <div className="flex items-center justify-between mb-6">
        <div className="p-3 bg-[#0f172a] rounded-2xl border border-slate-800 shadow-inner">
          {icon}
        </div>
        <div className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg text-[10px] font-black italic">
          <ArrowUpRight className="w-3 h-3" /> {trend}
        </div>
      </div>
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">{label}</p>
      <p className="text-4xl font-black text-white">{value}</p>
    </div>
  );
}

function HealthItem({ label, status, color }: any) {
  const colorClasses: any = {
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    rose: "text-rose-400 bg-rose-500/10 border-rose-500/20"
  };

  return (
    <div className="flex items-center justify-between p-4 bg-[#0f172a]/30 rounded-2xl border border-slate-800/30">
      <span className="text-xs font-bold text-slate-400">{label}</span>
      <div className={`px-2 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest ${colorClasses[color]}`}>
        {status}
      </div>
    </div>
  );
}
