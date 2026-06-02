"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { useStockQuotes } from "@/hooks/useStockQuotes";
import { portfolioValue, totalEquity } from "@/lib/portfolio";
import { getSettings } from "@/lib/storage";
import { motion } from "framer-motion";
import { Bot, PiggyBank, Target, TrendingUp, Wallet } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Overview() {
  const { user } = useAuth();
  const [showOnboard, setShowOnboard] = useState(false);

  // Personal greeting based on time of day
  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  })();

  // Onboarding: show once per user
  useEffect(() => {
    if (!user) return;
    try {
      const key = `onboard_shown_${user.id}`;
      const shown = localStorage.getItem(key);
      if (!shown) setShowOnboard(true);
    } catch {}
  }, [user]);

  const closeOnboard = () => {
    if (!user) return setShowOnboard(false);
    try {
      localStorage.setItem(`onboard_shown_${user.id}`, "1");
    } catch {}
    setShowOnboard(false);
  };
  const settings = getSettings();
  const symbols = user
    ? [...new Set([...user.portfolio.map((h) => h.symbol), ...user.watchlist.slice(0, 5)])]
    : [];
  const { quotes, loading } = useStockQuotes(symbols);

  if (!user) return null;

  const pv = portfolioValue(user, quotes);
  const equity = totalEquity(user, quotes);
  const start = 100_000;
  const totalReturn = ((equity - start) / start) * 100;

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-medium text-llm-blue">{greeting}, {user.username}!</p>
        <h1 className="font-display text-3xl font-bold text-llm-ink">
          Welcome back, {user.username}!
        </h1>
        <p className="mt-1 text-slate-600">
          Market:{" "}
          <span
            className={
              settings.marketOpen ? "text-emerald-600" : "text-amber-600"
            }
          >
            {settings.marketOpen ? "Open" : "Closed (demo)"}
          </span>
        </p>
      </div>

      {showOnboard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeOnboard} />
          <div className="relative w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="font-display text-2xl font-bold text-llm-ink">Welcome to LLM</h2>
            <p className="mt-2 text-slate-600">A quick tour to get you started.</p>
            <ol className="mt-4 space-y-3 list-decimal pl-5 text-sm text-slate-700">
              <li>
                <strong>Dashboard overview</strong>: View equity, cash, goals, and quick actions.
              </li>
              <li>
                <strong>Paper Trading</strong>: Practice buying and selling with virtual cash.
              </li>
              <li>
                <strong>AI Money Manager</strong>: Chat with our advisor — remember to add your API key in Settings for live responses.
              </li>
              <li>
                <strong>Student Academy</strong>: Bite-sized courses and lessons to learn finance.
              </li>
              <li>
                <strong>Settings & Subscription</strong>: Manage premium codes and AI provider settings.
              </li>
            </ol>
            <div className="mt-6 flex justify-end">
              <button
                onClick={closeOnboard}
                className="rounded-xl bg-llm-blue px-4 py-2 font-semibold text-white hover:bg-blue-600"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Equity",
            value: loading ? "…" : `$${equity.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
            icon: Wallet,
          },
          {
            label: "Cash",
            value: `$${user.cash.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
            icon: PiggyBank,
          },
          {
            label: "Portfolio Value",
            value: loading ? "…" : `$${pv.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
            icon: TrendingUp,
          },
          {
            label: "Total Return",
            value: loading ? "…" : `${totalReturn >= 0 ? "+" : ""}${totalReturn.toFixed(2)}%`,
            icon: Target,
          },
        ].map((card) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-llm-blue-pale bg-white p-5 shadow-sm"
          >
            <card.icon className="mb-2 h-5 w-5 text-llm-blue" />
            <p className="text-xs text-slate-500">{card.label}</p>
            <p className="font-display text-xl font-bold text-llm-ink">
              {card.value}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
          <h2 className="font-display font-semibold text-llm-ink">Budget Overview</h2>
          <div className="mt-4 space-y-3">
            {user.budgets.map((b) => {
              const pct = Math.min(100, (b.spent / b.limit) * 100);
              return (
                <div key={b.name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{b.name}</span>
                    <span className="text-slate-500">
                      ${b.spent} / ${b.limit}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-llm-surface">
                    <div
                      className={`h-full rounded-full ${pct > 90 ? "bg-amber-500" : "bg-llm-blue"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-llm-blue-pale bg-gradient-to-br from-llm-blue-pale to-white p-6">
          <div className="mb-4 flex items-center gap-2">
            <Bot className="h-5 w-5 text-llm-blue" />
            <h2 className="font-display font-semibold">Quick Actions</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/dashboard/trade"
              className="rounded-xl bg-llm-blue px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-600"
            >
              Paper Trade
            </Link>
            <Link
              href="/dashboard/advisor"
              className="rounded-xl border border-llm-blue bg-white px-4 py-3 text-center text-sm font-semibold text-llm-blue hover:bg-llm-blue-pale"
            >
              AI Advisor
            </Link>
            <Link
              href="/dashboard/academy"
              className="rounded-xl border border-llm-blue-pale bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-llm-surface"
            >
              Academy
            </Link>
            <Link
              href="/dashboard/settings"
              className="rounded-xl border border-llm-blue-pale bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-llm-surface"
            >
              Premium / Settings
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
        <h2 className="font-display font-semibold">Financial Goals</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {user.goals.map((g) => (
            <div key={g.id} className="rounded-xl bg-llm-surface p-4">
              <p className="font-medium">{g.name}</p>
              <p className="text-sm text-slate-600">
                ${g.current.toLocaleString()} / ${g.target.toLocaleString()}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-llm-blue"
                  style={{
                    width: `${Math.min(100, (g.current / g.target) * 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
