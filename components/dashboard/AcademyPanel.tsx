"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { COURSES } from "@/lib/constants";
import { getSettings } from "@/lib/storage";
import { motion } from "framer-motion";
import { BookOpen, CheckCircle, Lock } from "lucide-react";

const tierLabels = {
  "8-13": "Ages 8–13",
  "14-18": "Ages 14–18",
  "19+": "Ages 19+ (College)",
};

export function AcademyPanel() {
  const { user, updateCurrentUser } = useAuth();
  const settings = getSettings();
  const featured = new Set(settings.featuredCourses);

  if (!user) return null;

  const completeLesson = (courseId: string, increment: number) => {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return;
    const current = user.academyProgress[courseId] ?? 0;
    const next = Math.min(course.lessons.length, current + increment);
    updateCurrentUser({
      ...user,
      academyProgress: { ...user.academyProgress, [courseId]: next },
    });
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-llm-ink">
        Student Academy
      </h1>
      <p className="mt-2 text-slate-600">
        Age-based financial education · Certificates require Premium
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {COURSES.map((course, i) => {
          const progress = user.academyProgress[course.id] ?? 0;
          const pct = (progress / course.lessons.length) * 100;
          const isFeatured = featured.has(course.id);
          const locked = course.tier === "19+" && !user.premium;

          return (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-2xl border bg-white p-6 shadow-sm ${
                isFeatured ? "border-llm-blue ring-2 ring-llm-blue/20" : "border-llm-blue-pale"
              }`}
            >
              {isFeatured && (
                <span className="mb-2 inline-block rounded-full bg-llm-blue px-2 py-0.5 text-[10px] font-bold text-white">
                  FEATURED
                </span>
              )}
              <BookOpen className="mb-3 h-8 w-8 text-llm-blue" />
              <p className="text-sm font-medium text-llm-blue">
                {tierLabels[course.tier]}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold">{course.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{course.description}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-llm-surface">
                <div
                  className="h-full rounded-full bg-llm-blue"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {progress}/{course.lessons.length} lessons
              </p>
              <ul className="mt-4 space-y-2">
                {course.lessons.map((lesson, idx) => {
                  const done = idx < progress;
                  return (
                    <li
                      key={lesson.id}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      {done ? (
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <span className="h-4 w-4 rounded-full border border-slate-300" />
                      )}
                      {lesson.title}
                      <span className="text-xs text-slate-400">
                        {lesson.duration}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {locked ? (
                <p className="mt-4 flex items-center gap-1 text-sm text-amber-600">
                  <Lock className="h-4 w-4" /> Premium required
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => completeLesson(course.id, 1)}
                  disabled={progress >= course.lessons.length}
                  className="mt-4 w-full rounded-xl bg-llm-blue py-2.5 text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-50"
                >
                  {progress >= course.lessons.length
                    ? "Completed ✓"
                    : progress > 0
                      ? "Continue Lesson"
                      : "Start Course"}
                </button>
              )}
              {progress >= course.lessons.length && user.premium && (
                <p className="mt-2 text-center text-xs font-semibold text-llm-blue">
                  🎓 Certificate earned
                </p>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
