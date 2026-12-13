import type { Chunk } from "./chunker.js";

function tokenize(text: string): string[] {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .match(/[a-z0-9]+/g) ?? []
  );
}

export function search(chunks: Chunk[], query: string, topK = 4): Chunk[] {
  const docs = chunks.map((c) => tokenize(c.text));
  const N = docs.length;

  // en cuántos fragmentos aparece cada palabra
  const df = new Map<string, number>();
  for (const d of docs) {
    for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);
  }

  const queryTokens = [...new Set(tokenize(query))];

  const scored = chunks.map((chunk, i) => {
    const d = docs[i];
    let score = 0;
    for (const t of queryTokens) {
      const tf = d.filter((x) => x === t).length;
      if (tf === 0) continue;
      const idf = Math.log(1 + N / (df.get(t) ?? 1));
      score += (tf / d.length) * idf;
    }
    return { chunk, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((s) => s.chunk);
}