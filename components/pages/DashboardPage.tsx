"use client";

import { motion } from "framer-motion";
import {
  Bot,
  PiggyBank,
  Target,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const goals = [
  { name: "Emergency Fund", target: "$10,000", current: "$6,200", pct: 62 },
  { name: "House Down Payment", target: "$50,000", current: "$12,400", pct: 25 },
  { name: "Retirement", target: "$500,000", current: "$48,000", pct: 10 },
];

const insights = [
  "You spent 12% less on dining this month — great job!",
  "Consider moving $200/mo to your emergency fund to hit your goal 2 months sooner.",
  "Your portfolio is 15% tech-heavy. AI suggests diversifying into bonds.",
];

export function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="text-sm font-medium text-llm-blue">AI Money Manager</p>
        <h1 className="font-display text-3xl font-bold text-llm-ink">
          Good morning, Investor
        </h1>
        <p className="mt-2 text-slate-600">
          Powered by Groq & OpenRouter for instant AI insights
        </p>
      </motion.div>

      <div className="mb-8 grid gap-4 sm:grid-cols-4">
        {[
          { label: "Monthly Budget", value: "$4,200", trend: "on track" },
          { label: "Spent This Month", value: "$2,890", trend: "69%" },
          { label: "Savings Rate", value: "18%", trend: "up" },
          { label: "Net Worth Est.", value: "$86,400", trend: "up" },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-llm-blue-pale bg-white p-5 shadow-sm"
          >
            <p className="text-xs text-slate-500">{card.label}</p>
            <p className="font-display text-xl font-bold text-llm-ink">
              {card.value}
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-emerald-600">
              <TrendingUp className="h-3 w-3" />
              {card.trend}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <PiggyBank className="h-5 w-5 text-llm-blue" />
            <h2 className="font-display font-semibold">Spending Overview</h2>
          </div>
          <div className="space-y-3">
            {[
              { cat: "Housing", amt: "$1,400", pct: 48 },
              { cat: "Food", amt: "$520", pct: 18 },
              { cat: "Transport", amt: "$380", pct: 13 },
              { cat: "Other", amt: "$590", pct: 21 },
            ].map((row) => (
              <div key={row.cat}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{row.cat}</span>
                  <span className="text-slate-600">{row.amt}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-llm-surface">
                  <div
                    className="h-full rounded-full bg-llm-blue"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-llm-blue-pale bg-gradient-to-br from-llm-blue-pale to-white p-6">
          <div className="mb-4 flex items-center gap-2">
            <Bot className="h-5 w-5 text-llm-blue" />
            <h2 className="font-display font-semibold">AI Insights</h2>
          </div>
          <ul className="space-y-3">
            {insights.map((tip) => (
              <li
                key={tip}
                className="rounded-xl bg-white/80 px-4 py-3 text-sm text-slate-700"
              >
                {tip}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-4 w-full rounded-xl bg-llm-blue py-2.5 text-sm font-semibold text-white"
          >
            Chat with AI Advisor
          </button>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-2">
          <Target className="h-5 w-5 text-llm-blue" />
          <h2 className="font-display font-semibold">Financial Goals</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {goals.map((g) => (
            <div key={g.name} className="rounded-xl bg-llm-surface p-4">
              <p className="font-medium text-llm-ink">{g.name}</p>
              <p className="mt-1 text-sm text-slate-600">
                {g.current} / {g.target}
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-llm-blue"
                  style={{ width: `${g.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/simulator"
            className="text-sm font-semibold text-llm-blue hover:underline"
          >
            Open Paper Trading →
          </Link>
          <Link
            href="/academy"
            className="text-sm font-semibold text-llm-blue hover:underline"
          >
            Continue Learning →
          </Link>
        </div>
      </div>
    </div>
  );
}
