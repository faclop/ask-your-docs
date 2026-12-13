import { loadPdf } from "./loadPdf.js";
import { chunkPages } from "./chunker.js";
import { search } from "./search.js";

const pages = await loadPdf("docs/attention.pdf");
const chunks = chunkPages(pages);

const results = search(chunks, "What is multi-head attention?");
for (const c of results) {
  console.log(`[page ${c.page}]`, c.text.slice(0, 200).replace(/\s+/g, " "), "\n");
}