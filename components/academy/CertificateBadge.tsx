"use client";

import { motion } from "framer-motion";

export function CertificateBadge() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
      className="relative"
    >
      <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1.5 shadow-sm border border-yellow-200">
        <span className="text-lg">🏆</span>
        <span className="text-xs font-semibold text-yellow-700">Earned</span>
      </div>
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute -inset-2 rounded-full border border-yellow-300"
      />
    </motion.div>
  );
}
