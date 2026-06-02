"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { ACADEMY_COURSES, getProgress, getCourseTier } from "@/lib/academy";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Trophy, Lock } from "lucide-react";

export default function CoursesPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <p className="text-slate-600">Please log in to view courses.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-12">
        <h1 className="font-display text-4xl font-bold text-llm-ink">Student Academy</h1>
        <p className="mt-2 text-lg text-slate-600">
          Learn financial literacy at your own pace. Pick a course that matches your age and interests.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        {ACADEMY_COURSES.map((course, i) => {
          const progress = getProgress(user.id, course.id);
          const completed = progress.length;
          const total = course.lessons.length;
          const isComplete = completed === total && total > 0;

          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/courses/${course.id}`}>
                <motion.div
                  whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)" }}
                  className="group relative h-full cursor-pointer rounded-2xl border border-llm-blue-pale bg-gradient-to-br from-white to-llm-blue-pale/30 p-6 shadow-sm transition-all"
                >
                  {/* Icon */}
                  <div className="mb-4 text-4xl">{course.icon}</div>

                  {/* Badge */}
                  <div className="mb-3 inline-block rounded-full bg-llm-blue-pale px-3 py-1 text-xs font-semibold text-llm-blue">
                    {getCourseTier(course.tier)}
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-bold text-llm-ink group-hover:text-llm-blue">
                    {course.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-sm text-slate-600">{course.shortDescription}</p>

                  {/* Progress bar */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Progress</span>
                      <span className="font-semibold">
                        {completed}/{total} lessons
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-llm-surface">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(completed / total) * 100}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full rounded-full bg-llm-blue"
                      />
                    </div>
                  </div>

                  {/* Certificate badge */}
                  {isComplete && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-1 text-xs font-semibold text-white"
                    >
                      <Trophy className="h-3 w-3" />
                      Completed
                    </motion.div>
                  )}

                  {/* Action button */}
                  <div className="mt-4 pt-4 border-t border-llm-blue-pale">
                    <span className="inline-flex items-center text-sm font-semibold text-llm-blue">
                      {isComplete ? "View Certificate" : "Continue Learning"} →
                    </span>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Featured section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-12 rounded-2xl border border-llm-blue-pale bg-llm-blue-pale/50 p-8"
      >
        <div className="flex items-start gap-4">
          <BookOpen className="h-8 w-8 text-llm-blue" />
          <div>
            <h3 className="font-display text-xl font-bold text-llm-ink">How to Use Academy</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>✓ Pick a course that matches your age group</li>
              <li>✓ Click a lesson to view full content</li>
              <li>✓ Complete lessons by clicking "Mark Complete"</li>
              <li>✓ Earn a certificate when you finish all lessons</li>
              <li>✓ Your progress is saved automatically</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
