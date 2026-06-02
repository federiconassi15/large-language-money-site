"use client";

import { motion } from "framer-motion";
import { BookOpen, Coins, GraduationCap, Rocket } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";
import { Button } from "./ui/Button";

const tiers = [
  {
    icon: Coins,
    ages: "Ages 8–13",
    title: "Money Basics",
    description:
      "Allowances, saving jars, needs vs. wants, and fun quizzes that build money confidence early.",
    topics: ["Saving habits", "Smart spending", "Earning money"],
    color: "from-sky-100 to-llm-blue-pale",
  },
  {
    icon: BookOpen,
    ages: "Ages 14–18",
    title: "Investing Fundamentals",
    description:
      "Stocks, bonds, compound interest, and paper trading challenges designed for high schoolers.",
    topics: ["Stock market 101", "Compound growth", "Paper trading labs"],
    color: "from-llm-blue-pale to-llm-blue-soft",
    featured: true,
  },
  {
    icon: Rocket,
    ages: "Ages 19+ (College)",
    title: "Advanced Wealth Building",
    description:
      "Retirement accounts, credit scores, real-world budgeting, and career-linked financial planning.",
    topics: ["401(k) basics", "Credit & debt", "Career finances"],
    color: "from-llm-blue-soft/50 to-white",
  },
];

export function StudentAcademy() {
  return (
    <section id="academy" className="bg-llm-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Student Academy"
          title="Financial Education for Every Age"
          subtitle="Age-appropriate courses, gamified lessons, and certificates — from piggy banks to portfolios."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.article
              key={tier.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className={`relative flex flex-col rounded-3xl border bg-gradient-to-b p-8 ${
                tier.featured
                  ? "border-llm-blue shadow-glow ring-2 ring-llm-blue/20"
                  : "border-llm-blue-pale shadow-sm"
              } ${tier.color}`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-llm-blue px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-soft">
                <tier.icon className="h-7 w-7 text-llm-blue" />
              </div>
              <span className="text-sm font-medium text-llm-blue">
                {tier.ages}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-llm-ink">
                {tier.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                {tier.description}
              </p>
              <ul className="mt-6 space-y-2">
                {tier.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-llm-blue" />
                    {topic}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-8 w-full rounded-xl border border-llm-blue/30 bg-white py-3 text-sm font-semibold text-llm-blue transition-colors hover:bg-llm-blue hover:text-white"
              >
                Explore Course
              </button>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="/signup" variant="primary" icon={GraduationCap}>
            Explore Student Academy
          </Button>
          <p className="text-sm text-slate-500">
            Free tier includes core lessons · Premium unlocks certificates
          </p>
        </motion.div>
      </div>
    </section>
  );
}
