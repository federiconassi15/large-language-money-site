"use client";

import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  subvalue?: string;
  icon?: string;
  trend?: "up" | "down" | "neutral";
}

export function StatCard({ label, value, subvalue, icon, trend }: StatCardProps) {
  const trendColor = {
    up: "text-green-600",
    down: "text-red-600",
    neutral: "text-gray-600",
  }[trend || "neutral"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
      className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm text-gray-600 font-medium">{label}</p>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      {subvalue && (
        <p className={`text-sm ${trendColor} font-medium`}>{subvalue}</p>
      )}
    </motion.div>
  );
}
