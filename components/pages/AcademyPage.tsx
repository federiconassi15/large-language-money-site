"use client";

import { motion } from "framer-motion";
import { BookOpen, CheckCircle, Coins, Rocket } from "lucide-react";
import Link from "next/link";

const courses = [
  {
    icon: Coins,
    tier: "Ages 8–13",
    title: "Money Basics",
    progress: 0,
    lessons: 12,
    color: "bg-sky-50 border-sky-200",
  },
  {
    icon: BookOpen,
    tier: "Ages 14–18",
    title: "Investing Fundamentals",
    progress: 35,
    lessons: 18,
    color: "bg-llm-blue-pale border-llm-blue-soft",
    active: true,
  },
  {
    icon: Rocket,
    tier: "Ages 19+",
    title: "Advanced Wealth Building",
    progress: 0,
    lessons: 24,
    color: "bg-white border-slate-200",
  },
];

export function AcademyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <p className="text-sm font-medium text-llm-blue">Student Academy</p>
        <h1 className="font-display text-3xl font-bold text-llm-ink sm:text-4xl">
          Your Learning Path
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Pick your age tier and start earning certificates. Premium unlocks
          all modules and official certificates.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {courses.map((course, i) => (
          <motion.article
            key={course.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-2xl border p-6 ${course.color} ${
              course.active ? "ring-2 ring-llm-blue" : ""
            }`}
          >
            <course.icon className="mb-4 h-8 w-8 text-llm-blue" />
            <p className="text-sm font-medium text-llm-blue">{course.tier}</p>
            <h2 className="mt-1 font-display text-xl font-bold text-llm-ink">
              {course.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {course.lessons} lessons
            </p>
            <div className="mt-4">
              <div className="h-2 overflow-hidden rounded-full bg-white/80">
                <div
                  className="h-full rounded-full bg-llm-blue transition-all"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {course.progress}% complete
              </p>
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-llm-blue py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
            >
              {course.progress > 0 ? "Continue" : "Start Course"}
            </button>
          </motion.article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-llm-blue-pale bg-llm-surface p-8">
        <h2 className="font-display text-lg font-semibold text-llm-ink">
          Recently Completed
        </h2>
        <ul className="mt-4 space-y-3">
          {["What is Compound Interest?", "Needs vs. Wants"].map((lesson) => (
            <li
              key={lesson}
              className="flex items-center gap-3 text-sm text-slate-700"
            >
              <CheckCircle className="h-5 w-5 text-emerald-500" />
              {lesson}
            </li>
          ))}
        </ul>
        <Link
          href="/simulator"
          className="mt-6 inline-block text-sm font-semibold text-llm-blue hover:underline"
        >
          Practice in Paper Trading Simulator →
        </Link>
      </div>
    </div>
  );
}
