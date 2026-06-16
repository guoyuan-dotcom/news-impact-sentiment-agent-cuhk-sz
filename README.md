# News Impact Sentiment Agent CUHK SZ

AI-powered workspace for turning breaking news into structured industry-chain, market-sentiment, A-share and US-equity impact analysis.

![Workspace](docs/screenshots/01-workspace.png)

## Preview

![Report Overview](docs/screenshots/02-report-overview.png)

| A-share Mapping | US Equity Mapping |
|---|---|
| ![A-share Mapping](docs/screenshots/03-equity-mapping.png) | ![US Equity Mapping](docs/screenshots/05-us-mapping.png) |

![Scenario Analysis](docs/screenshots/04-scenarios.png)

## Features

- Paste any news, policy note, announcement, or research excerpt.
- Analyze industry-chain impact, market tone, A-share mapping and US-equity mapping.
- Supports Kimi / Moonshot and OpenAI-compatible Chat Completions APIs.
- Defaults to Kimi model `kimi-k2.7-code` and base URL `https://api.moonshot.cn/v1`.
- Works in demo mode when no API key is configured.
- Keeps API keys out of source control: use `.env` or paste a key for one request only.
- Exports structured JSON for downstream research workflows.

## Quick Start

Requirements:

```text
Node.js >= 20
npm >= 10
```

Install:

```bash
npm install
cp .env.example .env
```

Development:

```bash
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

Default production URL:

```text
http://127.0.0.1:8787
```

## Environment

`.env.example` contains empty placeholders only:

```env
PORT=8787
NODE_ENV=development

OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.5
OPENAI_BASE_URL=https://api.openai.com/v1

MOONSHOT_API_KEY=
MOONSHOT_MODEL=kimi-k2.7-code
MOONSHOT_BASE_URL=https://api.moonshot.cn/v1
```

If server-side keys are empty, the UI can pass a key for the current request. If both are empty, the app returns a demo report.

## API

```http
POST /api/analyze
Content-Type: application/json
```

```json
{
  "news": "新闻正文",
  "provider": "kimi",
  "apiKey": "optional per-request key",
  "model": "kimi-k2.7-code",
  "baseUrl": "https://api.moonshot.cn/v1",
  "mode": "fast"
}
```

`provider`:

```text
kimi
openai
```

`mode`:

```text
fast
deep
```

## GitHub Release

```bash
git init
git add .
git commit -m "Initial release"
git branch -M main
git remote add origin git@github.com:<your-name>/news-impact-sentiment-agent-cuhk-sz.git
git push -u origin main
```

Recommended release check:

```bash
npm ci
npm run build
```

## Deployment

The app is a React + Express single-service project.

- `npm run build` creates `dist/`.
- `npm run start` serves `/api/analyze` and the built frontend.
- Deploy to any Node.js 20 host such as Render, Railway, Fly.io, a VPS, or Docker.

Docker:

```bash
docker build -t news-impact-sentiment-agent-cuhk-sz .
docker run --rm -p 8787:8787 --env-file .env news-impact-sentiment-agent-cuhk-sz
```

## Security

- Do not commit real API keys.
- `.env` and `.env.*` are ignored.
- `.env.example` contains empty placeholders only.
- The browser input key is used for a single request and is not written to files.
- For public deployment, prefer server-side environment variables.

## Disclaimer

This project is for research assistance only. It does not provide investment advice. Model output can be wrong, incomplete, or stale. Verify facts, liquidity, valuation, position sizing and risk independently before making decisions.
