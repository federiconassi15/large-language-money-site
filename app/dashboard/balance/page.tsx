"use client";

import { useState, useMemo } from "react";
import { useAuth } from "@/components/providers/AuthProvider";
import { StatCard } from "@/components/balance/StatCard";
import { HoldingsTable } from "@/components/balance/HoldingsTable";
import { ActivityFeed } from "@/components/balance/ActivityFeed";
import { PortfolioSummary } from "@/components/balance/PortfolioSummary";
import { motion, AnimatePresence } from "framer-motion";

type Holding = {
  symbol: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
};

type Order = {
  id: string;
  type: string;
  side: string;
  symbol: string;
  shares: number;
  price: number;
  total: number;
  profit?: number;
  timestamp: string;
};

export default function BalancePage() {
  const { user, updateCurrentUser } = useAuth();
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(1000);
  const [adding, setAdding] = useState(false);
  const presets = [1000, 5000, 10000, 25000];

  // Calculate portfolio analytics — must be ABOVE early return
  const analytics = useMemo(() => {
    if (!user) {
      return {
        portfolioValue: 0,
        totalGainLoss: 0,
        gainLossPercent: 0,
        netWorth: 0,
        holdings: [] as Holding[],
        totalTrades: 0,
        winRate: 0,
      };
    }

    let portfolioValue = 0;
    let totalCost = 0;
    const holdings: Holding[] = [];

    if (user.portfolio && Array.isArray(user.portfolio)) {
      user.portfolio.forEach((holding: Holding) => {
        const cost = holding.shares * holding.avgCost;
        const value = holding.shares * holding.currentPrice;
        portfolioValue += value;
        totalCost += cost;
        holdings.push(holding);
      });
    }

    const totalGainLoss = portfolioValue - totalCost;
    const gainLossPercent = totalCost > 0 ? (totalGainLoss / totalCost) * 100 : 0;
    const netWorth = user.cash + portfolioValue;

    let winCount = 0;
    let totalTrades = 0;
    if (user.orders && Array.isArray(user.orders)) {
      user.orders.forEach((order: Order) => {
        if (order.type === "SELL") {
          totalTrades++;
          if ((order.profit ?? 0) > 0) winCount++;
        }
      });
    }
    const winRate = totalTrades > 0 ? (winCount / totalTrades) * 100 : 0;

    return { portfolioValue, totalGainLoss, gainLossPercent, netWorth, holdings, totalTrades, winRate };
  }, [user]);

  if (!user) return null;

  const handleAdd = (amount: number) => {
    setAdding(true);
    try {
      const updated = { ...user, cash: Number((user.cash + amount).toFixed(2)) };
      updateCurrentUser(updated);
    } finally {
      setAdding(false);
      setOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-b border-gray-200 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Account Balance</h1>
              <p className="text-lg text-gray-600">Manage your virtual trading account</p>
            </div>
            <button
              onClick={() => setOpen(true)}
              className="px-6 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors"
            >
              Add Money
            </button>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <StatCard label="Available Cash" value={`$${user.cash.toFixed(2)}`} icon="💵" />
          <StatCard label="Portfolio Value" value={`$${analytics.portfolioValue.toFixed(2)}`} icon="📈" />
          <StatCard label="Net Worth" value={`$${analytics.netWorth.toFixed(2)}`} icon="🏦" />
          <StatCard
            label="Total Gain/Loss"
            value={`$${analytics.totalGainLoss.toFixed(2)}`}
            subvalue={`${analytics.gainLossPercent.toFixed(2)}%`}
            trend={analytics.totalGainLoss >= 0 ? "up" : "down"}
            icon={analytics.totalGainLoss >= 0 ? "📊" : "📉"}
          />
        </motion.div>

        {/* Portfolio Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="mb-12"
        >
          <PortfolioSummary
            cashBalance={user.cash}
            portfolioValue={analytics.portfolioValue}
            totalGainLoss={analytics.totalGainLoss}
            gainLossPercent={analytics.gainLossPercent}
            totalTrades={analytics.totalTrades}
            winRate={analytics.winRate}
          />
        </motion.div>

        {/* Holdings Table */}
        {analytics.holdings.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Holdings</h2>
            <HoldingsTable holdings={analytics.holdings} />
          </motion.div>
        )}

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
          <ActivityFeed orders={user.orders || []} limit={10} />
        </motion.div>

        {/* Empty State */}
        {analytics.holdings.length === 0 && (!user.orders || user.orders.length === 0) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="text-center py-12 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50"
          >
            <p className="text-lg text-gray-600 mb-4">No holdings yet</p>
            <p className="text-gray-500">Start paper trading to build your portfolio!</p>
          </motion.div>
        )}
      </div>

      {/* Add Money Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
          >
            <motion.div
              initial={{ y: 20, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative w-full max-w-md rounded-lg bg-white p-8 shadow-xl"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Add Virtual Money</h2>
              <p className="text-gray-600 mb-6">Choose an amount or enter a custom value.</p>

              {/* Presets */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {presets.map((p) => (
                  <motion.button
                    key={p}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCustom(p)}
                    className={`p-3 rounded-lg font-semibold transition-all ${
                      custom === p
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    ${p.toLocaleString()}
                  </motion.button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Custom Amount
                </label>
                <input
                  type="number"
                  min="1"
                  value={custom}
                  onChange={(e) => setCustom(Number(e.target.value))}
                  className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none font-medium"
                  placeholder="Enter amount"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 px-4 py-2 rounded-lg border-2 border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAdd(custom)}
                  className="flex-1 px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50"
                  disabled={adding}
                >
                  {adding ? "Adding..." : `Add $${custom.toLocaleString()}`}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
