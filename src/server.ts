import express from "express";
import multer from "multer";
import rateLimit from "express-rate-limit";
import { loadPdfBuffer } from "./loadPdf.js";
import { chunkPages, type Chunk } from "./chunker.js";
import { search } from "./search.js";
import { ask } from "./ask.js";

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

app.use(express.json());
app.set("trust proxy", 1);
app.use(
  ["/upload", "/ask"],
  rateLimit({ windowMs: 60 * 60 * 1000, limit: 30 }),
);
app.use(express.static("public"));

let chunks: Chunk[] = []; // demo: un solo documento a la vez

app.post("/upload", upload.single("pdf"), async (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: "No file uploaded" });
    return;
  }
  try {
    const pages = await loadPdfBuffer(new Uint8Array(req.file.buffer));
    chunks = chunkPages(pages);
    res.json({ pages: pages.length, chunks: chunks.length });
  } catch {
    res.status(400).json({ error: "Could not read this PDF" });
  }
});

app.post("/ask", async (req, res) => {
  const question = String(req.body?.question ?? "").trim();
  if (!question) {
    res.status(400).json({ error: "Empty question" });
    return;
  }
  if (question.length > 500) {
    res.status(400).json({ error: "Question too long" });
    return;
  }
  if (chunks.length === 0) {
    res.status(400).json({ error: "Upload a PDF first" });
    return;
  }
  try {
    const answer = await ask(question, search(chunks, question));
    res.json({ answer });
  } catch {
    res.status(500).json({ error: "Something went wrong" });
  }
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`http://localhost:${port}`));