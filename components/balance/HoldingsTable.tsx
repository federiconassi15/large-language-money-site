"use client";

import { motion } from "framer-motion";

interface Holding {
  symbol: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
}

interface HoldingsTableProps {
  holdings: Holding[];
}

export function HoldingsTable({ holdings }: HoldingsTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Symbol</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">Shares</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">Avg Cost</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">Current Price</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">Market Value</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700">P&L</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((holding, idx) => {
              const marketValue = holding.shares * holding.currentPrice;
              const totalCost = holding.shares * holding.avgCost;
              const pl = marketValue - totalCost;
              const plPercent = ((pl / totalCost) * 100).toFixed(2);

              return (
                <motion.tr
                  key={holding.symbol}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2, delay: idx * 0.05 }}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{holding.symbol}</td>
                  <td className="px-6 py-4 text-right text-sm text-gray-600">
                    {holding.shares.toFixed(0)}
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-gray-600">
                    ${holding.avgCost.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-gray-600">
                    ${holding.currentPrice.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium text-gray-900">
                    ${marketValue.toFixed(2)}
                  </td>
                  <td className={`px-6 py-4 text-right text-sm font-semibold ${pl >= 0 ? "text-green-600" : "text-red-600"}`}>
                    ${pl.toFixed(2)} ({plPercent}%)
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {holdings.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-600">No holdings yet. Start paper trading to build your portfolio!</p>
        </div>
      )}
    </motion.div>
  );
}
