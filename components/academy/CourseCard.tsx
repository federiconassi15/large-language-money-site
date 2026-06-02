"use client";

import Link from "next/link";
import { Course } from "@/lib/courses";
import { getCompletedCount } from "@/lib/courseProgress";
import { motion } from "framer-motion";

export function CourseCard({ course }: { course: Course }) {
  const completed = getCompletedCount(course.id);
  const total = course.lessons.length;
  const pct = Math.round((completed / total) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold text-llm-ink">{course.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{course.ageRange}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500">Progress</p>
          <p className="font-display text-lg font-bold text-llm-ink">{completed}/{total}</p>
        </div>
      </div>

      <p className="mb-4 text-sm text-slate-700">{course.description}</p>

      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-llm-surface">
        <div className="h-full rounded-full bg-llm-blue" style={{ width: `${pct}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <Link href={`/courses/${course.id}`} className="text-sm font-semibold text-llm-blue hover:underline">
          View Course
        </Link>
        {completed === total && (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Certificate Earned</span>
        )}
      </div>
    </motion.div>
  );
}
