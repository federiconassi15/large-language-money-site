"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { ACADEMY_COURSES, getProgress, getCourseTier } from "@/lib/academy";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

export function AcademyPanel() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-llm-ink">
        Student Academy
      </h1>
      <p className="mt-2 text-slate-600">
        Earn certificates by completing financial education courses
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        {ACADEMY_COURSES.map((course, i) => {
          const progress = getProgress(user.id, course.id);
          const completed = progress.length;
          const total = course.lessons.length;
          const isComplete = completed === total && total > 0;
          const pct = (completed / total) * 100;

          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link href={`/courses/${course.id}`}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group cursor-pointer rounded-2xl border border-llm-blue-pale bg-gradient-to-br from-white to-llm-blue-pale/30 p-6 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="mb-4 text-4xl">{course.icon}</div>
                  <div className="mb-3 inline-block rounded-full bg-llm-blue-pale px-3 py-1 text-xs font-semibold text-llm-blue">
                    {getCourseTier(course.tier)}
                  </div>
                  <h3 className="font-display text-lg font-bold text-llm-ink group-hover:text-llm-blue">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{course.shortDescription}</p>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Progress</span>
                      <span className="font-semibold">
                        {completed}/{total}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-llm-surface">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full rounded-full bg-llm-blue"
                      />
                    </div>
                  </div>

                  {isComplete && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="mt-3 flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700"
                    >
                      <Trophy className="h-3 w-3" />
                      Certificate Earned
                    </motion.div>
                  )}
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8 rounded-2xl border border-llm-blue-pale bg-llm-blue-pale/50 p-6"
      >
        <h3 className="font-display font-semibold text-llm-ink">How It Works</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>✓ Choose a course that matches your age and interests</li>
          <li>✓ Read each lesson carefully</li>
          <li>✓ Click "Mark Lesson Complete" when finished</li>
          <li>✓ Earn a certificate when you complete all lessons</li>
          <li>✓ Your progress is saved automatically</li>
        </ul>
      </motion.div>
    </div>
  );
}
