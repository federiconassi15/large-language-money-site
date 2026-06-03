"use client";

import { motion } from "framer-motion";

interface PortfolioSummaryProps {
  cashBalance: number;
  portfolioValue: number;
  totalGainLoss: number;
  gainLossPercent: number;
  totalTrades: number;
  winRate: number;
}

export function PortfolioSummary({
  cashBalance,
  portfolioValue,
  totalGainLoss,
  gainLossPercent,
  totalTrades,
  winRate,
}: PortfolioSummaryProps) {
  const netWorth = cashBalance + portfolioValue;
  const gainColor = totalGainLoss >= 0 ? "text-green-600" : "text-red-600";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Portfolio Summary</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div>
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Net Worth</p>
            <motion.p
              key={netWorth}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-3xl font-bold text-gray-900"
            >
              ${netWorth.toFixed(2)}
            </motion.p>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Cash Balance</p>
            <p className="text-xl font-semibold text-gray-900">
              ${cashBalance.toFixed(2)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">Portfolio Value</p>
            <p className="text-xl font-semibold text-gray-900">
              ${portfolioValue.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <div className="mb-6 p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
            <p className="text-sm text-blue-700 mb-1">Total Gain/Loss</p>
            <motion.p
              key={totalGainLoss}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className={`text-3xl font-bold ${gainColor}`}
            >
              ${totalGainLoss.toFixed(2)}
            </motion.p>
            <p className={`text-sm mt-1 ${gainColor} font-medium`}>
              {gainLossPercent.toFixed(2)}%
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-600 mb-1">Total Trades</p>
              <p className="text-2xl font-bold text-gray-900">{totalTrades}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Win Rate</p>
              <p className="text-2xl font-bold text-gray-900">{winRate.toFixed(1)}%</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
