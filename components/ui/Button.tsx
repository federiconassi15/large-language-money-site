"use client";

import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";
import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  icon?: LucideIcon;
  className?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  icon: Icon,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition-all duration-200";

  const variants = {
    primary:
      "bg-llm-blue text-white shadow-soft hover:bg-blue-600 hover:shadow-glow",
    secondary:
      "bg-llm-blue-pale text-llm-blue hover:bg-llm-blue-soft",
    outline:
      "border-2 border-llm-blue-light bg-white text-llm-blue hover:bg-llm-blue-pale",
  };

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
        {children}
        {Icon && <Icon className="h-5 w-5" />}
      </Link>
    </motion.div>
  );
}
