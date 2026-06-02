"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

export function CTABanner() {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-llm-blue to-llm-blue-light px-8 py-16 text-center shadow-glow md:px-16"
        >
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20%" cy="30%" r="80" fill="white" />
              <circle cx="80%" cy="70%" r="120" fill="white" />
            </svg>
          </div>
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to Let AI Master Your Money?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
              Join free today. No credit card. Start paper trading and learning
              in minutes.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href="/signup"
                variant="secondary"
                icon={ArrowRight}
                className="!bg-white !text-llm-blue hover:!bg-llm-blue-pale"
              >
                Start Paper Trading Free
              </Button>
              <Button
                href="/docs"
                variant="outline"
                className="!border-white !text-white hover:!bg-white/10"
              >
                Read Documentation
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
