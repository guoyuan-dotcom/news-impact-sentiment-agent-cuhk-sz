export type ProviderId = "kimi" | "openai";
export type AnalysisMode = "fast" | "deep";
export type ImpactDirection = "positive" | "negative" | "mixed" | "neutral";

export interface AnalysisRequest {
  news: string;
  provider: ProviderId;
  apiKey?: string;
  model?: string;
  baseUrl?: string;
  mode: AnalysisMode;
}

export interface IndustryImpact {
  industry: string;
  direction: ImpactDirection;
  intensity: number;
  logic: string;
}

export interface EquityMapping {
  ticker: string;
  name: string;
  market: "A股" | "美股";
  direction: ImpactDirection;
  reason: string;
  watch: string;
}

export interface ImpactReport {
  providerLabel: string;
  model: string;
  mode: AnalysisMode;
  demoMode: boolean;
  event: {
    title: string;
    summary: string;
    sentiment: ImpactDirection;
    confidence: number;
  };
  industries: IndustryImpact[];
  ashare: EquityMapping[];
  us: EquityMapping[];
  scenarios: Array<{
    name: string;
    probability: number;
    description: string;
    marketTone: string;
  }>;
  monitors: string[];
  risks: string[];
  conclusion: string;
}

export interface AnalyzeResponse {
  report: ImpactReport;
}
