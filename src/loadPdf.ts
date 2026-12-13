import { readFile } from "node:fs/promises";
import { extractText, getDocumentProxy } from "unpdf";

export async function loadPdfBuffer(data: Uint8Array): Promise<string[]> {
  const pdf = await getDocumentProxy(data);
  const { text } = await extractText(pdf, { mergePages: false });
  return text;
}

export async function loadPdf(path: string): Promise<string[]> {
  return loadPdfBuffer(new Uint8Array(await readFile(path)));
}