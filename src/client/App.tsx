import {
  Activity,
  ArrowDownToLine,
  BarChart3,
  BrainCircuit,
  Building2,
  CircleAlert,
  KeyRound,
  Loader2,
  Network,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { useMemo, useState } from "react";
import type {
  AnalysisMode,
  AnalyzeResponse,
  EquityMapping,
  ImpactDirection,
  ImpactReport,
  IndustryImpact,
  ProviderId
} from "../types";

const providerDefaults: Record<ProviderId, { label: string; model: string; baseUrl: string }> = {
  kimi: {
    label: "Kimi",
    model: "kimi-k2.7-code",
    baseUrl: "https://api.moonshot.cn/v1"
  },
  openai: {
    label: "GPT",
    model: "gpt-5.5",
    baseUrl: "https://api.openai.com/v1"
  }
};

const sampleNews =
  "上线仅四日就遭下架，Fable 5 和 Mythos 5 被美国政府列入出口管制范围，Anthropic 表示将服从指令但并不认同该判断。市场担心前沿模型访问权被纳入国家安全和身份审查框架。";

export default function App() {
  const [news, setNews] = useState(sampleNews);
  const [provider, setProvider] = useState<ProviderId>("kimi");
  const [mode, setMode] = useState<AnalysisMode>("fast");
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState(providerDefaults.kimi.model);
  const [baseUrl, setBaseUrl] = useState(providerDefaults.kimi.baseUrl);
  const [report, setReport] = useState<ImpactReport | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [equityTab, setEquityTab] = useState<"ashare" | "us">("ashare");

  const selectedEquities = useMemo(
    () => (equityTab === "ashare" ? report?.ashare || [] : report?.us || []),
    [equityTab, report]
  );

  function switchProvider(next: ProviderId) {
    setProvider(next);
    setModel(providerDefaults[next].model);
    setBaseUrl(providerDefaults[next].baseUrl);
  }

  async function runAnalysis() {
    const normalizedApiKey = normalizeApiKey(apiKey);
    if (apiKey.trim() && !normalizedApiKey) {
      setError("API Key 看起来不对。请只粘贴以 sk- 开头的真实 key，不要粘贴报错文本或被星号遮住的 key。");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ news, provider, apiKey: normalizedApiKey, model, baseUrl, mode })
      });
      const data = (await response.json()) as AnalyzeResponse & { error?: string };
      if (!response.ok) throw new Error(data.error || "分析失败");
      setReport(data.report);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "分析失败");
    } finally {
      setLoading(false);
    }
  }

  function downloadJson() {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `news-impact-${Date.now()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <aside className="input-panel">
          <div className="brand-row">
            <div className="brand-mark">
              <BrainCircuit size={21} />
            </div>
            <div>
              <h1>News Impact Agent CUHK SZ</h1>
              <p>产业链与市场情绪推演台</p>
            </div>
          </div>

          <label className="field-label" htmlFor="news">
            新闻输入
          </label>
          <textarea
            id="news"
            className="news-input"
            value={news}
            onChange={(event) => setNews(event.target.value)}
            placeholder="粘贴新闻正文、公告、政策摘要或研报摘录"
          />

          <div className="control-block">
            <span className="field-label">模型供应商</span>
            <div className="segmented">
              {(["kimi", "openai"] as ProviderId[]).map((item) => (
                <button
                  key={item}
                  className={provider === item ? "active" : ""}
                  type="button"
                  onClick={() => switchProvider(item)}
                >
                  <Sparkles size={16} />
                  {providerDefaults[item].label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <span className="field-label">Agent 模式</span>
            <div className="segmented">
              <button className={mode === "fast" ? "active" : ""} type="button" onClick={() => setMode("fast")}>
                <Activity size={16} />
                标准
              </button>
              <button className={mode === "deep" ? "active" : ""} type="button" onClick={() => setMode("deep")}>
                <Network size={16} />
                深度
              </button>
            </div>
          </div>

          <label className="field-label" htmlFor="api-key">
            API Key
          </label>
          <div className="input-with-icon">
            <KeyRound size={17} />
            <input
              id="api-key"
              type="password"
              value={apiKey}
              onChange={(event) => setApiKey(event.target.value)}
              placeholder="留空则使用服务端 .env，仍为空则演示模式"
              autoComplete="off"
            />
          </div>

          <div className="two-col">
            <label>
              <span className="field-label">模型</span>
              <input value={model} onChange={(event) => setModel(event.target.value)} />
            </label>
            <label>
              <span className="field-label">Base URL</span>
              <input value={baseUrl} onChange={(event) => setBaseUrl(event.target.value)} />
            </label>
          </div>

          <button className="run-button" type="button" onClick={runAnalysis} disabled={loading || news.trim().length < 10}>
            {loading ? <Loader2 className="spin" size={18} /> : <Play size={18} />}
            {loading ? "分析中" : "开始分析"}
          </button>

          {error && (
            <div className="error-box">
              <CircleAlert size={17} />
              <span>{error}</span>
            </div>
          )}
        </aside>

        <section className="result-panel">
          {!report ? (
            <EmptyState />
          ) : (
            <>
              <header className="report-header">
                <div>
                  <span className="eyebrow">事件研判</span>
                  <h2>{report.event.title}</h2>
                  <p>{report.event.summary}</p>
                </div>
                <button className="ghost-button" type="button" onClick={downloadJson}>
                  <ArrowDownToLine size={17} />
                  JSON
                </button>
              </header>

              <div className="meta-strip">
                <Pill label={report.providerLabel} />
                <Pill label={report.model} />
                <Pill label={report.mode === "deep" ? "多 Agent" : "标准"} />
                {report.demoMode && <Pill label="演示模式" tone="amber" />}
                <Pill label={`置信度 ${report.event.confidence}%`} tone="green" />
              </div>

              <section className="section-block screenshot-industries">
                <div className="section-title">
                  <Building2 size={18} />
                  <h3>产业影响</h3>
                </div>
                <div className="industry-grid">
                  {report.industries.map((item) => (
                    <IndustryCard key={item.industry} item={item} />
                  ))}
                </div>
              </section>

              <section className="section-block screenshot-equities">
                <div className="section-title">
                  <BarChart3 size={18} />
                  <h3>股票映射</h3>
                  <div className="tab-switch">
                    <button className={equityTab === "ashare" ? "active" : ""} onClick={() => setEquityTab("ashare")}>
                      A股
                    </button>
                    <button className={equityTab === "us" ? "active" : ""} onClick={() => setEquityTab("us")}>
                      美股
                    </button>
                  </div>
                </div>
                <div className="equity-list">
                  {selectedEquities.map((item) => (
                    <EquityRow key={item.ticker} item={item} />
                  ))}
                </div>
              </section>

              <section className="section-block screenshot-scenarios">
                <div className="section-title">
                  <TrendingUp size={18} />
                  <h3>情景推演</h3>
                </div>
                <div className="scenario-grid">
                  {report.scenarios.map((item) => (
                    <div className="scenario-card" key={item.name}>
                      <strong>{item.name}</strong>
                      <span>{item.probability}%</span>
                      <p>{item.description}</p>
                      <em>{item.marketTone}</em>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bottom-grid">
                <div className="section-block">
                  <div className="section-title">
                    <ShieldCheck size={18} />
                    <h3>观察指标</h3>
                  </div>
                  <ul>{report.monitors.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div className="section-block">
                  <div className="section-title">
                    <CircleAlert size={18} />
                    <h3>风险提示</h3>
                  </div>
                  <ul>{report.risks.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </section>

              <footer className="conclusion">{report.conclusion}</footer>
            </>
          )}
        </section>
      </section>
    </main>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <BrainCircuit size={44} />
      <h2>输入新闻，生成产业与市场情绪推演</h2>
      <p>默认可在无 API Key 的演示模式下运行。接入 Kimi 或 GPT 后，可输出结构化 JSON 研究结果。</p>
      <div className="empty-metrics">
        <span>产业链</span>
        <span>A股映射</span>
        <span>美股映射</span>
        <span>情景概率</span>
      </div>
    </div>
  );
}

function IndustryCard({ item }: { item: IndustryImpact }) {
  return (
    <article className="industry-card">
      <div>
        <strong>{item.industry}</strong>
        <DirectionBadge direction={item.direction} />
      </div>
      <div className="meter">
        <span style={{ width: `${item.intensity}%` }} />
      </div>
      <p>{item.logic}</p>
    </article>
  );
}

function EquityRow({ item }: { item: EquityMapping }) {
  return (
    <article className="equity-row">
      <div className="ticker">
        <strong>{item.ticker}</strong>
        <span>{item.name}</span>
      </div>
      <DirectionBadge direction={item.direction} />
      <p>{item.reason}</p>
      <small>{item.watch}</small>
    </article>
  );
}

function DirectionBadge({ direction }: { direction: ImpactDirection }) {
  const label = { positive: "利好", negative: "利空", mixed: "分化", neutral: "中性" }[direction];
  return <span className={`badge ${direction}`}>{label}</span>;
}

function Pill({ label, tone = "blue" }: { label: string; tone?: "blue" | "amber" | "green" }) {
  return <span className={`pill ${tone}`}>{label}</span>;
}

function normalizeApiKey(value?: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed || trimmed.includes("*")) return undefined;
  return trimmed.match(/sk-[A-Za-z0-9_-]{20,}/)?.[0];
}
