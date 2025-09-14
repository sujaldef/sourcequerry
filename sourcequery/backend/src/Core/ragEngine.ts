import { generateWithLLM } from './llmConnector';
import { similaritySearch, addChunks } from './vectorStore';
import { log } from '../utils/logger';

type ChatHistory = { question: string; answer: string; timestamp: number }[];
const chatMemory: Record<string, ChatHistory> = {};

export async function askRAG(opts: { namespace: string; question: string; persona: string }) {
  if (!opts.namespace || !opts.question) throw new Error('Namespace and question are required');

  log(`Performing RAG search for namespace: ${opts.namespace}, question: ${opts.question}`);
  const hits = await similaritySearch(opts.namespace, opts.question, 5);
  const context = hits.map(h => `- ${h.text} [${h.metadata?.docId || 'unknown'}]`).join('\n') || '(no context)';
  const history = chatMemory[opts.namespace]?.map(h => `${h.question} -> ${h.answer}`).join('\n') || '';

  const prompt = `You are an assistant with a ${opts.persona} tone. Use the CONTEXT and HISTORY to answer the QUESTION.
CONTEXT:
${context}
HISTORY:
${history}
QUESTION: ${opts.question}
Answer concisely with citations like [1], [2] if relevant.`;

  const answer = await generateWithLLM(prompt, opts.persona);
  chatMemory[opts.namespace] = [...(chatMemory[opts.namespace] || []), { question: opts.question, answer, timestamp: Date.now() }];
  log('RAG response generated successfully');
  return { answer, citations: hits.map((h, i) => ({ idx: i + 1, meta: h.metadata })) };
}

export async function processFile(namespace: string, fileContent: string) {
  log(`Processing file for namespace: ${namespace}`);
  const chunks = fileContent.split('\n\n').map((text, i) => ({
    text,
    metadata: { docId: namespace.split(':').pop() },
  }));
  await addChunks(namespace, chunks);
}