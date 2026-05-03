"use client";

import { useState } from 'react';
import { 
  Check, 
  Zap, 
  Shield, 
  Globe, 
  MessageSquare, 
  BarChart3,
  CreditCard,
  Target
} from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "Starter Matrix",
      price: "৳2,500",
      period: "/month",
      desc: "Perfect for single-channel automation",
      features: ["1 Channel (WB/FB)", "1,000 Messages/mo", "Basic Analytics", "2 Support Seats"],
      color: "blue"
    },
    {
      name: "Business Omni",
      price: "৳8,500",
      period: "/month",
      desc: "The standard for growing teams",
      features: ["All Channels", "Unlimited Messages", "Advanced Intelligence", "10 Support Seats", "AI Message Drafting"],
      color: "rose",
      popular: true
    },
    {
      name: "Enterprise Core",
      price: "Custom",
      period: "",
      desc: "Full matrix control for large scales",
      features: ["Dedicated Server", "Custom API Integration", "Priority Support", "Unlimited Seats", "History Migration Tool"],
      color: "emerald"
    }
  ];

  return (
    <div className="p-8 space-y-10">
      <header className="space-y-2 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">SUBSCRIPTION MATRIX</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Scale your intelligence operations across the enterprise</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <PlanCard key={i} plan={plan} />
        ))}
      </div>

      {/* Trust Badges */}
      <div className="bg-[#1e293b]/30 p-10 rounded-[3rem] border border-slate-800/50 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           <TrustItem icon={<Shield className="text-rose-500" />} label="Bank-Grade Security" />
           <TrustItem icon={<Zap className="text-blue-500" />} label="Instant Activation" />
           <TrustItem icon={<Globe className="text-emerald-500" />} label="Global Matrix Access" />
           <TrustItem icon={<Target className="text-amber-500" />} label="99.9% Up-time SLA" />
        </div>
      </div>
    </div>
  );
}

function PlanCard({ plan }: any) {
  const colorMap: any = {
    blue: "bg-blue-600/10 border-blue-600/20 text-blue-500",
    rose: "bg-rose-600/10 border-rose-600/20 text-rose-500",
    emerald: "bg-emerald-600/10 border-emerald-500/20 text-emerald-500"
  };

  const btnColor: any = {
    blue: "bg-blue-600 hover:bg-blue-700 shadow-blue-900/30",
    rose: "bg-rose-600 hover:bg-rose-700 shadow-rose-900/30",
    emerald: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/30"
  };

  return (
    <div className={`bg-[#1e293b]/50 border border-slate-800 p-8 rounded-[3rem] shadow-2xl relative transition-all hover:scale-[1.02] ${plan.popular ? 'border-rose-500/30' : ''}`}>
      {plan.popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-rose-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
          Most Popular
        </div>
      )}
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-black text-white uppercase mb-2">{plan.name}</h3>
          <p className="text-xs text-slate-500 font-bold leading-relaxed">{plan.desc}</p>
        </div>
        
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black text-white">{plan.price}</span>
          <span className="text-slate-500 font-bold text-xs">{plan.period}</span>
        </div>

        <div className="h-px bg-slate-800/50" />

        <ul className="space-y-4">
          {plan.features.map((feature: string, i: number) => (
            <li key={i} className="flex items-center gap-3">
              <div className={`p-1 rounded-md border ${colorMap[plan.color]}`}>
                <Check className="w-3 h-3" />
              </div>
              <span className="text-xs font-bold text-slate-300">{feature}</span>
            </li>
          ))}
        </ul>

        <button className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-white transition-all shadow-xl active:scale-95 mt-4 ${btnColor[plan.color]}`}>
          Deploy Plan
        </button>
      </div>
    </div>
  );
}

function TrustItem({ icon, label }: any) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center shadow-xl">
        {icon}
      </div>
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
  );
}
