import { loadPdf } from "./loadPdf.js";
import { chunkPages } from "./chunker.js";
import { search } from "./search.js";
import { ask } from "./ask.js";

const question = process.argv[2] ?? "What is multi-head attention?";

const pages = await loadPdf("docs/attention.pdf");
const chunks = chunkPages(pages);
const relevant = search(chunks, question);

console.log(await ask(question, relevant));