"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  centered = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`mb-12 md:mb-16 ${centered ? "mx-auto max-w-3xl text-center" : ""}`}
    >
      {badge && (
        <span className="mb-4 inline-block rounded-full bg-llm-blue-pale px-4 py-1.5 text-sm font-medium text-llm-blue">
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-llm-ink sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-slate-600 md:text-xl">{subtitle}</p>
      )}
    </motion.div>
  );
}
