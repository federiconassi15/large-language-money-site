"use client";

import { motion } from "framer-motion";
import {
  Activity,
  LineChart,
  Medal,
  Trophy,
  Wallet,
  Zap,
} from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";
import { Button } from "./ui/Button";

const highlights = [
  {
    icon: Activity,
    title: "Real-Time Market Feel",
    description:
      "Live-style quotes and charts with light blue accents — practice like the pros.",
  },
  {
    icon: Wallet,
    title: "Virtual Portfolio",
    description:
      "Track holdings, P&L, and performance charts without spending a cent.",
  },
  {
    icon: Trophy,
    title: "Leaderboards & Competitions",
    description:
      "Compete with friends, classmates, or the global community weekly.",
  },
  {
    icon: Zap,
    title: "Advanced Simulator Tools",
    description:
      "Limit orders, watchlists, and sector screens — unlock more with Premium.",
  },
];

export function PaperTrading() {
  return (
    <section id="simulator" className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-llm-blue-pale/30 to-white" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Paper Trading"
          title="Trade the Markets — Risk-Free"
          subtitle="Our flagship simulator gives you $100,000 virtual cash and real market dynamics to master investing."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 rounded-2xl border border-llm-blue-pale bg-white/90 p-5 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-llm-blue text-white">
                  <h.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-llm-ink">
                    {h.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{h.description}</p>
                </div>
              </motion.div>
            ))}
            <Button href="/signup" icon={LineChart}>
              Launch Simulator
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl border border-llm-blue-soft bg-white shadow-glow">
              <div className="border-b border-llm-blue-pale bg-gradient-to-r from-llm-blue-pale to-white px-6 py-4">
                <div className="flex items-center justify-between">
                  <span className="font-display font-semibold text-llm-ink">
                    Market Overview
                  </span>
                  <span className="flex items-center gap-1 text-xs text-emerald-600">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    Live
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-6 h-40">
                  <svg viewBox="0 0 400 100" className="h-full w-full">
                    <path
                      d="M0 80 L50 70 L100 75 L150 45 L200 55 L250 35 L300 40 L350 25 L400 30"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="2"
                    />
                    <path
                      d="M0 80 L50 70 L100 75 L150 45 L200 55 L250 35 L300 40 L350 25 L400 30 L400 100 L0 100 Z"
                      fill="url(#simGrad)"
                      opacity="0.3"
                    />
                    <defs>
                      <linearGradient id="simGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#60A5FA" />
                        <stop offset="100%" stopColor="#E0F2FE" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="space-y-3">
                  {[
                    { sym: "SPY", price: "$512.34", chg: "+0.42%" },
                    { sym: "NVDA", price: "$892.10", chg: "+1.87%" },
                    { sym: "TSLA", price: "$248.55", chg: "-0.31%" },
                  ].map((row) => (
                    <div
                      key={row.sym}
                      className="flex items-center justify-between rounded-xl bg-llm-surface px-4 py-3"
                    >
                      <span className="font-semibold text-llm-ink">
                        {row.sym}
                      </span>
                      <span className="text-slate-600">{row.price}</span>
                      <span
                        className={
                          row.chg.startsWith("+")
                            ? "font-medium text-emerald-600"
                            : "font-medium text-red-500"
                        }
                      >
                        {row.chg}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl border border-llm-blue-pale bg-white px-5 py-4 shadow-soft"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <Medal className="h-8 w-8 text-amber-500" />
              <div>
                <p className="text-xs text-slate-500">Weekly Rank</p>
                <p className="font-display font-bold text-llm-ink">#12 Global</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
