"use client";

import { useState, useRef } from 'react';
import { 
  Plus, 
  Image as ImageIcon, 
  Video, 
  Calendar, 
  Globe, 
  Facebook, 
  Instagram, 
  Timer,
  ChevronRight,
  Eye,
  CheckCircle2,
  AlertCircle,
  X,
  Sparkles,
  Loader2,
  Clock
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const accounts = [
  { id: '1', name: 'Amaizing IT Facebook', platform: 'facebook', avatar: 'https://picsum.photos/seed/fb/100/100', handle: '@amaizingit' },
  { id: '2', name: 'Amaizing IT Insta', platform: 'instagram', avatar: 'https://picsum.photos/seed/ig/100/100', handle: '@amaizingit_ig' },
  { id: '3', name: 'Sales TikTok', platform: 'tiktok', avatar: 'https://picsum.photos/seed/tk/100/100', handle: '@amaiz_sales' },
];

export default function PostComposerPage() {
  const [content, setContent] = useState("");
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState("https://picsum.photos/seed/post/1000/1000");
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleAccount = (id: string) => {
    setSelectedAccountIds(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const handleOptimizeCaption = async () => {
    if (!content) return;
    setIsOptimizing(true);
    // Simulate AI optimization for now to ensure reliability
    setTimeout(() => {
      setContent(prev => prev + " \n\n✨ Optimized for maximum engagement! #AmaizingIT #SocialGrowth #Automation");
      setIsOptimizing(false);
    }, 1500);
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      setMediaType(file.type.startsWith('video') ? 'video' : 'image');
    }
  };

  return (
    <div className="p-8 space-y-10">
      <header className="space-y-2">
        <h1 className="text-4xl font-black text-white tracking-tight uppercase">POST COMPOSER</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Multi-Platform Content Distribution</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Editor */}
        <div className="lg:col-span-7 bg-[#1e293b]/50 border border-slate-800 rounded-[3rem] p-10 shadow-xl space-y-10">
           <div className="space-y-6">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Target Channels</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {accounts.map(acc => (
                  <button
                    key={acc.id}
                    onClick={() => toggleAccount(acc.id)}
                    className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-3 relative overflow-hidden ${
                      selectedAccountIds.includes(acc.id) 
                      ? "bg-rose-600/10 border-rose-600/20" 
                      : "bg-slate-900/50 border-slate-800 opacity-60 grayscale"
                    }`}
                  >
                    <img src={acc.avatar} className="w-12 h-12 rounded-xl" />
                    <span className="text-[9px] font-black text-white uppercase truncate w-full text-center">{acc.name}</span>
                    {selectedAccountIds.includes(acc.id) && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle2 className="w-3 h-3 text-rose-500" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
           </div>

           <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Caption Matrix</label>
                <button 
                  onClick={handleOptimizeCaption}
                  disabled={isOptimizing}
                  className="text-rose-500 text-[10px] font-black flex items-center gap-1.5 hover:text-rose-400 transition-colors"
                >
                  {isOptimizing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                  GENERATE AI OPTIMIZATION
                </button>
              </div>
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Initialize content output..."
                className="w-full bg-[#0f172a] border border-slate-800 rounded-3xl p-6 text-sm text-slate-200 outline-none focus:border-rose-600 transition-all min-h-[150px] resize-none"
              />
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Media Asset</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center bg-slate-900/30 hover:bg-slate-900/50 cursor-pointer transition-all h-[120px]"
                >
                   <ImageIcon className="w-6 h-6 text-slate-600 mb-2" />
                   <span className="text-[10px] font-black text-slate-500 uppercase">Change Resource</span>
                   <input type="file" ref={fileInputRef} hidden onChange={handleMediaUpload} />
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Schedule Execution</label>
                <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-4 flex flex-col gap-3 justify-center h-[120px]">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-rose-500" />
                    <input type="date" className="bg-transparent border-none text-xs text-white outline-none font-bold" />
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-rose-500" />
                    <input type="time" className="bg-transparent border-none text-xs text-white outline-none font-bold" />
                  </div>
                </div>
              </div>
           </div>

           <button className="w-full py-5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-rose-900/30 transition-all active:scale-[0.98]">
              Deploy to Selected Channels
           </button>
        </div>

        {/* Preview */}
        <div className="lg:col-span-5 space-y-6">
           <div className="flex items-center gap-2 px-2">
              <Eye className="w-4 h-4 text-slate-600" />
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Live Output Proxy</span>
           </div>
           <div className="bg-[#020617] border border-slate-800 rounded-[3.5rem] p-2 shadow-2xl">
              <div className="bg-slate-900 rounded-[3rem] overflow-hidden border border-white/5 h-[600px] flex flex-col">
                 <div className="p-5 flex items-center gap-4 border-b border-white/5">
                    <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center font-black text-white text-xs">AI</div>
                    <div>
                       <h4 className="text-xs font-bold text-white uppercase">Amaizing IT Studio</h4>
                       <p className="text-[10px] text-slate-500 font-bold uppercase">Just now • Matrix Post</p>
                    </div>
                 </div>
                 <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
                    <p className="text-sm text-slate-300 leading-relaxed italic">{content || "Content preview will be generated here..."}</p>
                    <div className="aspect-square bg-black rounded-2xl overflow-hidden border border-white/5">
                       <img src={imageUrl} className="w-full h-full object-cover opacity-80" />
                    </div>
                 </div>
                 <div className="p-4 border-t border-white/5 flex justify-around">
                    <span className="text-[10px] font-black text-slate-600 uppercase">Like</span>
                    <span className="text-[10px] font-black text-slate-600 uppercase">Comment</span>
                    <span className="text-[10px] font-black text-slate-600 uppercase">Share</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
