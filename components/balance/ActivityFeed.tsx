"use client";

import { motion } from "framer-motion";
import type { Order } from "@/lib/types";

interface ActivityFeedProps {
  orders: Order[];
  limit?: number;
}

export function ActivityFeed({ orders, limit = 10 }: ActivityFeedProps) {
  const recentOrders = orders.slice(0, limit).reverse();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>

      <div className="space-y-3">
        {recentOrders.map((order, idx) => {
          const isBuy = order.type === "BUY";
          const icon = isBuy ? "📈" : "📉";
          const bgColor = isBuy ? "bg-green-50" : "bg-red-50";
          const textColor = isBuy ? "text-green-700" : "text-red-700";

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
              className={`${bgColor} p-4 rounded-lg flex items-center justify-between`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{icon}</span>
                <div>
                  <p className={`font-semibold ${textColor}`}>
                    {order.type} {order.shares} shares of {order.ticker}
                  </p>
                  <p className="text-xs text-gray-500">
                    @ ${order.price.toFixed(2)} per share
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${textColor}`}>
                  ${(order.shares * order.price).toFixed(2)}
                </p>
              </div>
            </motion.div>
          );
        })}

        {recentOrders.length === 0 && (
          <p className="text-center text-gray-600 py-4">No recent trades</p>
        )}
      </div>
    </motion.div>
  );
}
