"use client";

import { useState } from 'react';
import { 
  Settings as SettingsIcon,
  Bell,
  Lock,
  Globe,
  Database,
  Link2,
  Trash2,
  Check
} from "lucide-react";

export default function SettingsPage() {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="p-8 space-y-10 max-w-4xl">
      <header className="space-y-2">
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">SETTINGS</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">System Preference and API Control</p>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {/* API Configurations */}
        <section className="bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-rose-600/10 rounded-2xl border border-rose-600/20">
              <Link2 className="w-6 h-6 text-rose-500" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">API INTEGRATIONS</h3>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Connect external messaging engines</p>
            </div>
          </div>

          <div className="space-y-6">
             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">WAHA URL</label>
                <input 
                  type="text" 
                  defaultValue="https://waha-api.example.com"
                  className="w-full bg-[#0f172a] border border-slate-800 rounded-2xl px-6 py-4 text-sm text-slate-200 outline-none focus:border-rose-600 transition-all font-bold"
                />
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">FB WEBHOOK TOKEN</label>
                <input 
                  type="password" 
                  defaultValue="super_secret_token_123"
                  className="w-full bg-[#0f172a] border border-slate-800 rounded-2xl px-6 py-4 text-sm text-slate-200 outline-none focus:border-rose-600 transition-all font-bold"
                />
             </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-600/20">
              <Bell className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">NOTIFICATIONS</h3>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Control system alerts and sounds</p>
            </div>
          </div>

          <div className="space-y-4">
            <Toggle label="Enable Sound Alerts" defaultChecked />
            <Toggle label="Desktop Notifications" defaultChecked />
            <Toggle label="Email Summaries" />
          </div>
        </section>

        <div className="flex justify-end pt-4">
           <button 
            onClick={handleSave}
            className={`flex items-center gap-3 px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-2xl ${
              isSaved ? "bg-emerald-600 shadow-emerald-900/40" : "bg-rose-600 hover:bg-rose-700 shadow-rose-900/40"
            }`}
           >
             {isSaved ? <><Check className="w-5 h-5" /> All Saved</> : "Save Preferences"}
           </button>
        </div>
      </div>
    </div>
  );
}

function Toggle({ label, defaultChecked }: any) {
  return (
    <label className="flex items-center justify-between p-4 bg-[#0f172a]/50 rounded-2xl border border-slate-800/50 hover:border-slate-700 transition-all cursor-pointer group">
      <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">{label}</span>
      <div className="relative">
        <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-600"></div>
      </div>
    </label>
  );
}
