# LLM — Large Language Money

Full-stack demo fintech app: AI money management, live paper trading, student academy, admin panel, and premium activation codes.

## Features

- **Marketing landing** (`/`) — white + light blue design, all original sections
- **Auth** — signup/login/logout via localStorage (demo)
- **Dashboard** (`/dashboard/*`) — protected sidebar app
- **Paper trading** — live Yahoo Finance prices, buy/sell, portfolio, watchlist, order history
- **AI Advisor** — Groq / OpenRouter / smart mock fallback
- **Student Academy** — age-tier courses with progress tracking
- **Premium** — Buy-a-coffee activation codes + redeem
- **Admin** (`/admin`) — `admin` / `1234` — manage users, codes, system settings
- **Docs** (`/docs`) — beginner guides + advanced developer docs

## Quick Start

```bash
npm install
cp .env.example .env.local   # optional: add GROQ_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo accounts

| Username | Password | Access |
|----------|----------|--------|
| `admin` | `1234` | Admin + full product |
| (sign up) | your choice | New user with $100k virtual cash |

### Demo premium code

`LLM-DEMO-PREMIUM` — redeem in Dashboard → Settings

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/docs` | Documentation |
| `/login`, `/signup` | Authentication |
| `/dashboard` | Overview |
| `/dashboard/trade` | Paper trading |
| `/dashboard/advisor` | AI chat |
| `/dashboard/academy` | Courses |
| `/dashboard/profile` | Profile |
| `/dashboard/settings` | Premium redeem |
| `/admin` | Admin panel |

## Stack

Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · Lucide React

## Production

```bash
npm run build
npm start
```

Deploy to Vercel with `GROQ_API_KEY` and/or `OPENROUTER_API_KEY` for live AI.
