"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  MessageSquare, 
  Users, 
  Settings, 
  ShoppingCart,
  BarChart3,
  Shield,
  RefreshCw,
  CreditCard,
  Bot,
  Plus
} from "lucide-react";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Inbox", href: "/messages", icon: MessageSquare },
  { name: "Employees", href: "/employees", icon: Users },
  { name: "Sales & Leads", href: "/orders", icon: ShoppingCart },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Automation", href: "/automation", icon: Bot },
  { name: "Post Composer", href: "/post-composer", icon: Plus },
  { name: "Migration", href: "/migration", icon: RefreshCw },
  { name: "Subscription", href: "/pricing", icon: CreditCard },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[80px] lg:w-[260px] h-screen bg-[#020617] border-r border-slate-800 flex flex-col fixed left-0 top-0 z-[100] transition-all">
      <div className="p-6 flex items-center justify-center lg:justify-start gap-3">
        <div className="w-10 h-10 bg-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-900/20">
          <Shield className="text-white w-6 h-6" />
        </div>
        <span className="hidden lg:block font-black text-xl text-white tracking-tight">
          OMNI<span className="text-rose-600">INBOX</span>
        </span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all group ${
                isActive 
                  ? "bg-rose-600 text-white shadow-xl shadow-rose-900/20" 
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
              }`}
            >
              <Icon className={`w-6 h-6 transition-transform group-hover:scale-110 ${isActive ? "" : "text-slate-500"}`} />
              <span className={`hidden lg:block font-bold text-sm tracking-wide`}>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center justify-center lg:justify-start gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
            <span className="text-xs font-black text-slate-400">AU</span>
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-black text-white">Admin User</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase">Super Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
