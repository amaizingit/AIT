"use client";

import { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Shield, 
  Activity, 
  MoreHorizontal,
  Mail,
  Phone
} from "lucide-react";

export default function EmployeesPage() {
  const employees = [
    { id: 1, name: "Admin", role: "Super Admin", status: "Active", email: "admin@omni.com", performance: 98 },
    { id: 2, name: "Hasnut Karim", role: "Executive", status: "Active", email: "hasnut@omni.com", performance: 85 },
    { id: 3, name: "Rafiq Islam", role: "Executive", status: "Away", email: "rafiq@omni.com", performance: 72 },
  ];

  return (
    <div className="p-8 space-y-10">
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-4xl font-black text-white tracking-tight uppercase">EMPLOYEES</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Team Access and Performance Matrix</p>
        </div>
        <button className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-3 transition-all active:scale-95 shadow-xl shadow-rose-900/20">
          <UserPlus className="w-5 h-5" /> Add Employee
        </button>
      </header>

      <div className="bg-[#1e293b]/30 rounded-[2.5rem] border border-slate-800/50 overflow-hidden shadow-2xl backdrop-blur-md">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#0f172a]/70 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] border-b border-slate-800/80">
              <th className="px-10 py-8">Member</th>
              <th className="px-10 py-8">Role</th>
              <th className="px-10 py-8">Status</th>
              <th className="px-10 py-8">Performance</th>
              <th className="px-10 py-8 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {employees.map((emp) => (
              <tr key={emp.id} className="group hover:bg-white/[0.02] transition-colors">
                <td className="px-10 py-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center font-black text-white shadow-lg">
                      {emp.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white text-base">{emp.name}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-[10px] text-slate-500 font-bold"><Mail className="w-3 h-3" /> {emp.email}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg w-fit">
                    <Shield className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{emp.role}</span>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${emp.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-500'}`} />
                    <span className={`text-[10px] font-black uppercase tracking-widest ${emp.status === 'Active' ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {emp.status}
                    </span>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="space-y-2 w-32">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-slate-500">Efficiency</span>
                      <span className="text-white">{emp.performance}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="bg-rose-600 h-full transition-all duration-1000" style={{ width: `${emp.performance}%` }} />
                    </div>
                  </div>
                </td>
                <td className="px-10 py-8 text-right">
                  <button className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-400 hover:text-white transition-all">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
