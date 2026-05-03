"use client";

import { useState } from 'react';
import { 
  Database, 
  RefreshCw, 
  History, 
  ArrowRight, 
  ShieldCheck, 
  AlertTriangle,
  Layers,
  Search
} from "lucide-react";

export default function MigrationPage() {
  const [selectedChannel, setSelectedChannel] = useState("whatsapp");
  const [targetId, setTargetId] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

  const handleMigrate = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="p-8 space-y-10">
      <header className="space-y-2">
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">HISTORY MIGRATION</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Administrative Data Linking & Archive Control</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Migration Tool */}
        <div className="bg-[#1e293b]/50 border border-slate-800 p-10 rounded-[3rem] space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
          
          <div className="flex items-center gap-5 relative z-10">
            <div className="w-16 h-16 bg-emerald-600/20 border border-emerald-500/20 rounded-[1.5rem] flex items-center justify-center">
              <Database className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-white tracking-tight uppercase">MANUAL LINKING</h3>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Matrix Override Protocol</p>
            </div>
          </div>

          <p className="text-slate-400 text-sm leading-relaxed font-medium">
            Perform precision linking of conversation archives when platform identities change. This bypassing standard automation for high-level administrative intervention.
          </p>

          <div className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Destination Channel</label>
              <select 
                value={selectedChannel}
                onChange={(e) => setSelectedChannel(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-800 rounded-2xl px-6 py-4 text-sm text-white focus:border-emerald-500 outline-none transition-all appearance-none font-bold"
              >
                <option value="whatsapp">WhatsApp Business API</option>
                <option value="messenger">Facebook Messenger Page</option>
                <option value="tiktok">TikTok Business</option>
                <option value="linkedin">LinkedIn Professional</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Target Identity (Phone/Platform ID)</label>
              <div className="relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                <input 
                  type="text" 
                  placeholder="e.g. +8801700000000"
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-800 rounded-2xl pl-14 pr-6 py-4 text-sm text-white focus:border-emerald-500 outline-none transition-all placeholder:text-slate-700 font-bold"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={handleMigrate}
            disabled={isSyncing}
            className={`w-full py-5 rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-2xl ${
              isSyncing 
              ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
              : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/30 active:scale-[0.98]"
            }`}
          >
            {isSyncing ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <><RefreshCw className="w-5 h-5" /> Force Migration & Link</>
            )}
          </button>
        </div>

        {/* Audit Logs */}
        <div className="space-y-8">
           <div className="bg-[#1e293b]/30 border border-slate-800/40 p-8 rounded-[3rem] shadow-xl">
             <div className="flex items-center justify-between mb-8">
                <h5 className="font-black text-xs text-slate-500 uppercase tracking-widest flex items-center gap-3">
                  <History className="w-5 h-5 text-slate-600" />
                  Audit Control Logs
                </h5>
                <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">LIVE</span>
             </div>
             
             <div className="space-y-4">
               <LogItem action="Link Changed" from="WA:88017..." to="WA:88019..." time="2m ago" />
               <LogItem action="Manual Archive" from="FB:Page_92" to="Omni_DB" time="1h ago" />
               <LogItem action="Identity Link" from="Matrix_72" to="TikTok_01" time="Yesterday" />
             </div>
           </div>

           <div className="bg-rose-600/5 border border-rose-600/10 p-8 rounded-[2.5rem] flex items-center gap-6">
              <div className="w-16 h-16 bg-rose-600/20 rounded-2xl flex items-center justify-center shrink-0">
                <AlertTriangle className="w-8 h-8 text-rose-500" />
              </div>
              <div>
                <h6 className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1">Administrative Note</h6>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">
                  Migration actions are irreversible once committed to the permanent matrix database. Ensure all platform IDs are verified before forcing linking.
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function LogItem({ action, from, to, time }: any) {
  return (
    <div className="flex items-center justify-between p-5 bg-[#0f172a]/40 rounded-2xl border border-slate-800/30 hover:border-slate-700/50 transition-colors group">
      <div className="flex flex-col">
        <span className="text-xs font-black text-white uppercase tracking-tight">{action}</span>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] text-slate-500 font-mono italic">{from}</span>
          <ArrowRight className="w-3 h-3 text-slate-700 mx-1" />
          <span className="text-[10px] text-slate-400 font-mono font-bold">{to}</span>
        </div>
      </div>
      <div className="text-right">
        <span className="text-[10px] font-black text-slate-600 uppercase tabular-nums">{time}</span>
      </div>
    </div>
  );
}
