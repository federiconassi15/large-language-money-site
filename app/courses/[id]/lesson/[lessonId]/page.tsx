"use client";

import Link from "next/link";
import { getCourseById } from "@/lib/courses";
import { useEffect, useState } from "react";
import { isLessonCompleted, toggleLessonCompletion } from "@/lib/courseProgress";
import { motion } from "framer-motion";

export default function LessonPage({ params }: { params: { id: string; lessonId: string } }) {
  const { id, lessonId } = params;
  const course = getCourseById(id);
  const lesson = course?.lessons.find((l) => l.id === lessonId);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!course || !lesson) return;
    setDone(isLessonCompleted(course.id, lesson.id));
  }, [course, lesson]);

  if (!course || !lesson) return <div className="p-6">Lesson not found</div>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-llm-ink">{lesson.title}</h1>
          <p className="mt-1 text-sm text-slate-600">{lesson.durationMinutes} minutes</p>
        </div>
        <div>
          <Link href={`/courses/${course.id}`} className="text-sm text-llm-blue hover:underline">Back to course</Link>
        </div>
      </div>

      <motion.article initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-700">{lesson.description}</p>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => {
              const now = toggleLessonCompletion(course.id, lesson.id);
              setDone(now);
            }}
            className={`rounded-xl px-4 py-2 font-semibold ${done ? "bg-emerald-600 text-white" : "bg-llm-blue text-white"}`}
          >
            {done ? "Mark Incomplete" : "Mark Complete"}
          </button>
        </div>
      </motion.article>
    </div>
  );
}
