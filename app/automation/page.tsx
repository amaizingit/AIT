"use client";

import { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Save, 
  X, 
  Zap, 
  Bot, 
  ShieldCheck,
  MessageSquare,
  Sparkles,
  ChevronDown
} from 'lucide-react';

interface Rule {
  id: string;
  trigger: string;
  response: string;
  platform: 'all' | 'facebook' | 'instagram' | 'tiktok';
  active: boolean;
}

export default function AutomationPage() {
  const [rules, setRules] = useState<Rule[]>([
    { id: '1', trigger: 'price, cost, how much', response: 'Hi! Our pricing starts from ৳2,500. Check your DMs for details!', platform: 'all', active: true },
    { id: '2', trigger: 'shipping, delivery', response: 'We ship across Bangladesh! Standard delivery takes 3-5 business days.', platform: 'all', active: true },
  ]);
  
  const [aiTone, setAiTone] = useState<'friendly' | 'sales' | 'support'>('sales');
  const [autoDM, setAutoDM] = useState(true);

  const addRule = () => {
    const newRule: Rule = {
      id: Date.now().toString(),
      trigger: '',
      response: '',
      platform: 'all',
      active: true
    };
    setRules([...rules, newRule]);
  };

  const removeRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id));
  };

  const updateRule = (id: string, updates: Partial<Rule>) => {
    setRules(rules.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  return (
    <div className="p-8 space-y-10">
      <header className="space-y-2">
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">AI AUTOMATION</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Intelligence Routing & Logic Control</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {/* Keyword Rules */}
          <section className="bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-10 shadow-xl space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="text-xl font-black text-white uppercase tracking-widest">Response Matrix</h3>
              </div>
              <button 
                onClick={addRule}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-white/10 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> New Rule
              </button>
            </div>

            <div className="space-y-4">
              {rules.map((rule) => (
                <div key={rule.id} className="p-8 bg-[#0f172a]/50 border border-slate-800 rounded-[2rem] group hover:border-slate-700 transition-all space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 max-w-[50%]">
                      <input 
                        value={rule.trigger}
                        onChange={(e) => updateRule(rule.id, { trigger: e.target.value })}
                        placeholder="Price, cost, available..."
                        className="bg-transparent border-none text-white font-black text-lg focus:outline-none w-full"
                      />
                      <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest mt-1">Triggers on keywords</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <select 
                        value={rule.platform}
                        onChange={(e) => updateRule(rule.id, { platform: e.target.value as any })}
                        className="bg-slate-900 border border-slate-800 rounded-xl text-[9px] font-black text-slate-400 px-4 py-2 focus:outline-none"
                      >
                        <option value="all">ALL PLATFORMS</option>
                        <option value="facebook">FACEBOOK</option>
                        <option value="instagram">INSTAGRAM</option>
                      </select>
                      <button onClick={() => removeRule(rule.id)} className="p-3 text-slate-600 hover:text-rose-500 transition-all bg-slate-950 rounded-xl">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <textarea 
                      value={rule.response}
                      onChange={(e) => updateRule(rule.id, { response: e.target.value })}
                      placeholder="Template output..."
                      className="w-full bg-[#020617] border border-slate-800 rounded-2xl p-5 text-sm text-slate-300 outline-none focus:border-rose-600 transition-all resize-none min-h-[100px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-8">
          <div className="bg-[#1e293b]/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-xl space-y-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-600/5 rounded-full blur-3xl -mr-16 -mt-16" />
            <div className="flex items-center gap-4">
              <div className="p-3 bg-rose-600/10 rounded-2xl border border-rose-600/20">
                <Sparkles className="w-6 h-6 text-rose-500" />
              </div>
              <h3 className="text-xl font-black text-white">GEN AI CORE</h3>
            </div>

            <div className="space-y-6">
               <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Autonomous Tone</p>
                  <div className="flex gap-2">
                    {['friendly', 'sales', 'support'].map(t => (
                      <button
                        key={t}
                        onClick={() => setAiTone(t as any)}
                        className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border ${aiTone === t ? 'bg-rose-600 border-rose-500 text-white shadow-xl shadow-rose-900/30' : 'bg-[#0f172a] border-slate-800 text-slate-500 hover:text-slate-300'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
               </div>

               <div className="h-px bg-slate-800" />

               <div className="flex items-center justify-between p-4 bg-[#0f172a] rounded-[1.5rem] border border-slate-800">
                  <div>
                    <p className="text-sm font-bold text-white">Auto-DM Flow</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Comment to Private</p>
                  </div>
                  <button 
                  onClick={() => setAutoDM(!autoDM)}
                  className={`w-12 h-6 rounded-full transition-all relative ${autoDM ? 'bg-emerald-600' : 'bg-slate-800'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${autoDM ? 'right-1' : 'left-1'}`} />
                  </button>
               </div>
            </div>
          </div>

          <div className="bg-emerald-600/5 border border-emerald-500/10 p-8 rounded-[2rem] flex items-center gap-4">
             <Bot className="w-10 h-10 text-emerald-500 shrink-0" />
             <p className="text-xs text-slate-400 font-medium leading-relaxed">
               Intelligence engine is processing <span className="text-emerald-500 font-bold">L4-Automation</span> level. Responses are generated with semantic intent verification.
             </p>
          </div>
          
          <button className="w-full py-6 bg-rose-600 hover:bg-rose-700 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-rose-900/40 transition-all flex items-center justify-center gap-3 active:scale-95">
             <Save className="w-5 h-5" /> Deploy Logic Matrix
          </button>
        </aside>
      </div>
    </div>
  );
}
