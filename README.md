
# BH Quant System — Full (Live Data, Vercel-ready)

**What you get**
- Next.js 14 App Router frontend (Power‑BI style)
- Live price polling every ~1–2s (Polygon)
- Options chain + greeks (Tradier) via serverless route
- Fundamentals & earnings (FMP), Macro (FRED), News (NewsAPI)
- No API keys exposed to the browser — all go through `/app/api/*` routes

## Quick Deploy (Vercel)
1) Create a **new GitHub repo**, upload this folder (or drag-and-drop on GitHub).
2) In **Vercel → New Project → Import** your repo.
3) In **Settings → Environment Variables**, add:
```
POLYGON_API_KEY=...
TRADIER_ACCESS_TOKEN=...
TRADIER_BASE=https://api.tradier.com
FMP_API_KEY=...
FRED_API_KEY=...
NEWSAPI_KEY=...
```
4) Click **Deploy**.

> You do **not** need to code anything. Just paste keys and deploy.

## Local dev (optional)
- Node 18+
- `npm install`
- `npm run dev`

## API routes
- `/api/price?ticker=TSLA` → last, prevClose, changePct (Polygon)
- `/api/history?ticker=TSLA&years=5` → daily OHLCV (Polygon)
- `/api/options/chain?ticker=TSLA` → nearest expiry chain + greeks (Tradier)
- `/api/fundamentals?ticker=TSLA` → earnings calendar + surprises (FMP)
- `/api/macro` → FEDFUNDS & CPI latest (FRED)
- `/api/news?ticker=TSLA` → 20 recent headlines (NewsAPI)

## Notes
- Live streaming uses **safe polling** (1–2s). SSE/WebSockets can be added later.
- If Tradier returns empty, check your **access token** and whether it’s **paper vs live**.
- This is a foundation: model logic (probabilities, backtests) can be layered on top.
