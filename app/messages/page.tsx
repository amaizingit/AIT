"use client";

import { useState } from 'react';
import { 
  MessageSquare,
  Search, 
  ListFilter, 
  MoreVertical, 
  Send, 
  Paperclip, 
  Smile, 
  Phone,
  Video,
  Info
} from "lucide-react";

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<any>(null);

  return (
    <div className="flex h-screen bg-[#0f172a] overflow-hidden">
      {/* Chats List Sidebar */}
      <aside className="w-[350px] border-r border-slate-800 flex flex-col bg-[#020617]/50">
        <div className="p-6 border-b border-slate-800 space-y-4">
          <h1 className="text-2xl font-black text-white uppercase tracking-tight">INBOX</h1>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search chats..." 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:border-rose-500 outline-none transition-all"
              />
            </div>
            <button className="p-2.5 bg-slate-800 border border-slate-700 rounded-xl text-slate-400 hover:text-white transition-all">
              <ListFilter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
          <ChatListItem 
            name="Sara Khan" 
            lastMsg="I need help with my WhatsApp API setup" 
            time="12:45" 
            unread={2} 
            active={selectedChat?.id === 1}
            onClick={() => setSelectedChat({ id: 1, name: "Sara Khan" })}
          />
          <ChatListItem 
            name="Jamal Ahmed" 
            lastMsg="Order confirmed! Thank you." 
            time="Yesterday" 
            active={selectedChat?.id === 2}
            onClick={() => setSelectedChat({ id: 2, name: "Jamal Ahmed" })}
          />
        </div>
      </aside>

      {/* Chat Window */}
      <main className="flex-1 flex flex-col relative">
        {selectedChat ? (
          <>
            <header className="h-20 border-b border-slate-800 px-8 flex items-center justify-between bg-[#1e293b]/20 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center font-bold text-white shadow-xl">
                  {selectedChat.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white">{selectedChat.name}</h4>
                  <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-slate-400 transition-all"><Phone className="w-5 h-5" /></button>
                <button className="p-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-slate-400 transition-all"><Video className="w-5 h-5" /></button>
                <button className="p-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-slate-400 transition-all"><Info className="w-5 h-5" /></button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar bg-slate-900/10">
              <Message bubble="Hi, how can I help you today?" me />
              <Message bubble="I'm having trouble with the session linking." />
            </div>

            <footer className="p-6 border-t border-slate-800 bg-[#020617]/50">
              <div className="max-w-4xl mx-auto flex items-end gap-3 bg-slate-900 border border-slate-800 rounded-2xl p-2 group focus-within:border-rose-500 transition-all shadow-2xl">
                <button className="p-3 text-slate-500 hover:text-white transition-colors"><Paperclip className="w-5 h-5" /></button>
                <textarea 
                  rows={1} 
                  placeholder="Type a message..." 
                  className="flex-1 bg-transparent border-none text-white text-sm outline-none py-3 px-2 resize-none max-h-32"
                />
                <button className="p-3 text-slate-500 hover:text-white transition-colors"><Smile className="w-5 h-5" /></button>
                <button className="p-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl transition-all shadow-lg shadow-rose-900/30">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 space-y-4">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center opacity-20">
              <MessageSquare className="w-10 h-10" />
            </div>
            <p className="text-sm font-bold uppercase tracking-widest opacity-30">Select a chat to start messaging</p>
          </div>
        )}
      </main>
    </div>
  );
}

function ChatListItem({ name, lastMsg, time, unread, active, onClick }: any) {
  return (
    <div 
      onClick={onClick}
      className={`p-4 rounded-2xl flex gap-4 cursor-pointer transition-all border border-transparent hover:bg-slate-800/30 ${
        active ? "bg-slate-800/50 border-slate-700/50" : ""
      }`}
    >
      <div className="w-12 h-12 rounded-2xl bg-slate-700 shrink-0 flex items-center justify-center font-bold text-white shadow-lg overflow-hidden">
        {name.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h4 className="text-sm font-bold text-white truncate">{name}</h4>
          <span className="text-[10px] text-slate-500 font-mono">{time}</span>
        </div>
        <p className="text-xs text-slate-500 truncate">{lastMsg}</p>
      </div>
      {unread && (
        <div className="w-5 h-5 bg-rose-600 text-white rounded-lg flex items-center justify-center text-[10px] font-black shadow-lg shadow-rose-900/30">
          {unread}
        </div>
      )}
    </div>
  );
}

function Message({ bubble, me }: any) {
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[70%] px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-lg ${
        me ? "bg-rose-600 text-white rounded-br-none" : "bg-[#1e293b] text-slate-200 rounded-bl-none border border-slate-800"
      }`}>
        {bubble}
      </div>
    </div>
  );
}
