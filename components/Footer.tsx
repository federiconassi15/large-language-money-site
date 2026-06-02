"use client";

import { Brain, Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  Product: [
    { href: "/login", label: "AI Money Manager" },
    { href: "/signup", label: "Paper Trading" },
    { href: "/signup", label: "Student Academy" },
    { href: "/#premium", label: "Premium" },
  ],
  Resources: [
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/docs", label: "Documentation" },
    { href: "#", label: "API (Groq/OpenRouter)" },
    { href: "#", label: "Blog" },
  ],
  Company: [
    { href: "#", label: "About" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
  ],
  Support: [
    { href: "#", label: "Help Center" },
    { href: "#", label: "Contact" },
    { href: "/#premium", label: "Buy a Coffee" },
    { href: "#", label: "Status" },
  ],
};

const social = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "#", label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-llm-blue-pale bg-llm-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-llm-blue">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-llm-ink">
                  LLM
                </span>
                <p className="text-xs text-slate-500">Large Language Money</p>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
              Let AI Master Your Money. The intelligent way to budget, learn,
              and paper trade — without risking real capital.
            </p>
            <div className="mt-6 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-llm-blue-light hover:text-llm-blue"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display text-sm font-semibold text-llm-ink">
                {category}
              </h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 transition-colors hover:text-llm-blue"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} LLM — Large Language Money. All rights
            reserved.
          </p>
          <p className="text-xs text-slate-400">
            Paper trading is simulated. Not financial advice. Built with Next.js
            15.
          </p>
        </div>
      </div>
    </footer>
  );
}
