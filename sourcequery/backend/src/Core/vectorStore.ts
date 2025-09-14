type Chunk = { text: string; metadata?: { docId?: string; page?: number } };
const memory: Record<string, Chunk[]> = {};

export async function addChunks(namespace: string, chunks: Chunk[]) {
  if (!namespace) throw new Error('Namespace is required');
  memory[namespace] = (memory[namespace] || []).concat(chunks);
}

export async function similaritySearch(namespace: string, query: string, k = 4): Promise<Chunk[]> {
  if (!namespace) throw new Error('Namespace is required');
  const corpus = memory[namespace] || [];
  if (!corpus.length) return [];

  return [...corpus]
    .map(c => ({ c, score: jaccardSimilarity(c.text, query) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map(x => x.c);
}

function jaccardSimilarity(a: string, b: string): number {
  const setA = new Set(a.toLowerCase().split(/\W+/).filter(w => w));
  const setB = new Set(b.toLowerCase().split(/\W+/).filter(w => w));
  const intersection = new Set([...setA].filter(x => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  return intersection.size / union.size;
}