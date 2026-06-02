"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer",
    quote:
      "LLM helped me finally understand my spending patterns. The AI budgeting tips are shockingly accurate — and the paper trading got me confident before investing real money.",
    rating: 5,
  },
  {
    name: "Marcus Williams",
    role: "High School Teacher",
    quote:
      "My students love the Student Academy. The age-tiered courses make financial literacy actually fun. Leaderboards turned investing into a healthy competition.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "College Sophomore",
    quote:
      "As a business major, the Advanced Wealth Building track filled gaps my textbooks missed. Groq-powered chats answer questions at 2 AM during finals week.",
    rating: 5,
  },
];

const trustStats = [
  { value: "50K+", label: "Active Learners" },
  { value: "$2B+", label: "Virtual Volume Traded" },
  { value: "4.9/5", label: "User Rating" },
  { value: "120+", label: "Countries" },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Trusted Worldwide"
          title="Loved by Learners & Investors"
          subtitle="Join thousands mastering money with AI — safely and smartly."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4"
        >
          {trustStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-llm-blue-pale bg-llm-blue-pale/30 px-4 py-6 text-center"
            >
              <p className="font-display text-2xl font-bold text-llm-blue md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-llm-blue-pale" />
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6 border-t border-slate-100 pt-4">
                <p className="font-semibold text-llm-ink">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
