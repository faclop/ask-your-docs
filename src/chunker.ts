export type Chunk = { page: number; text: string };

export function chunkPages(pages: string[], size = 1000, overlap = 200): Chunk[] {
  const chunks: Chunk[] = [];
  pages.forEach((pageText, i) => {
    if (!pageText.trim()) return;
    for (let start = 0; start < pageText.length; start += size - overlap) {
      chunks.push({ page: i + 1, text: pageText.slice(start, start + size) });
    }
  });
  return chunks;
}