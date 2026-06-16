import "dotenv/config";
import cors from "cors";
import express from "express";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AnalysisRequest } from "../types";
import { analyzeNews, normalizeApiKey } from "./llm";

const app = express();
const port = Number(process.env.PORT || 8787);
const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "../..");
const clientDist = join(projectRoot, "dist");
const clientIndex = join(clientDist, "index.html");

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, time: new Date().toISOString() });
});

app.post("/api/analyze", async (request, response) => {
  const body = request.body as AnalysisRequest;
  if (!body.news || body.news.trim().length < 10) {
    response.status(400).json({ error: "请输入至少 10 个字符的新闻内容。" });
    return;
  }
  if (body.provider !== "kimi" && body.provider !== "openai") {
    response.status(400).json({ error: "provider 必须是 kimi 或 openai。" });
    return;
  }
  const apiKey = normalizeApiKey(body.apiKey);
  if (body.apiKey?.trim() && !apiKey) {
    response.status(400).json({
      error: "API Key 看起来不对。请只粘贴以 sk- 开头的真实 key，不要粘贴报错文本或被星号遮住的 key。"
    });
    return;
  }
  try {
    const report = await analyzeNews({ ...body, news: body.news.trim(), apiKey });
    response.json({ report });
  } catch (error) {
    response.status(500).json({ error: error instanceof Error ? error.message : "分析失败" });
  }
});

if (existsSync(clientIndex)) {
  app.use(express.static(clientDist));
  app.use((request, response, next) => {
    if (request.method === "GET" && !request.path.startsWith("/api")) {
      response.sendFile(clientIndex);
      return;
    }
    next();
  });
}

app.listen(port, () => {
  console.log(`News Impact Sentiment Agent CUHK SZ listening on http://127.0.0.1:${port}`);
});
