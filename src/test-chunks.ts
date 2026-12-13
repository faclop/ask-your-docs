import { loadPdf } from "./loadPdf.js";
import { chunkPages } from "./chunker.js";

const pages = await loadPdf("docs/sample.pdf");
const chunks = chunkPages(pages);
console.log(`${pages.length} pages, ${chunks.length} chunks`);
console.log(chunks[0]);