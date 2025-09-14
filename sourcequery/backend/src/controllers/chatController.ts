import { Request, Response } from 'express';
import { supabasePublic } from '../lib/supabase';
import { createChatHistory, addMessage, getChatHistoryWithMessages } from '../models/ChatHistory';
import { generateEmbedding, generateWithLLM } from '../Core/llmConnector';
import { log } from '../utils/logger';

interface ChatResponse {
  reply: string;
  metadata?: Record<string, any>;
}

export async function postQuery(req: Request & { userId?: string }, res: Response) {
  const { message, chatId } = req.body;
  log(`Processing query for user: ${req.userId}, chatId: ${chatId}`);

  try {
    if (!req.userId) return res.status(401).json({ error: 'Unauthorized' });
    if (!message || !chatId) return res.status(400).json({ error: 'Missing message or chatId' });

    // Fetch or create chat
    let { data: chatData, error: fetchError } = await supabasePublic
      .from('chat_histories')
      .select('*')
      .eq('chat_id', chatId)
      .eq('user_id', req.userId)
      .single();

    if (fetchError || !chatData) {
      const { data: newChat, error: createError } = await createChatHistory(supabasePublic, {
        user_id: req.userId,
        chatId,
        title: message.slice(0, 50),
      });
      if (createError || !newChat?.data) {
        log(`Failed to create chat history: ${createError?.message}`);
        return res.status(500).json({ error: 'Failed to create chat history' });
      }
      chatData = newChat.data;
    }

    // Add user message
    await addMessage(supabasePublic, {
      chat_history_id: chatData.id,
      role: 'user',
      content: message,
    });

    // Fetch persona
    const { data: userData, error: userError } = await supabasePublic
      .from('users')
      .select('persona')
      .eq('id', req.userId)
      .single();
    if (userError || !userData) {
      log(`Failed to fetch user persona: ${userError?.message}`);
      return res.status(500).json({ error: 'Failed to fetch user data' });
    }
    const persona = userData.persona || 'general';

    // Fetch chat history for context
    const { data: prevMessages, error: msgError } = await supabasePublic
      .from('messages')
      .select('role, content')
      .eq('chat_history_id', chatData.id)
      .order('ts', { ascending: true })
      .limit(10);  // Last 10 messages for context
    if (msgError) {
      log(`Failed to fetch chat history: ${msgError.message}`);
    }
    const history = prevMessages ? prevMessages.map(m => `${m.role.toUpperCase()}: ${m.content}`).join('\n') : '';

    // Generate query embedding and perform vector search
    const queryEmbedding = await generateEmbedding(message);
    const { data: matchedDocs, error: vectorError } = await supabasePublic.rpc('match_documents', {
      query_embedding: queryEmbedding,
      match_threshold: 0.78,
      match_count: 5,
      user_id: req.userId,
    });

    if (vectorError) {
      log(`Vector search error: ${vectorError.message}`);
      return res.status(500).json({ error: 'Vector search failed' });
    }

    const context = matchedDocs ? matchedDocs.map((d: any) => d.content).join('\n\n') : '(no relevant context found)';

    // Build prompt
    const prompt = `You are an assistant with a ${persona} tone. Use the CONTEXT and HISTORY to answer the QUESTION.
CONTEXT:
${context}
HISTORY:
${history}
QUESTION: ${message}
Answer concisely with citations like [doc:${matchedDocs ? matchedDocs[0].document_id : ''}] if relevant.`;

    // Generate LLM response
    const reply = await generateWithLLM(prompt, persona);

    // Add assistant message
    await addMessage(supabasePublic, {
      chat_history_id: chatData.id,
      role: 'assistant',
      content: reply,
    });

    // Metadata with citations
    const metadata = {
      citations: matchedDocs ? matchedDocs.map((d: any) => ({
        docId: d.document_id,
        similarity: d.similarity,
      })) : [],
    };

    res.json({ reply, metadata } as ChatResponse);
  } catch (err: any) {
    log(`Unexpected error in postQuery: ${err.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function getHistory(req: Request & { userId?: string }, res: Response) {
  log(`Fetching chat history for user: ${req.userId}`);

  try {
    if (!req.userId) return res.status(401).json({ error: 'Unauthorized' });

    const { data, error } = await supabasePublic
      .from('chat_histories')
      .select('*')
      .eq('user_id', req.userId)
      .order('created_at', { ascending: false });

    if (error) {
      log(`Error fetching chat history: ${error.message}`);
      return res.status(500).json({ error: 'Something went wrong' });
    }

    const histories = await Promise.all(
      data.map(async chat => await getChatHistoryWithMessages(supabasePublic, chat.chat_id))
    );

    res.json({ history: histories });
  } catch (err: any) {
    log(`Unexpected error in getHistory: ${err.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
}