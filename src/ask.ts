import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";
import type { Chunk } from "./chunker.js";

const client = new Anthropic();

export async function ask(question: string, context: Chunk[]): Promise<string> {
  if (context.length === 0) {
    return "I couldn't find relevant information in the document.";
  }

  const sources = context
    .map((c, i) => `<source id="${i + 1}" page="${c.page}">\n${c.text}\n</source>`)
    .join("\n\n");

  const response = await client.messages.create({
    model: "claude-haiku-5-5",
    max_tokens: 600,
    system:
      "You answer questions using only the provided sources. " +
      "Cite the page of each fact like (p. 3). " +
      "If the sources do not contain the answer, say you could not find it in the document. " +
      "Do not use outside knowledge.",
    messages: [{ role: "user", content: `${sources}\n\nQuestion: ${question}` }],
  });

  return response.content
    .flatMap((b) => (b.type === "text" ? [b.text] : []))
    .join("\n");
}