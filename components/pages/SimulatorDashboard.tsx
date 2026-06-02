"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  LineChart,
  Medal,
  Search,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Link from "next/link";

const holdings = [
  { sym: "AAPL", shares: 50, value: "$9,420", pnl: "+$340" },
  { sym: "VTI", shares: 120, value: "$31,200", pnl: "+$890" },
  { sym: "NVDA", shares: 25, value: "$22,300", pnl: "+$1,240" },
];

const watchlist = [
  { sym: "SPY", price: "$512.34", chg: "+0.42%" },
  { sym: "MSFT", price: "$428.90", chg: "+0.18%" },
  { sym: "GOOGL", price: "$178.22", chg: "-0.12%" },
  { sym: "BTC", price: "$67,450", chg: "+2.10%" },
];

export function SimulatorDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="text-sm font-medium text-llm-blue">Paper Trading</p>
          <h1 className="font-display text-3xl font-bold text-llm-ink sm:text-4xl">
            Virtual Portfolio
          </h1>
          <p className="mt-2 text-slate-600">
            $100,000 starting balance · Simulated markets · No real money at risk
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            className="rounded-xl bg-llm-blue px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-blue-600"
          >
            Place Order
          </button>
          <Link
            href="/"
            className="rounded-xl border border-llm-blue-pale px-5 py-2.5 text-sm font-semibold text-llm-blue hover:bg-llm-blue-pale"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Portfolio Value", value: "$124,580", icon: Wallet },
          { label: "Today's P&L", value: "+$1,842", icon: TrendingUp },
          { label: "Global Rank", value: "#12", icon: Medal },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm"
          >
            <stat.icon className="mb-2 h-5 w-5 text-llm-blue" />
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="font-display text-2xl font-bold text-llm-ink">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display font-semibold text-llm-ink">
                Performance
              </h2>
              <LineChart className="h-5 w-5 text-llm-blue" />
            </div>
            <div className="h-48">
              <svg viewBox="0 0 600 120" className="h-full w-full">
                <path
                  d="M0 90 L80 75 L160 80 L240 50 L320 55 L400 35 L480 40 L560 25 L600 30"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="2.5"
                />
                <path
                  d="M0 90 L80 75 L160 80 L240 50 L320 55 L400 35 L480 40 L560 25 L600 30 L600 120 L0 120 Z"
                  fill="#60A5FA"
                  opacity="0.15"
                />
              </svg>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-llm-blue-pale bg-white shadow-sm">
            <h2 className="border-b border-llm-blue-pale px-6 py-4 font-display font-semibold text-llm-ink">
              Holdings
            </h2>
            <div className="divide-y divide-slate-100">
              {holdings.map((h) => (
                <div
                  key={h.sym}
                  className="flex items-center justify-between px-6 py-4"
                >
                  <span className="font-semibold">{h.sym}</span>
                  <span className="text-slate-600">{h.shares} shares</span>
                  <span>{h.value}</span>
                  <span className="font-medium text-emerald-600">{h.pnl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="search"
                placeholder="Search symbols..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>
            <h3 className="mb-3 text-sm font-semibold text-slate-500">
              Watchlist
            </h3>
            <ul className="space-y-3">
              {watchlist.map((w) => (
                <li
                  key={w.sym}
                  className="flex items-center justify-between rounded-lg bg-llm-surface px-3 py-2"
                >
                  <span className="font-medium">{w.sym}</span>
                  <span className="text-sm text-slate-600">{w.price}</span>
                  <span
                    className={
                      w.chg.startsWith("+")
                        ? "text-sm text-emerald-600"
                        : "text-sm text-red-500"
                    }
                  >
                    {w.chg}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-llm-blue to-llm-blue-light p-6 text-white">
            <h3 className="font-display font-semibold">Weekly Competition</h3>
            <p className="mt-2 text-sm text-blue-100">
              You&apos;re in the top 5% this week. Keep trading to climb the
              leaderboard!
            </p>
            <button
              type="button"
              className="mt-4 flex items-center gap-1 text-sm font-semibold"
            >
              View Leaderboard
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
