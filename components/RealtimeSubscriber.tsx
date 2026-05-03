"use client";

import { useEffect } from 'react';
import { supabase } from '@/src/lib/supabase';

interface RealtimeSubscriberProps {
  onMessageReceived?: (payload: any) => void;
  onChatUpdate?: (payload: any) => void;
}

export default function RealtimeSubscriber({ onMessageReceived, onChatUpdate }: RealtimeSubscriberProps) {
  useEffect(() => {
    // 1. Subscribe to Messages channel
    const messageChannel = supabase
      .channel('realtime_messages')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          console.log('Realtime message received:', payload);
          if (onMessageReceived) onMessageReceived(payload.new);
        }
      )
      .subscribe();

    // 2. Subscribe to Chats channel
    const chatChannel = supabase
      .channel('realtime_chats')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'chats' },
        (payload) => {
          console.log('Realtime chat update:', payload);
          if (onChatUpdate) onChatUpdate(payload.new);
        }
      )
      .subscribe();

    // 3. Cleanup on unmount
    return () => {
      supabase.removeChannel(messageChannel);
      supabase.removeChannel(chatChannel);
    };
  }, [onMessageReceived, onChatUpdate]);

  return null; // This component doesn't render anything
}
