"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  ChevronRight,
  Code2,
  Coffee,
  GraduationCap,
  LineChart,
  Rocket,
  Settings,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const beginnerSections = [
  {
    id: "api-key",
    title: "Beginners Guide: How to Add Your API Key",
    icon: Settings,
    content: [
      {
        heading: "How to Add Your API Key",
        body:
          "1. Log into your account.\n2. Click your profile icon → Settings.\n3. Go to \"AI Provider Settings\".\n4. Choose Groq or OpenRouter.\n5. Get your key from:\n   - Groq: https://console.groq.com/keys\n   - OpenRouter: https://openrouter.ai/keys\n6. Paste the key and click Save.\n7. Go to AI Advisor to start using it.",
      },
    ],
  },
  {
    id: "getting-started",
    title: "Getting Started",
    icon: Rocket,
    content: [
      {
        heading: "Create your free account",
        body: "Visit the Sign Up page and choose a username, email, and password. You'll instantly receive $100,000 in virtual cash for paper trading — no credit card required.",
      },
      {
        heading: "Sign in",
        body: "Use your credentials on the Login page. After signing in, you'll land on your personal Dashboard with portfolio summary, budgets, and goals.",
      },
      {
        heading: "Take a quick tour",
        body: "Use the sidebar to explore: Dashboard (overview), Trade (buy/sell stocks), AI Advisor (chat), Academy (courses), Profile, and Settings (premium codes).",
      },
    ],
  },
  {
    id: "paper-trading",
    title: "Paper Trading Basics",
    icon: LineChart,
    content: [
      {
        heading: "How prices work",
        body: "LLM fetches live stock prices from Yahoo Finance. Prices refresh automatically every 15 seconds while you're on the Trade page.",
      },
      {
        heading: "Placing your first trade",
        body: 'Go to Dashboard → Trade. Enter a symbol (e.g. AAPL), choose Buy or Sell, enter shares, and click Confirm. You need enough cash to buy or enough shares to sell.',
      },
      {
        heading: "Watchlist",
        body: "Search for stocks using the search box, click a result to add it to your watchlist, and click any watchlist item to set it as your active symbol.",
      },
      {
        heading: "Leaderboards",
        body: "Your portfolio return is tracked from your starting $100,000. Compete by growing total equity (cash + holdings value).",
      },
    ],
  },
  {
    id: "ai-advisor",
    title: "Using the AI Advisor",
    icon: BookOpen,
    content: [
      {
        heading: "What to ask",
        body: "Ask about budgeting, saving, investing basics, diversification, or how to use LLM features. The AI gives educational guidance — not personalized financial advice.",
      },
      {
        heading: "Free vs Premium",
        body: "Free accounts get 5 AI messages. Premium unlocks unlimited chats. Upgrade via Buy Us a Coffee on the homepage or in Settings.",
      },
    ],
  },
  {
    id: "academy",
    title: "Student Academy",
    icon: GraduationCap,
    content: [
      {
        heading: "Age tiers",
        body: "Courses are grouped for Ages 8–13 (Money Basics), 14–18 (Investing Fundamentals), and 19+ (Advanced Wealth Building). Click Start Course to progress lesson by lesson.",
      },
      {
        heading: "Certificates",
        body: "Complete all lessons in a course with Premium active to earn a certificate badge on your course card.",
      },
    ],
  },
  {
    id: "premium",
    title: "Premium & Coffee Codes",
    icon: Coffee,
    content: [
      {
        heading: "Buy Us a Coffee",
        body: "On the homepage Premium section, pick $5, $10, or $20. A unique activation code is generated instantly (simulated payment for demo).",
      },
      {
        heading: "Redeem your code",
        body: "Go to Dashboard → Settings, paste your code, and click Redeem. Try the demo code LLM-DEMO-PREMIUM if you haven't purchased yet.",
      },
    ],
  },
  {
    id: "bank-demo",
    title: "Connecting a Bank (Demo)",
    icon: Settings,
    content: [
      {
        heading: "Demo only",
        body: "LLM does not connect to real banks in this demo. Budget categories on your Dashboard use sample data you can extend in a production deployment with Plaid or similar.",
      },
      {
        heading: "Manual budgeting",
        body: "Track spending categories on the Dashboard overview. In a full deployment, transactions would sync automatically from your linked accounts.",
      },
    ],
  },
];

const advancedSections = [
  {
    id: "architecture",
    title: "Architecture Overview",
    content: `LLM is built with **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

\`\`\`
app/
├── page.tsx              # Marketing landing
├── login/ signup/        # Auth pages
├── dashboard/            # Protected product (sidebar layout)
│   ├── trade/            # Paper trading
│   ├── advisor/          # AI chat
│   ├── academy/          # Courses
│   └── settings/         # Premium redeem
├── admin/                # Admin-only panel
├── docs/                 # This documentation
└── api/
    ├── stocks/quote/     # Yahoo Finance proxy
    ├── stocks/search/
    └── ai/chat/          # Groq / OpenRouter / mock
\`\`\`

Client state uses **localStorage** for demo auth and user persistence. Production should replace this with a database + NextAuth or similar.`,
  },
  {
    id: "env",
    title: "Environment Variables",
    content: `Create \`.env.local\` in the project root:

\`\`\`bash
# AI providers (server-side recommended)
GROQ_API_KEY=gsk_your_key_here
OPENROUTER_API_KEY=sk-or-your_key_here

# Optional: override default model
# AI_MODEL=llama-3.3-70b-versatile
\`\`\`

| Variable | Description |
|----------|-------------|
| \`GROQ_API_KEY\` | Groq Cloud API key for fast LLM inference |
| \`OPENROUTER_API_KEY\` | OpenRouter fallback / multi-model routing |

Admin can also set API keys in **Admin → System** (stored in localStorage for demo). Server env vars take precedence when set.`,
  },
  {
    id: "self-host",
    title: "Self-Hosting & Deployment",
    content: `### Local development
\`\`\`bash
npm install
npm run dev
\`\`\`

### Production build
\`\`\`bash
npm run build
npm start
\`\`\`

### Vercel
Import the repository — Next.js is auto-detected. Add environment variables in the Vercel dashboard.

### Docker (example)
\`\`\`dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
\`\`\``,
  },
  {
    id: "api-stocks",
    title: "Stock API Integration",
    content: `Quotes are fetched server-side to avoid CORS:

\`GET /api/stocks/quote?symbols=AAPL,MSFT\`

\`GET /api/stocks/search?q=apple\`

The implementation uses Yahoo Finance public endpoints. For production scale, consider:
- **Polygon.io** (free tier available)
- **Alpha Vantage** (5 calls/min free)
- **Finnhub**

Swap the fetch logic in \`app/api/stocks/quote/route.ts\` while keeping the same response shape.`,
  },
  {
    id: "ai-prompts",
    title: "Modifying AI Prompts",
    content: `The system prompt lives in \`app/api/ai/chat/route.ts\`:

\`\`\`typescript
const SYSTEM_PROMPT = \`You are LLM (Large Language Money)...\`;
\`\`\`

Edit this string to change personality, compliance disclaimers, or feature awareness.

**Fallback behavior:** If no API keys are configured, the route returns contextual mock responses based on keyword matching — useful for offline demos.

**Rate limits:** Free users are limited client-side in \`AdvisorChat.tsx\`. Adjust \`freeLimit\` or gate by \`user.premium\`.`,
  },
  {
    id: "auth-ext",
    title: "Replacing Demo Auth",
    content: `Current auth (\`lib/storage.ts\` + \`AuthProvider\`) stores users in localStorage.

To productionize:
1. Add PostgreSQL / Supabase for users, portfolios, orders
2. Use **NextAuth.js** or **Clerk** for sessions
3. Move trade execution to server actions with validation
4. Hash passwords with bcrypt (never store plaintext)

Default admin seed: username \`admin\`, password \`1234\` — **change or remove in production**.`,
  },
  {
    id: "for-fun",
    title: "For People Who Read Source Code For Fun",
    content: `- API keys are stored in localStorage under llm_api_key and llm_provider.
- Storage logic is in the Settings component (components/dashboard/SettingsPanel.tsx).
- AI calls are made client-side for this version (AdvisorChat passes keys to /api/ai/chat).\n- You can extend /app/api/ai/chat later for a proxy.`,
  },
  {
    id: "admin-api",
    title: "Admin Panel Internals",
    content: `Route: \`/admin\` (protected, admin role only)

Capabilities:
- **Users:** edit cash, premium, status (active/suspended/revoked), delete users, reset portfolio
- **Codes:** view/revoke activation codes
- **System:** market open/close toggle, featured course IDs, API keys (demo storage)

Data persists in localStorage keys:
- \`llm_users\`
- \`llm_activation_codes\`
- \`llm_system_settings\``,
  },
  {
    id: "customize-ui",
    title: "Theming & Branding",
    content: `Colors are defined in \`tailwind.config.ts\` under \`llm.*\`:

\`\`\`typescript
llm: {
  blue: "#3B82F6",
  "blue-light": "#60A5FA",
  "blue-pale": "#E0F2FE",
  ...
}
\`\`\`

Fonts: Inter (body) + Space Grotesk (display) in \`app/layout.tsx\`.`,
  },
];

function MarkdownBlock({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="prose prose-slate max-w-none text-sm leading-relaxed">
      {lines.map((line, i) => {
        if (line.startsWith("```")) return null;
        if (line.startsWith("### "))
          return (
            <h4 key={i} className="mt-4 font-display font-semibold text-llm-ink">
              {line.replace("### ", "")}
            </h4>
          );
        if (line.startsWith("|"))
          return (
            <p key={i} className="font-mono text-xs text-slate-600">
              {line}
            </p>
          );
        if (line.includes("**"))
          return (
            <p key={i} className="my-2 text-slate-700">
              {line.split("**").map((part, j) =>
                j % 2 === 1 ? <strong key={j}>{part}</strong> : part
              )}
            </p>
          );
        if (line.startsWith("`") && line.endsWith("`"))
          return (
            <code key={i} className="my-1 block rounded bg-llm-surface px-2 py-1 font-mono text-xs">
              {line.replace(/`/g, "")}
            </code>
          );
        if (line.trim() === "") return <br key={i} />;
        return (
          <p key={i} className="my-2 text-slate-700">
            {line}
          </p>
        );
      })}
      {text.includes("```") && (
        <pre className="my-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs text-slate-100">
          {text.match(/```[\s\S]*?```/)?.[0]?.replace(/```\w*\n?/g, "").trim()}
        </pre>
      )}
    </div>
  );
}

export function DocsContent() {
  const [tab, setTab] = useState<"beginners" | "advanced">("beginners");
  const [activeSection, setActiveSection] = useState(beginnerSections[0].id);

  const currentBeginner = beginnerSections.find((s) => s.id === activeSection);

  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-10">
        <Link href="/" className="text-sm font-medium text-llm-blue hover:underline">
          ← Back to Home
        </Link>
        <h1 className="mt-4 font-display text-4xl font-bold text-llm-ink">
          LLM Documentation
        </h1>
        <p className="mt-2 text-lg text-slate-600">
          Everything you need to use, build, and extend Large Language Money
        </p>
      </div>

      <div className="mb-8 flex gap-2 rounded-2xl border border-llm-blue-pale bg-white p-1">
        <button
          type="button"
          onClick={() => setTab("beginners")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${
            tab === "beginners" ? "bg-llm-blue text-white" : "text-slate-600"
          }`}
        >
          <UserPlus className="h-4 w-4" />
          Beginners
        </button>
        <button
          type="button"
          onClick={() => setTab("advanced")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${
            tab === "advanced" ? "bg-llm-blue text-white" : "text-slate-600"
          }`}
        >
          <Code2 className="h-4 w-4" />
          I Read Source Code for Fun
        </button>
      </div>

      {tab === "beginners" ? (
        <div className="grid gap-8 lg:grid-cols-4">
          <nav className="space-y-1 lg:col-span-1">
            {beginnerSections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSection(s.id)}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium ${
                  activeSection === s.id
                    ? "bg-llm-blue-pale text-llm-blue"
                    : "text-slate-600 hover:bg-llm-surface"
                }`}
              >
                <s.icon className="h-4 w-4" />
                {s.title}
                <ChevronRight className="ml-auto h-4 w-4 opacity-40" />
              </button>
            ))}
          </nav>
          <motion.article
            key={activeSection}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-2xl border border-llm-blue-pale bg-white p-8 shadow-sm lg:col-span-3"
          >
            {currentBeginner && (
              <>
                <h2 className="font-display text-2xl font-bold text-llm-ink">
                  {currentBeginner.title}
                </h2>
                <div className="mt-6 space-y-8">
                  {currentBeginner.content.map((block) => (
                    <div key={block.heading}>
                      <h3 className="font-display text-lg font-semibold text-llm-ink">
                        {block.heading}
                      </h3>
                      <p className="mt-2 text-slate-600 leading-relaxed">
                        {block.body}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </motion.article>
        </div>
      ) : (
        <div className="space-y-6">
          {advancedSections.map((s, i) => (
            <motion.section
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-llm-blue-pale bg-white p-8 shadow-sm"
            >
              <h2 className="font-display text-xl font-bold text-llm-ink">
                {s.title}
              </h2>
              <MarkdownBlock text={s.content} />
            </motion.section>
          ))}
        </div>
      )}
    </div>
  );
}
