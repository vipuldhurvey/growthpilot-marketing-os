# GrowthPilot — Lead & Campaign Command Center

A real-world problem-solving project for small businesses, freelancers and agencies:
ad money gets spent across Google Ads, Meta Ads, social media and email, but nobody
knows which channel actually produced a lead. GrowthPilot plans the campaign,
forecasts cost-per-lead and ROAS, generates ad/social/email creative, captures
consent-first leads in a CRM pipeline, and audits websites — in one modern dashboard.

**Live demo:** deployed on Vercel (link in the repo description / portfolio)
**Author:** Bipul Kumar — [github.com/vipuldhurvey](https://github.com/vipuldhurvey)

## Features
- **Ads planner (Google + Meta):** budget, CPC, conversion rate → clicks, leads, CPL, customers, revenue, ROAS + 3 ad-copy variants
- **Lead CRM:** add leads with consent, pipeline stages (New → Won), filters, CSV export, localStorage persistence
- **Social calendar generator:** 7-day content plan for Instagram / LinkedIn / Facebook / YouTube Shorts
- **Email campaign builder:** subject lines, preview, spam-trigger checker, opt-in guidance
- **Website audit & data extractor:** paste HTML you own/may analyse → SEO score, title/meta/headings/links/contact extraction (ethical web-scraping skills, no harvesting of personal data)
- **Modern responsive UI:** dark theme, no framework, fast static deployment

## Tech stack
HTML5 · CSS3 (grid, custom properties, responsive) · Vanilla JavaScript (DOM, localStorage, CSV export, regex parsing) · GitHub · Vercel

## Run locally
```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy on Vercel
1. Push this repo to GitHub.
2. In Vercel: **Add New → Project → Import** this repository.
3. Framework preset: **Other**. No build command, output directory: root.
4. Deploy — every push to `main` auto-deploys.

## Roadmap
- [ ] Meta Marketing API + Google Ads API integrations
- [ ] GA4 / Search Console dashboards
- [ ] Supabase auth + Postgres database, multi-client agency view
- [ ] WhatsApp & email follow-up automation, lead scoring
- [ ] AI ad-copy A/B testing and scheduled client reports

## Skills this project demonstrates
Frontend development · digital marketing (Google/Meta ads, social, email) ·
funnel & ROAS maths · SEO fundamentals · data handling · ethical lead generation ·
product thinking · Git/GitHub workflow · cloud deployment (Vercel)

## Phase 2 — Real APIs & database ✅
Serverless API routes (Vercel Functions, Node.js):
- `GET /api/health` — service + storage status
- `GET|POST|PATCH /api/leads` — lead CRM API with consent validation
- `GET /api/audit?url=https://example.com` — live server-side website audit (SSRF-safe, timeout + size caps)
- `POST /api/forecast` — campaign forecast maths as an API
- `GET /api/integrations` — Meta / Google Ads / Supabase configuration status (no secrets exposed)

Database: **Supabase (Postgres)**. Run `supabase/schema.sql` in the Supabase SQL editor,
then add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel → Settings →
Environment Variables (see `.env.example`). Until then the leads API runs in a
clearly-labelled demo-memory mode. Meta Marketing API and Google Ads API connect
the same way once you have developer access + tokens; secrets stay server-side.
