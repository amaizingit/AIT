"use client";

import { useState, useEffect, useRef } from 'react';
import RealtimeSubscriber from '@/components/RealtimeSubscriber';
import { supabase } from '@/src/lib/supabase';
import { 
  Search, 
  ListFilter, 
  MoreVertical, 
  Send, 
  Paperclip, 
  Smile, 
  Phone,
  Video,
  Info,
  MessageSquare
} from "lucide-react";

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [chats, setChats] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchChats() {
      const { data } = await supabase
        .from('chats')
        .select('*')
        .order('last_time', { ascending: false });
      if (data) setChats(data);
    }
    fetchChats();
  }, []);

  useEffect(() => {
    if (selectedChat) {
      async function fetchMessages() {
        const { data } = await supabase
          .from('messages')
          .select('*')
          .eq('chat_id', selectedChat.id)
          .order('created_at', { ascending: true });
        if (data) setMessages(data);
      }
      fetchMessages();
    }
  }, [selectedChat]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;

    const msgData = {
      chat_id: selectedChat.id,
      text: newMessage,
      sender: 'me',
      sender_name: 'Admin',
      created_at: new Date().toISOString()
    };

    // Optimistic UI
    setMessages(prev => [...prev, msgData]);
    setNewMessage("");

    await supabase.from('messages').insert([msgData]);
    await supabase.from('chats').update({ last_msg: newMessage, last_time: new Date().toISOString() }).eq('id', selectedChat.id);
  };

  const onRealtimeMessage = (payload: any) => {
    if (selectedChat && payload.chat_id === selectedChat.id) {
      setMessages(prev => {
        if (prev.some(m => m.id === payload.id)) return prev;
        return [...prev, payload];
      });
    }
    // Update chat list last message
    setChats(prev => prev.map(c => 
      c.id === payload.chat_id 
        ? { ...c, last_msg: payload.text || payload.body, last_time: payload.created_at } 
        : c
    ).sort((a, b) => new Date(b.last_time).getTime() - new Date(a.last_time).getTime()));
  };

  const onRealtimeChat = (payload: any) => {
    setChats(prev => {
      const exists = prev.find(c => c.id === payload.id);
      if (exists) {
        return prev.map(c => c.id === payload.id ? payload : c);
      }
      return [payload, ...prev];
    });
  };

  return (
    <div className="flex h-screen bg-[#0f172a] overflow-hidden">
      <RealtimeSubscriber 
        onMessageReceived={onRealtimeMessage}
        onChatUpdate={onRealtimeChat}
      />

      {/* Chats List Sidebar */}
      <aside className="w-[380px] border-r border-slate-800 flex flex-col bg-[#020617]/50 relative z-10">
        <div className="p-6 border-b border-slate-800 space-y-4">
          <h1 className="text-2xl font-black text-white uppercase tracking-tight">INBOX</h1>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search matrix..." 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:border-rose-500 outline-none transition-all shadow-inner"
              />
            </div>
            <button className="p-2.5 bg-slate-800 border border-slate-700 rounded-xl text-slate-400 hover:text-white transition-all shadow-lg active:scale-95">
              <ListFilter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
          {chats.length === 0 ? (
            <p className="text-center text-slate-600 text-xs font-bold uppercase mt-20 opacity-30">No active sessions</p>
          ) : (
            chats.map((chat) => (
              <ChatListItem 
                key={chat.id}
                chat={chat}
                active={selectedChat?.id === chat.id}
                onClick={() => setSelectedChat(chat)}
              />
            ))
          )}
        </div>
      </aside>

      {/* Chat Window */}
      <main className="flex-1 flex flex-col relative bg-[#0f172a]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-rose-500/5 via-transparent to-transparent pointer-events-none" />
        
        {selectedChat ? (
          <>
            <header className="h-20 border-b border-slate-800 px-8 flex items-center justify-between bg-[#1e293b]/20 backdrop-blur-xl z-20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-600 flex items-center justify-center font-black text-white shadow-xl shadow-rose-900/20 text-lg">
                  {selectedChat.name?.charAt(0) || "U"}
                </div>
                <div>
                  <h4 className="font-bold text-white tracking-tight">{selectedChat.name}</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{selectedChat.platform || 'Active session'}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-3 bg-slate-800/50 hover:bg-slate-700 border border-slate-700/50 rounded-2xl text-slate-400 transition-all"><Phone className="w-5 h-5" /></button>
                <button className="p-3 bg-slate-800/50 hover:bg-slate-700 border border-slate-700/50 rounded-2xl text-slate-400 transition-all"><Video className="w-5 h-5" /></button>
                <button className="p-3 bg-slate-800/50 hover:bg-slate-700 border border-slate-700/50 rounded-2xl text-slate-400 transition-all"><Info className="w-5 h-5" /></button>
              </div>
            </header>

            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar z-10 bg-black/5"
            >
              {messages.map((msg, i) => (
                <Message key={msg.id || i} bubble={msg.text || msg.body} me={msg.sender === 'me'} time={new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} />
              ))}
            </div>

            <footer className="p-6 border-t border-slate-800 bg-[#020617]/50 z-20">
              <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex items-end gap-3 bg-slate-900 border border-slate-800 rounded-2xl p-2 group focus-within:border-rose-500 transition-all shadow-2xl">
                <button type="button" className="p-3 text-slate-500 hover:text-white transition-colors"><Paperclip className="w-5 h-5" /></button>
                <textarea 
                  rows={1} 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type an intelligence response..." 
                  className="flex-1 bg-transparent border-none text-white text-sm outline-none py-3 px-2 resize-none max-h-32 font-medium"
                />
                <button type="button" className="p-3 text-slate-500 hover:text-white transition-colors"><Smile className="w-5 h-5" /></button>
                <button type="submit" className="p-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl transition-all shadow-lg shadow-rose-900/40">
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 space-y-4">
            <div className="w-24 h-24 bg-slate-800/50 border border-slate-700/50 rounded-full flex items-center justify-center animate-pulse">
              <MessageSquare className="w-10 h-10 opacity-20" />
            </div>
            <div className="text-center space-y-1">
              <p className="text-sm font-black uppercase tracking-[0.3em] opacity-30">Select a secure session</p>
              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">End-to-End Encrypted Matrix</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function ChatListItem({ chat, active, onClick }: any) {
  return (
    <div 
      onClick={onClick}
      className={`p-4 rounded-2xl flex gap-4 cursor-pointer transition-all border border-transparent mb-1 group relative overflow-hidden ${
        active 
          ? "bg-rose-600/10 border-rose-600/20 shadow-lg" 
          : "hover:bg-slate-800/30 hover:border-slate-800/50"
      }`}
    >
      {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-600 rounded-r-full shadow-[0_0_15px_rgba(225,29,72,0.8)]" />}
      <div className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center font-black text-lg transition-transform group-hover:scale-105 shadow-xl ${
        active ? "bg-rose-600 text-white" : "bg-slate-800 text-slate-400"
      }`}>
        {chat.name?.charAt(0) || "U"}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-1">
          <h4 className={`text-sm font-bold truncate tracking-tight transition-colors ${active ? "text-white" : "text-slate-200"}`}>{chat.name}</h4>
          <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest mt-0.5">
            {chat.last_time ? new Date(chat.last_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
          </span>
        </div>
        <p className={`text-xs truncate transition-colors ${active ? "text-rose-200/60" : "text-slate-500"}`}>
          {chat.last_msg || "New conversation initiated"}
        </p>
      </div>
      {chat.unread > 0 && (
        <div className="w-5 h-5 bg-rose-600 text-white rounded-lg flex items-center justify-center text-[10px] font-black shadow-lg shadow-rose-900/30 absolute right-4 bottom-4">
          {chat.unread}
        </div>
      )}
    </div>
  );
}

function Message({ bubble, me, time }: any) {
  return (
    <div className={`flex flex-col ${me ? "items-end" : "items-start"}`}>
      <div className={`max-w-[70%] px-6 py-4 rounded-2xl text-[13px] font-medium leading-relaxed shadow-xl animate-in fade-in zoom-in-95 duration-300 ${
        me 
          ? "bg-rose-600 text-white rounded-tr-none shadow-rose-900/20" 
          : "bg-[#1e293b] text-slate-100 rounded-tl-none border border-slate-800"
      }`}>
        {bubble}
      </div>
      <span className="text-[9px] font-black text-slate-600 mt-2 uppercase tracking-widest">{time}</span>
    </div>
  );
}
