"use client";

import { motion } from "framer-motion";
import { Brain, LineChart, UserPlus, Wallet } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";

const steps = [
  {
    step: 1,
    icon: UserPlus,
    title: "Create Your Free Account",
    description:
      "Sign up in seconds — no credit card required. Choose adult mode or student academy.",
  },
  {
    step: 2,
    icon: Brain,
    title: "Connect with AI",
    description:
      "Chat with your AI advisor powered by Groq and OpenRouter for fast, smart financial guidance.",
  },
  {
    step: 3,
    icon: Wallet,
    title: "Set Goals & Budget",
    description:
      "Link spending habits, set savings targets, and get personalized insights instantly.",
  },
  {
    step: 4,
    icon: LineChart,
    title: "Trade & Learn Risk-Free",
    description:
      "Practice with $100K virtual cash, climb leaderboards, and earn certificates.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-llm-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Simple Process"
          title="How It Works"
          subtitle="From signup to your first paper trade in under five minutes."
        />

        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-0.5 bg-gradient-to-b from-llm-blue via-llm-blue-light to-llm-blue-pale md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-12 md:space-y-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex-1 ${i % 2 === 1 ? "md:text-right" : ""}`}
                >
                  <div
                    className={`rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm ${
                      i % 2 === 1 ? "md:ml-auto md:max-w-md" : "md:max-w-md"
                    }`}
                  >
                    <h3 className="font-display text-lg font-semibold text-llm-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex shrink-0 items-center justify-center md:w-24">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-llm-blue font-display text-2xl font-bold text-white shadow-glow ring-4 ring-white">
                    {step.step}
                  </div>
                </div>

                <div className="hidden flex-1 md:flex md:items-center md:justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-llm-blue-pale text-llm-blue">
                    <step.icon className="h-7 w-7" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
