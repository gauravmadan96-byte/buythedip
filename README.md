# Buy The Dip: Stock Analysis & Stock Market Education

A fast, SEO-first website that offers **free fundamental and technical stock analysis** for NSE, BSE and US stocks, **downloadable PDF research reports** (captured as leads in Google Sheets), **stock market learning guides**, and **offline class enquiries** with WhatsApp integration.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS. Everything, including market data, analysis, lead capture and PDF generation, runs inside the Next.js app, so it deploys to **Vercel's free tier with no separate backend**.

---

## Features

| Area | What it does |
| --- | --- |
| **Fundamental analysis** (`/fundamental-analysis/<company-ticker>`) | Live search → company overview, price & market cap, revenue/profit growth (YoY + 3-yr CAGR), EPS, P/E, P/B, ROE, ROCE, debt-to-equity, dividend yield, margins, cash flow, financial health, **score out of 100**, strengths and risks. Every metric is explained in plain language. |
| **PDF research report** | "Download Complete Research Report" → lead form (name, mobile, email, interest) → lead saved to Google Sheets → signed 24-hour download link → 4-page PDF with 5-year financials, score breakdown, technical snapshot and glossary. |
| **Technical analysis** (`/technical-analysis/<company-ticker>`) | TradingView Lightweight Charts candlesticks with volume, daily/weekly/monthly timeframes, SMA 20/50/200, EMA 20, Bollinger Bands, RSI (14), MACD, support & resistance, trend detection, signals and a plain-English summary. |
| **Learn** (`/learn`) | 7 written guides targeting beginner search queries (P/E, RSI, MACD, support & resistance, candlesticks…) with links into the tools. |
| **Offline classes** | Curriculum, highlights, classroom benefits, enquiry form and WhatsApp CTA. Course details are editable placeholders, never invented. |
| **Leads** | One API for report, enquiry and contact forms: validation, honeypot + time-trap spam protection, rate limiting, duplicate-submit protection, UTM capture, formula-injection-safe Sheets writes. |
| **WhatsApp** | Floating widget on every page with page-specific pre-filled messages. |
| **SEO** | SSR/static HTML, unique titles/descriptions, canonicals, Open Graph & Twitter cards, JSON-LD (Organization, WebSite, WebPage, BreadcrumbList, Article, Course), sitemap index + child sitemaps, robots.txt, breadcrumbs, 404 handling, 308 redirects, `noindex` for thin/incomplete pages. |
| **Analytics** | Google Tag Manager with dataLayer events: `stock_search`, `pdf_download_click`, `lead_form_submit`, `whatsapp_click`, `offline_enquiry`. Search Console and Bing verification via env vars. |

## Positioning

**Invest safely. Understand what you own.** The site explains companies in plain language and never gives tips, buy/sell calls or price targets. It's aimed at first-time investors, including the many people who have opened a demat account but never invested, and at Tier 2/3 cities, with Hindi pages.

- `/start-here` (and `/hi/start-here`): a step-by-step roadmap with an interactive "before your first stock" checklist.
- Hindi guides at `/hi/learn/*` (stock market basics, fundamental analysis, risk management), with hreflang links. Add more in `lib/content/guides-hi.ts`.
- The ticker tape shows indices only, not individual stocks.
- **Ask about this stock** (on every fundamental report): preset questions are answered from the report's data. Requests for advice, targets or predictions are always declined (`lib/assistant/intents.ts`, unit-tested). Free-text questions use Claude only if `ANTHROPIC_API_KEY` is set, with a system prompt that forbids recommendations.

> SEBI's rules on educators using recent market data (30-day lag, effective 1 July 2026) may apply to this business. Get a compliance opinion before launch.

## Design & experience

- **Live hero:** a year of real Nifty 50 closes draws itself on load, with the year's biggest dip and the recovery since marked on the chart. It's pure SVG and CSS, so it adds no JavaScript.
- **Live ticker tape** of indices and popular stocks (refreshes every 2 minutes, pauses on hover).
- **⌘K / Ctrl+K search** from anywhere: stocks, pages and guides, fully keyboard-driven.
- **Smooth scrolling** (Lenis), short page transitions, a sticky section menu on reports, an animated score gauge and a reading-progress bar on guides.
- **Type:** Bricolage Grotesque for headlines, Geist for text and numbers, both self-hosted with next/font.
- **Accessibility:** every animation turns off for visitors who prefer reduced motion; visible keyboard focus; semantic headings and landmarks.

## Quick start

```bash
npm install
cp .env.local.example .env.local   # optional: the site runs without any keys
npm run dev                        # http://localhost:3000
```

Requires **Node.js 22+**.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm test` | Unit tests (Vitest) for indicators, scoring and slugs |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run check` | All of the above checks |

## Deploying (free, no hosting panel needed)

1. Push this repo to GitHub (see below).
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo. Framework is auto-detected.
3. Add environment variables (Project → Settings → Environment Variables). Minimum:
   - `NEXT_PUBLIC_SITE_URL`: your real domain, e.g. `https://www.buythedip.in`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`: e.g. `919876543210`
   - `REPORT_TOKEN_SECRET`: a long random string
4. Deploy, then add your domain under **Settings → Domains** (HTTPS is automatic).
5. Submit `https://yourdomain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

### Push to GitHub

Create an **empty** repository on github.com (no README), then in this folder:

```bash
git remote add origin https://github.com/<your-username>/buythedip.git
git branch -M main
git push -u origin main
```

GitHub Actions (`.github/workflows/ci.yml`) runs typecheck, lint, tests and build on every push.

## Google Sheets lead capture

1. Create a Google Sheet with a tab named **Leads** and this header row (A1:M1):
   `Lead ID | Submission Date | Name | Mobile | Email | Stock Searched | Lead Source | Interest | Downloaded Report | UTM Source | UTM Campaign | Lead Status | Message`
2. In [Google Cloud Console](https://console.cloud.google.com): create a project → enable **Google Sheets API** → **IAM & Admin → Service Accounts** → create one → **Keys → Add key → JSON**.
3. Share the sheet with the service account's `client_email` as **Editor**.
4. Set `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` (keep the `\n`s, in quotes) and `LEADS_SHEET_ID`.

Until Sheets is configured, forms still work and each lead is written to the server logs (Vercel → Logs), so nothing is lost while testing.

## Market data

The default provider is **Yahoo Finance** via [`yahoo-finance2`](https://github.com/gadicc/yahoo-finance2). It needs no API key and covers NSE (`.NS`), BSE (`.BO`) and US exchanges. Responses are cached (quotes and charts for 15 minutes, financials for 1 hour) to stay fast and avoid rate limits.

> ⚠️ Yahoo's data is unofficial and its terms are aimed at personal use. Before a commercial launch, add a licensed provider (e.g. Financial Modeling Prep, Twelve Data, or an NSE data vendor): implement the `MarketDataProvider` interface in `lib/market/`, register it in `lib/market/index.ts`, and set `MARKET_DATA_PROVIDER`. No page or analysis code needs to change.

If the provider is unreachable, pages show a "data temporarily unavailable" state. **Prices and signals are never estimated or invented.**

## Editing content

| What | Where |
| --- | --- |
| Brand name, contact details, nav, WhatsApp messages | `lib/site.ts` |
| Page titles & meta descriptions, indexability | `lib/content/pages.ts` |
| Popular / indexed stocks (sitemap) | `lib/content/stocks.ts` |
| Learning guides | `lib/content/guides.ts` (+ `learn.ts` for titles) |
| Offline course details (fee, duration, location, instructors) | `lib/content/offline.ts` |
| Privacy policy, terms, disclaimer | `lib/content/legal.ts` (have them reviewed by a lawyer) |
| Illustrations | `public/images/` (regenerate with `python3 scripts/generate-illustrations.py`) |
| Colours & fonts | `tailwind.config.js`, `app/layout.tsx` |

## How the analysis works

- **Fundamental score** (`lib/analysis/fundamental.ts`): 8 components × 12.5 points across Growth, Profitability, Financial health and Valuation. Thresholds are published on every PDF. Components without data are excluded and the score is scaled; with less than 75% of components available, no score is shown. Debt ratios and ROCE are skipped for banks and financial companies.
- **Technical analysis** (`lib/analysis/technical.ts`): standard formulas (Wilder RSI, EMA-based MACD, 20/2 Bollinger Bands). Support/resistance comes from clustered swing highs/lows within ~1 ATR. Trend comes from price vs SMA 50/200 and the SMA 50 slope.
- Both are pure, unit-tested functions.

## Project structure

```
app/
  page.tsx                          Homepage
  fundamental-analysis/[slug]/      Stock fundamental report (ISR, 1 h)
  technical-analysis/[slug]/        Stock chart + indicators (ISR, 15 min)
  learn/[slug]/                     Guides (static)
  offline-stock-market-classes/     Course page + enquiry form
  contact/  privacy-policy/  terms/  disclaimer/
  api/search      GET  stock search
  api/chart/[symbol]  GET  candles + indicators (timeframes)
  api/leads       POST lead capture → Google Sheets
  api/report/[symbol] GET  signed PDF download
  sitemap.xml  sitemap-*.xml  robots.ts  opengraph-image.tsx
components/        UI, stock widgets, lead forms, chart
lib/
  market/          Provider interface, Yahoo provider, caching, slugs
  analysis/        Fundamental & technical engines, glossary
  leads/           Validation, Google Sheets, signed tokens
  report/pdf.ts    PDF generation (pdf-lib)
  content/         Editable site content
tests/             Vitest unit tests
```

## Before going live: checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `REPORT_TOKEN_SECRET`
- [ ] Configure Google Sheets and submit a test lead
- [ ] Fill in `lib/site.ts` contact details and `lib/content/offline.ts` course details
- [ ] Replace `public/logo.svg` and consider real classroom photos
- [ ] Review the legal pages with a professional
- [ ] Decide on a licensed market data provider for commercial use
- [ ] Add `NEXT_PUBLIC_GTM_ID` and set up GA4 + event triggers in GTM
- [ ] Verify the domain in Google Search Console and Bing Webmaster Tools; submit the sitemap

## Disclaimer

This software provides educational analysis only and is not investment advice.
