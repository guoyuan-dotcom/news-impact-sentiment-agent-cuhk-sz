import type { AnalysisMode, AnalysisRequest, ImpactReport, ProviderId } from "../types";
import { demoReport } from "./demo";

interface ProviderConfig {
  id: ProviderId;
  label: string;
  model: string;
  baseUrl: string;
  apiKey?: string;
}

const defaults: Record<ProviderId, Omit<ProviderConfig, "id">> = {
  kimi: {
    label: "Kimi / Moonshot",
    model: process.env.MOONSHOT_MODEL || "kimi-k2.7-code",
    baseUrl: process.env.MOONSHOT_BASE_URL || "https://api.moonshot.cn/v1",
    apiKey: process.env.MOONSHOT_API_KEY
  },
  openai: {
    label: "OpenAI GPT",
    model: process.env.OPENAI_MODEL || "gpt-5.5",
    baseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
    apiKey: process.env.OPENAI_API_KEY
  }
};

export async function analyzeNews(request: AnalysisRequest): Promise<ImpactReport> {
  const provider = resolveProvider(request);
  if (!provider.apiKey) {
    return demoReport(provider.id, provider.model, request.mode);
  }

  const response = await fetch(`${provider.baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${provider.apiKey}`
    },
    body: JSON.stringify({
      model: provider.model,
      temperature: 1,
      response_format: { type: "json_object" },
      ...(provider.id === "kimi" ? { max_tokens: 8192 } : {}),
      messages: [
        {
          role: "system",
          content:
            "你是一个中文金融研究 agent。请只输出 JSON，不要 markdown。字段必须严格匹配：providerLabel, model, mode, demoMode, event, industries, ashare, us, scenarios, monitors, risks, conclusion。"
        },
        {
          role: "user",
          content: buildPrompt(request.news, request.mode, provider)
        }
      ]
    })
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error(`${provider.label} API Key 验证失败，请确认供应商和 key 是否匹配。`);
    }
    throw new Error(`LLM request failed (${response.status}): ${(await response.text()).slice(0, 500)}`);
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("LLM response did not include content");
  const parsed = JSON.parse(content) as ImpactReport;
  return { ...parsed, providerLabel: provider.label, model: provider.model, mode: request.mode, demoMode: false };
}

function resolveProvider(request: AnalysisRequest): ProviderConfig {
  const fallback = defaults[request.provider] || defaults.kimi;
  return {
    id: request.provider,
    label: fallback.label,
    model: request.model?.trim() || fallback.model,
    baseUrl: sanitizeBaseUrl(request.baseUrl) || fallback.baseUrl,
    apiKey: normalizeApiKey(request.apiKey) || normalizeApiKey(fallback.apiKey)
  };
}

function buildPrompt(news: string, mode: AnalysisMode, provider: ProviderConfig): string {
  return `
请分析下面新闻对 AI 产业链、市场情绪、A股和美股映射的影响。模式：${mode}。

要求：
1. event.sentiment 使用 positive/negative/mixed/neutral。
2. industries 至少 4 项，intensity 0-100。
3. ashare 至少 3 项，us 至少 3 项。
4. scenarios 3 项，概率合计接近 100。
5. monitors 和 risks 用中文短句。
6. 不构成投资建议。

新闻：
${news}

供应商：${provider.label}
`;
}

function sanitizeBaseUrl(value?: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  try {
    const url = new URL(trimmed);
    if (!["https:", "http:"].includes(url.protocol)) return undefined;
    return trimmed.replace(/\/chat\/completions\/?$/, "").replace(/\/$/, "");
  } catch {
    return undefined;
  }
}

export function normalizeApiKey(value?: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed || trimmed.includes("*")) return undefined;
  return trimmed.match(/sk-[A-Za-z0-9_-]{20,}/)?.[0];
}
