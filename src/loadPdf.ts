import { readFile } from "node:fs/promises";
import { extractText, getDocumentProxy } from "unpdf";

export async function loadPdf(path: string): Promise<string[]> {
  const data = await readFile(path);
  const pdf = await getDocumentProxy(new Uint8Array(data));
  const { text } = await extractText(pdf, { mergePages: false });
  return text; // un texto por página
}