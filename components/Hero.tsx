"use client";

import { GraduationCap, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "./ui/Button";

function ReceiptTexture() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-35"
      viewBox="0 0 1100 700"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="receipt-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" />
        </pattern>
        <pattern id="receipt-lines" width="1100" height="64" patternUnits="userSpaceOnUse">
          <path
            d="M40 50H1060"
            stroke="#DBEAFE"
            strokeOpacity="0.42"
            strokeWidth="1.3"
            strokeDasharray="5 7"
          />
        </pattern>
      </defs>
      <rect width="1100" height="700" fill="url(#receipt-grid)" />
      <rect width="1100" height="700" fill="url(#receipt-lines)" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-hero pt-24">
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-llm-blue-pale blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-llm-blue-soft/55 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative isolate mx-auto mt-3 h-[620px] w-full max-w-5xl sm:h-[650px] lg:h-[700px]">
          <div className="absolute inset-0 mx-auto h-full w-full max-w-4xl rounded-[2rem] border border-blue-300/70 bg-gradient-to-b from-[#BAE6FD] via-[#60A5FA] to-[#3B82F6] px-6 py-8 shadow-[0_26px_65px_-24px_rgba(59,130,246,0.6)] sm:px-8 sm:py-10">
            <ReceiptTexture />

            <div className="pointer-events-none absolute inset-5 rounded-[1.55rem] border-2 border-white/35 border-dashed" />
            <div className="pointer-events-none absolute left-10 right-10 top-[26%] border-t border-dashed border-blue-100/70" />
            <div className="pointer-events-none absolute left-10 right-10 top-[38%] border-t border-dashed border-blue-100/70" />
            <div className="pointer-events-none absolute left-10 right-10 top-[62%] border-t border-dashed border-blue-100/70" />

            <div className="pointer-events-none absolute left-10 top-10 text-blue-50/92">
              <p className="font-mono text-xs tracking-[0.32em]">TRANSACTION RECEIPT</p>
            </div>
            <div className="pointer-events-none absolute right-10 top-10 text-right text-blue-50/88">
              <p className="font-mono text-xs tracking-[0.28em]">DATE 2026-06-02</p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.28em]">TXN ID LLM-6038-2247</p>
            </div>

            <div className="pointer-events-none absolute bottom-16 left-8 right-8 text-center">
              <p className="font-mono text-[11px] text-blue-50/90">
                LLM — Large Language Money
              </p>
              <p className="mt-1 font-mono text-[10px] text-blue-50/85">
                AI Financial Advisor & Paper Trading Simulator
              </p>
              <p className="mx-auto mt-3 max-w-2xl font-mono text-[9px] leading-relaxed text-blue-100/85">
                Groq and OpenRouter are not associated with us. This is an
                independent educational and simulation platform.
              </p>
              <p className="mt-4 font-mono text-[7px] text-blue-100/25">
                made for people with black hats
              </p>
            </div>
          </div>

          <div className="relative z-10 flex h-full flex-col items-center justify-center px-2 text-center sm:px-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/20 px-4 py-2 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-blue-50" />
              <span className="text-sm font-medium text-blue-50">
                Let AI Master Your Money
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_8px_28px_rgba(30,64,175,0.55)] sm:text-5xl lg:text-6xl">
              LLM — Large Language Money
            </h1>

            <p className="mt-4 max-w-3xl text-lg font-medium text-blue-50 sm:text-2xl">
              Let AI Master Your Money
            </p>

            <p className="mt-3 rounded-lg bg-white/20 px-4 py-2 text-sm font-medium text-blue-50 sm:text-base">
              Learn • Trade • Grow — Without Risking Real Money
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/signup" icon={TrendingUp}>
                Start Paper Trading Free
              </Button>
              <Button href="/#academy" variant="outline" icon={GraduationCap}>
                Explore Student Academy
              </Button>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-8 flex w-fit items-center gap-2 text-sm text-slate-500">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
          Powered by Groq & OpenRouter — lightning-fast AI insights
        </p>
      </div>
    </section>
  );
}
