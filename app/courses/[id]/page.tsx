"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { getCourse, getProgress, saveProgress, getCourseTier } from "@/lib/academy";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, ChevronRight, Clock } from "lucide-react";
import { useParams } from "next/navigation";
import { useMemo } from "react";

export default function CourseDetailPage() {
  const { user } = useAuth();
  const params = useParams();
  const courseId = params.id as string;

  const course = useMemo(() => getCourse(courseId), [courseId]);
  const progress = useMemo(() => (user ? getProgress(user.id, courseId) : []), [user, courseId]);

  if (!user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-600">Please log in to view this course.</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-600">Course not found.</p>
      </div>
    );
  }

  const isComplete = progress.length === course.lessons.length && course.lessons.length > 0;
  const completedCount = progress.length;
  const totalLessons = course.lessons.length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <Link href="/courses" className="text-sm font-medium text-llm-blue hover:underline">
          ← Back to Academy
        </Link>
        <div className="mt-4 flex items-start gap-4">
          <div className="text-4xl">{course.icon}</div>
          <div>
            <div className="mb-2 inline-block rounded-full bg-llm-blue-pale px-3 py-1 text-xs font-semibold text-llm-blue">
              {getCourseTier(course.tier)}
            </div>
            <h1 className="font-display text-3xl font-bold text-llm-ink">{course.title}</h1>
            <p className="mt-2 text-slate-600">{course.fullDescription}</p>
          </div>
        </div>
      </motion.div>

      {/* Progress section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display font-semibold text-llm-ink">Your Progress</h2>
            <p className="mt-1 text-sm text-slate-600">
              {completedCount}/{totalLessons} lessons completed
            </p>
          </div>
          <div className="w-full flex-1 sm:w-64">
            <div className="h-2 overflow-hidden rounded-full bg-llm-surface">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(completedCount / totalLessons) * 100}%` }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full bg-llm-blue"
              />
            </div>
          </div>
        </div>

        {/* Certificate banner */}
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-emerald-700"
          >
            <Trophy className="h-5 w-5" />
            <span className="font-semibold">🎉 Certificate Earned! You completed this course!</span>
          </motion.div>
        )}
      </motion.div>

      {/* Lessons list */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 className="mb-4 font-display text-xl font-bold text-llm-ink">Lessons</h2>
        <div className="space-y-3">
          {course.lessons.map((lesson, i) => {
            const isCompleted = progress.includes(lesson.id);
            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <Link href={`/courses/${courseId}/lesson/${lesson.id}`}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className={`group cursor-pointer rounded-xl border-2 p-4 transition-all ${
                      isCompleted
                        ? "border-emerald-200 bg-emerald-50"
                        : "border-llm-blue-pale bg-white hover:border-llm-blue"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Lesson number circle */}
                      <div
                        className={`mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full font-semibold ${
                          isCompleted ? "bg-emerald-500 text-white" : "bg-llm-blue text-white"
                        }`}
                      >
                        {isCompleted ? "✓" : i + 1}
                      </div>

                      {/* Lesson info */}
                      <div className="flex-1">
                        <h3
                          className={`font-semibold ${isCompleted ? "text-emerald-700" : "text-llm-ink group-hover:text-llm-blue"}`}
                        >
                          {lesson.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">{lesson.description}</p>
                        <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                          <Clock className="h-3 w-3" />
                          {lesson.duration}
                        </div>
                      </div>

                      {/* Arrow */}
                      <ChevronRight
                        className={`mt-1 h-5 w-5 flex-shrink-0 ${
                          isCompleted ? "text-emerald-500" : "text-slate-300 group-hover:text-llm-blue"
                        }`}
                      />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Continue button */}
      {!isComplete && progress.length < totalLessons && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Link href={`/courses/${courseId}/lesson/${course.lessons[progress.length]?.id || course.lessons[0]?.id}`}>
            <button className="w-full rounded-xl bg-llm-blue py-3 font-semibold text-white hover:bg-blue-600">
              Continue Learning
            </button>
          </Link>
        </motion.div>
      )}

      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Link href="/courses">
            <button className="w-full rounded-xl bg-emerald-500 py-3 font-semibold text-white hover:bg-emerald-600">
              ✓ Return to Academy
            </button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
