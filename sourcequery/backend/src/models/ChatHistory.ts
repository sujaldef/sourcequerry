import { SupabaseClient } from '@supabase/supabase-js';

export interface IMessage {
  id: string;
  chat_history_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  ts: Date;
}

export interface IChatHistory {
  id: string;
  user_id: string;
  chatId: string;
  title?: string;
  createdAt: Date;
}

export async function createChatHistory(
  supabase: SupabaseClient,
  data: Omit<IChatHistory, 'id' | 'createdAt'>
): Promise<{ data: IChatHistory | null; error: any }> {
  const { data: chat, error } = await supabase
    .from('chat_histories')
    .insert({
      user_id: data.user_id,
      chat_id: data.chatId,
      title: data.title,
    })
    .select()
    .single();

  if (error || !chat) {
    return { data: null, error };
  }

  return {
    data: {
      id: chat.id,
      user_id: chat.user_id,
      chatId: chat.chat_id,
      title: chat.title,
      createdAt: new Date(chat.created_at),
    },
    error: null,
  };
}

export async function addMessage(supabase: SupabaseClient, data: Omit<IMessage, 'id' | 'ts'>): Promise<IMessage> {
  const { data: msg, error } = await supabase
    .from('messages')
    .insert({
      chat_history_id: data.chat_history_id,
      role: data.role,
      content: data.content,
    })
    .select()
    .single();

  if (error) throw error;
  return {
    id: msg.id,
    chat_history_id: msg.chat_history_id,
    role: msg.role,
    content: msg.content,
    ts: new Date(msg.ts),
  };
}

export async function getChatHistoryWithMessages(supabase: SupabaseClient, chatId: string): Promise<IChatHistory & { messages: IMessage[] }> {
  const { data: chat, error: chatError } = await supabase
    .from('chat_histories')
    .select('*')
    .eq('chat_id', chatId)
    .single();

  if (chatError) throw chatError;

  const { data: messages, error: msgError } = await supabase
    .from('messages')
    .select('*')
    .eq('chat_history_id', chat.id)
    .order('ts', { ascending: true });

  if (msgError) throw msgError;

  return {
    id: chat.id,
    user_id: chat.user_id,
    chatId: chat.chat_id,
    title: chat.title,
    createdAt: new Date(chat.created_at),
    messages: messages.map(msg => ({
      id: msg.id,
      chat_history_id: msg.chat_history_id,
      role: msg.role,
      content: msg.content,
      ts: new Date(msg.ts),
    })),
  };
}