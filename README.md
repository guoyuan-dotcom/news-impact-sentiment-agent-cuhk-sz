# News Impact Sentiment Agent CUHK SZ

A structured research workspace for converting breaking news into industry-chain analysis, market sentiment inference, and A-share / US-equity impact mapping.

![Workspace](docs/screenshots/01-workspace.png)

## Overview

News Impact Sentiment Agent CUHK SZ is designed for event-driven market research. It takes unstructured news as input and produces a structured assessment covering the event narrative, affected industries, equity mappings, scenario probabilities, monitoring indicators, and risk factors.

The application supports Kimi / Moonshot and OpenAI-compatible chat completion APIs, with a built-in demo mode for interface review and presentation.

## Screenshots

![Report Overview](docs/screenshots/02-report-overview.png)

| A-share Mapping | US Equity Mapping |
|---|---|
| ![A-share Mapping](docs/screenshots/03-equity-mapping.png) | ![US Equity Mapping](docs/screenshots/05-us-mapping.png) |

![Scenario Analysis](docs/screenshots/04-scenarios.png)

## Core Capabilities

- Event summary and market-tone classification
- Industry-chain impact scoring
- A-share and US-equity mapping
- Bull / base / bear scenario analysis
- Monitoring indicators for follow-up research
- Structured JSON export for downstream workflows
- Standard and deep analysis modes

## Model Providers

| Provider | Default Model | Base URL |
|---|---|---|
| Kimi / Moonshot | `kimi-k2.7-code` | `https://api.moonshot.cn/v1` |
| OpenAI-compatible | `gpt-5.5` | `https://api.openai.com/v1` |

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

Open:

```text
http://127.0.0.1:5197
```

Production:

```bash
npm run build
npm run start
```

## Configuration

Runtime configuration is provided through environment variables:

| Variable | Purpose |
|---|---|
| `PORT` | Express server port |
| `MOONSHOT_API_KEY` | Moonshot provider credential |
| `MOONSHOT_MODEL` | Moonshot model name |
| `MOONSHOT_BASE_URL` | Moonshot-compatible API base URL |
| `OPENAI_API_KEY` | OpenAI-compatible provider credential |
| `OPENAI_MODEL` | OpenAI-compatible model name |
| `OPENAI_BASE_URL` | OpenAI-compatible API base URL |

The included `.env.example` provides a clean configuration template.

## API

```http
POST /api/analyze
Content-Type: application/json
```

```json
{
  "news": "新闻正文、公告、政策摘要或研报摘录",
  "provider": "kimi",
  "model": "kimi-k2.7-code",
  "baseUrl": "https://api.moonshot.cn/v1",
  "mode": "fast"
}
```

Supported modes:

```text
fast
deep
```

## Tech Stack

- React
- TypeScript
- Vite
- Express
- OpenAI-compatible Chat Completions API

## Research Note

This project is a research-assistance interface for structuring market reasoning. Outputs should be treated as analytical drafts and reviewed against primary sources, market data, liquidity, valuation, and risk constraints before use.
