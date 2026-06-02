"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  Calculator,
  PiggyBank,
  Shield,
  Target,
} from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";

const features = [
  {
    icon: PiggyBank,
    title: "Smart Budgeting & Expense Tracking",
    description:
      "AI-powered insights categorize spending, spot trends, and suggest savings — powered by Groq for instant responses.",
  },
  {
    icon: Bot,
    title: "Personalized Investment Advice",
    description:
      "OpenRouter connects top LLMs to deliver tailored strategies based on your goals and risk profile.",
  },
  {
    icon: BarChart3,
    title: "Portfolio Analyzer",
    description:
      "Deep-dive into allocation, performance, and diversification with visual dashboards.",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description:
      "Plan for a house, car, retirement, or any milestone with AI-guided milestones.",
  },
  {
    icon: Shield,
    title: "Risk Assessment",
    description:
      "Understand your risk tolerance with dynamic questionnaires and scenario modeling.",
  },
  {
    icon: Calculator,
    title: "Tax Optimization Suggestions",
    description:
      "Smart tips on tax-loss harvesting, account types, and timing — educational, not tax advice.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function AdultsSection() {
  return (
    <section id="adults" className="bg-llm-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="For Adults"
          title="AI Money Manager for Real Life"
          subtitle="Serious tools for budgeting, investing, and long-term wealth — with an AI copilot that speaks your language."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.article
              key={feature.title}
              variants={item}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:border-llm-blue-soft hover:shadow-soft"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-llm-blue-pale text-llm-blue transition-colors group-hover:bg-llm-blue group-hover:text-white">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-llm-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
