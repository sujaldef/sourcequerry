import { env } from '../config/env';
import { log } from '../utils/logger';

interface OpenAIChatCompletionResponse {
  choices: {
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
}

interface OpenAIEmbeddingResponse {
  data: {
    embedding: number[];
  }[];
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export async function generateWithLLM(
  prompt: string,
  persona: string = 'general'
): Promise<string> {
  try {
    log('Generating LLM response...');

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.openaiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: `You are an assistant with a ${persona} tone.` },
          { role: 'user', content: prompt },
        ],
        max_tokens: 150,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`OpenAI API error: ${response.status} - ${errText}`);
    }

    const data = (await response.json()) as OpenAIChatCompletionResponse;

    if (!data.choices?.length || !data.choices[0].message?.content) {
      throw new Error('Invalid response from OpenAI');
    }

    return data.choices[0].message.content.trim();
  } catch (error) {
    log('LLM Error:', getErrorMessage(error));
    throw new Error('LLM service unavailable: ' + getErrorMessage(error));
  }
}

export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    log('Generating embedding...');

    const response = await fetch('https://api.openai.com/v1/embeddings', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.openaiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'text-embedding-ada-002',
        input: text,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`OpenAI API error: ${response.status} - ${errText}`);
    }

    const data = (await response.json()) as OpenAIEmbeddingResponse;
    return data.data[0].embedding;
  } catch (error) {
    log('Embedding Error:', getErrorMessage(error));
    throw new Error('Embedding service unavailable: ' + getErrorMessage(error));
  }
}