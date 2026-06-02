"use client";

import { motion } from "framer-motion";
import { Brain, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/#adults", label: "For Adults" },
  { href: "/#simulator", label: "Paper Trading" },
  { href: "/#academy", label: "Student Academy" },
  { href: "/#premium", label: "Premium" },
  { href: "/docs", label: "Docs" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-llm-blue-pale/80 bg-white/80 backdrop-blur-lg"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-llm-blue to-llm-blue-light shadow-soft">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="font-display text-lg font-bold text-llm-ink">
              LLM
            </span>
            <span className="block text-xs text-slate-500">
              Large Language Money
            </span>
          </div>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-llm-blue"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-xl px-4 py-2 text-sm font-semibold text-llm-blue transition-colors hover:bg-llm-blue-pale"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-xl bg-llm-blue px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-blue-600 hover:shadow-glow"
          >
            Start Free
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-llm-blue-pale bg-white px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 font-medium text-slate-700"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/signup"
                className="mt-2 block rounded-xl bg-llm-blue py-3 text-center font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Start Paper Trading Free
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
