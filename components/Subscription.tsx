"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { COFFEE_TIERS } from "@/lib/constants";
import { generateActivationCode } from "@/lib/storage";
import { motion } from "framer-motion";
import {
  Award,
  Coffee,
  Crown,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SectionHeader } from "./ui/SectionHeader";

const premiumBenefits = [
  { icon: MessageSquare, text: "Unlimited AI chats (Groq + OpenRouter)" },
  { icon: Zap, text: "Advanced simulator tools & backtesting" },
  { icon: ShieldCheck, text: "Ad-free experience" },
  { icon: Crown, text: "Priority support" },
  { icon: Award, text: "Course completion certificates" },
  { icon: Sparkles, text: "Exclusive academy modules" },
];

export function Subscription() {
  const { user } = useAuth();
  const [generated, setGenerated] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const buyCoffee = (tier: (typeof COFFEE_TIERS)[number]) => {
    const code = generateActivationCode(tier.label, tier.amount, tier.prefix);
    setGenerated(code.code);
    setSelectedTier(tier.label);
  };

  return (
    <section id="premium" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Support LLM"
          title="Support LLM & Unlock Premium"
          subtitle="Buy us a coffee and receive an activation code for premium features. Every cup fuels better AI for everyone."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-llm-blue-pale bg-gradient-to-br from-llm-blue-pale/50 to-white p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100">
                <Coffee className="h-7 w-7 text-amber-700" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-llm-ink">
                  Buy Us a Coffee
                </h3>
                <p className="text-sm text-slate-600">
                  Simulated payment · Instant activation code
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {COFFEE_TIERS.map((tier) => (
                <motion.button
                  key={tier.amount}
                  type="button"
                  onClick={() => buyCoffee(tier)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative rounded-2xl border-2 bg-white p-5 text-center transition-all ${
                    tier.amount === 10
                      ? "border-llm-blue shadow-glow"
                      : "border-slate-200 hover:border-llm-blue-light"
                  }`}
                >
                  {tier.amount === 10 && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-llm-blue px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      Best Value
                    </span>
                  )}
                  <p className="font-display text-2xl font-bold text-llm-ink">
                    ${tier.amount}
                  </p>
                  <p className="mt-1 text-sm font-medium text-llm-blue">
                    {tier.label}
                  </p>
                </motion.button>
              ))}
            </div>

            {generated && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 rounded-2xl border-2 border-llm-blue bg-llm-blue-pale p-6 text-center"
              >
                <p className="text-sm font-medium text-llm-blue">
                  Thank you for your {selectedTier}! ☕
                </p>
                <p className="mt-2 font-mono text-xl font-bold text-llm-ink">
                  {generated}
                </p>
                <p className="mt-2 text-xs text-slate-600">
                  {user ? (
                    <Link href="/dashboard/settings" className="font-semibold text-llm-blue hover:underline">
                      Redeem in Settings →
                    </Link>
                  ) : (
                    <>
                      <Link href="/signup" className="font-semibold text-llm-blue hover:underline">
                        Sign up
                      </Link>{" "}
                      then redeem in Settings
                    </>
                  )}
                </p>
              </motion.div>
            )}

            <p className="mt-6 text-center text-sm text-slate-500">
              Demo code: <code className="rounded bg-white px-2 py-0.5">LLM-DEMO-PREMIUM</code>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-3xl border border-llm-blue bg-gradient-to-br from-llm-blue to-llm-blue-light p-8 text-white"
          >
            <div className="mb-6 flex items-center gap-2">
              <Crown className="h-6 w-6" />
              <h3 className="font-display text-xl font-bold">Premium Benefits</h3>
            </div>
            <ul className="space-y-4">
              {premiumBenefits.map((benefit) => (
                <li key={benefit.text} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <benefit.icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm leading-relaxed text-blue-50">
                    {benefit.text}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href={user ? "/dashboard/settings" : "/login"}
              className="mt-8 block w-full rounded-xl bg-white py-3.5 text-center font-semibold text-llm-blue transition-colors hover:bg-llm-blue-pale"
            >
              Redeem Activation Code
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
