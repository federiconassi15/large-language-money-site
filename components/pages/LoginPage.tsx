"use client";

import { motion } from "framer-motion";
import { Brain } from "lucide-react";
import Link from "next/link";

export function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-gradient-to-b from-llm-blue-pale/40 to-white px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl border border-llm-blue-pale bg-white p-8 shadow-glow"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-llm-blue">
            <Brain className="h-7 w-7 text-white" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-llm-ink">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in to access your portfolio, AI advisor, and courses
          </p>
        </div>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = "/dashboard";
          }}
        >
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-llm-blue focus:ring-2 focus:ring-llm-blue/20"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-llm-blue focus:ring-2 focus:ring-llm-blue/20"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-llm-blue py-3.5 font-semibold text-white shadow-soft hover:bg-blue-600"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          No account?{" "}
          <Link
            href="/simulator"
            className="font-semibold text-llm-blue hover:underline"
          >
            Start free with paper trading
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
