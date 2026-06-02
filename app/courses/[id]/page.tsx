"use client";

import { usePathname, useRouter } from "next/navigation";
import { getCourseById, Course } from "@/lib/courses";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { isLessonCompleted, toggleLessonCompletion, getCompletedCount } from "@/lib/courseProgress";

export default function CoursePage({ params }: { params: { id: string } }) {
  const { id } = params;
  const course = getCourseById(id) as Course | undefined;
  const router = useRouter();
  const [completedCount, setCompletedCount] = useState<number>(0);

  useEffect(() => {
    if (!course) return;
    setCompletedCount(getCompletedCount(course.id));
  }, [course]);

  if (!course) return <div className="p-6">Course not found</div>;

  const toggle = (lessonId: string) => {
    const now = toggleLessonCompletion(course.id, lessonId);
    setCompletedCount(getCompletedCount(course.id));
  };

  const total = course.lessons.length;
  const pct = Math.round((completedCount / total) * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-llm-ink">{course.title}</h1>
          <p className="mt-1 text-slate-600">{course.ageRange} · {course.lessons.length} lessons</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500">Progress</p>
          <p className="font-display text-xl font-bold text-llm-ink">{completedCount}/{total}</p>
        </div>
      </div>

      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-llm-surface">
        <div className="h-full rounded-full bg-llm-blue" style={{ width: `${pct}%` }} />
      </div>

      <div className="space-y-4">
        {course.lessons.map((lesson) => {
          const done = isLessonCompleted(course.id, lesson.id);
          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${done ? "bg-llm-blue-pale" : "bg-white"}`}
            >
              <div>
                <Link href={`/courses/${course.id}/lesson/${lesson.id}`} className="text-sm font-semibold text-llm-ink">
                  {lesson.title}
                </Link>
                <p className="mt-1 text-sm text-slate-600">{lesson.durationMinutes} minutes — {lesson.description}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={() => toggle(lesson.id)}
                  className={`rounded-xl px-3 py-2 text-sm font-semibold ${done ? "bg-emerald-600 text-white" : "bg-llm-surface text-slate-700"}`}
                >
                  {done ? "Completed" : "Mark Complete"}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {completedCount === total && (
        <div className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-6 text-center">
          <p className="font-display text-xl font-bold text-emerald-700">Certificate Earned</p>
          <p className="mt-2 text-sm text-emerald-700">Congratulations — you completed all lessons in this course.</p>
        </div>
      )}
    </div>
  );
}
