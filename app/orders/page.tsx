"use client";

import { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Target, 
  Filter, 
  Download, 
  Plus,
  MoreVertical,
  ArrowUpRight,
  User,
  Facebook,
  Phone
} from "lucide-react";
import { supabase } from '@/src/lib/supabase';

export default function OrdersLeadsPage() {
  const [activeTab, setActiveTab] = useState<'orders' | 'leads'>('orders');
  const [orders, setOrders] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      const { data: ordersData } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
      const { data: leadsData } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
      
      if (ordersData) setOrders(ordersData);
      if (leadsData) setLeads(leadsData);
    }
    fetchData();
  }, []);

  return (
    <div className="p-8 space-y-10">
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-white tracking-tight uppercase">SALES & LEADS</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Revenue Operations Dashboard</p>
        </div>
        <div className="flex gap-4">
           <div className="flex bg-[#1e293b]/50 p-1 rounded-2xl border border-slate-800">
             <button 
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'orders' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
             >
               Orders
             </button>
             <button 
              onClick={() => setActiveTab('leads')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'leads' ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
             >
               Leads
             </button>
           </div>
           <button className="bg-white/5 hover:bg-white/10 text-white p-4 rounded-2xl border border-white/10 transition-all"><Download className="w-5 h-5" /></button>
           <button className="bg-rose-600 hover:bg-rose-700 text-white px-6 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-xl shadow-rose-900/20">
             <Plus className="w-5 h-5" /> New {activeTab === 'orders' ? 'Order' : 'Lead'}
           </button>
        </div>
      </header>

      {activeTab === 'orders' ? (
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-[#1e293b]/30 rounded-[2.5rem] border border-slate-800/50 overflow-hidden shadow-2xl backdrop-blur-md">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#0f172a]/70 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] border-b border-slate-800/80">
                  <th className="px-10 py-8">Customer</th>
                  <th className="px-10 py-8">Product/Plan</th>
                  <th className="px-10 py-8">Amount</th>
                  <th className="px-10 py-8">Payment</th>
                  <th className="px-10 py-8">Status</th>
                  <th className="px-10 py-8 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {orders.length === 0 ? (
                   <tr>
                     <td colSpan={6} className="px-10 py-20 text-center text-slate-500 font-bold uppercase tracking-widest text-xs opacity-30">No orders found in matrix</td>
                   </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="group hover:bg-white/[0.02] transition-colors">
                      <td className="px-10 py-8">
                        <div>
                          <p className="font-bold text-white mb-1">{order.customer_name || "Unknown Customer"}</p>
                          <p className="text-[10px] text-slate-500 font-mono">{order.order_number || order.id}</p>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <span className="text-sm text-slate-300 font-bold">{order.item_name}</span>
                      </td>
                      <td className="px-10 py-8 font-mono text-white text-sm">৳{order.amount}</td>
                      <td className="px-10 py-8">
                        <div className="flex flex-col gap-1 text-[10px] font-black uppercase">
                          <span className="text-emerald-400">Paid: ৳{order.paid}</span>
                          <span className="text-rose-400">Due: ৳{order.due}</span>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-10 py-8 text-right">
                        <button className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-400 transition-all"><MoreVertical className="w-5 h-5" /></button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: any = {
    Paid: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Partial: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Unpaid: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    Pending: "bg-blue-500/10 text-blue-400 border-blue-500/20"
  };
  return (
    <span className={`px-3 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest ${colors[status] || "bg-slate-500/10 text-slate-400 border-slate-500/20"}`}>
      {status}
    </span>
  );
}

function LeadCard({ lead }: any) {
  return (
    <div className="bg-[#1e293b]/50 border border-slate-800 p-6 rounded-[2rem] hover:bg-[#1e293b]/80 transition-all group relative overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-3 items-center">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-white">
            {lead.name?.charAt(0) || "L"}
          </div>
          <div>
            <h4 className="font-bold text-white">{lead.name}</h4>
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase">
              {lead.source === 'Facebook' ? <Facebook className="w-3 h-3" /> : <Phone className="w-3 h-3" />}
              {lead.source}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{lead.status}</span>
          <span className="text-xs font-mono text-slate-400 mt-1">{lead.score}% Hot</span>
        </div>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mb-6">
        <div className="bg-rose-600 h-full transition-all duration-1000" style={{ width: `${lead.score}%` }} />
      </div>
      <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
        <span>Assigned to: {lead.assigned_to || "Unassigned"}</span>
        <button className="text-rose-500 hover:text-rose-400 flex items-center gap-1">
          Profile <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
