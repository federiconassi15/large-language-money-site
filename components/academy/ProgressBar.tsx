"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number; // 0-100
  height?: "sm" | "md" | "lg";
}

export function ProgressBar({ progress, height = "md" }: ProgressBarProps) {
  const heightClass = {
    sm: "h-2",
    md: "h-3",
    lg: "h-4",
  }[height];

  return (
    <div className={`w-full rounded-full bg-gray-200 overflow-hidden ${heightClass}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
      />
    </div>
  );
}
