"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { getCourse, getProgress, saveProgress } from "@/lib/academy";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2, Clock } from "lucide-react";
import { useParams } from "next/navigation";
import { useMemo, useState, useEffect } from "react";

export default function LessonPage() {
  const { user } = useAuth();
  const params = useParams();
  const courseId = params.id as string;
  const lessonId = params.lessonId as string;
  const [isCompleted, setIsCompleted] = useState(false);

  const course = useMemo(() => getCourse(courseId), [courseId]);
  const lesson = useMemo(() => course?.lessons.find((l) => l.id === lessonId), [course, lessonId]);
  const progress = useMemo(() => (user ? getProgress(user.id, courseId) : []), [user, courseId]);

  useEffect(() => {
    setIsCompleted(progress.includes(lessonId));
  }, [progress, lessonId]);

  if (!user || !course || !lesson) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-600">Loading lesson...</p>
      </div>
    );
  }

  const lessonIndex = course.lessons.findIndex((l) => l.id === lessonId);
  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null;

  const handleComplete = () => {
    const newProgress = isCompleted ? progress.filter((id) => id !== lessonId) : [...progress, lessonId];
    saveProgress(user.id, courseId, newProgress);
    setIsCompleted(!isCompleted);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Header breadcrumb */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Link href={`/courses/${courseId}`} className="text-sm font-medium text-llm-blue hover:underline">
          ← Back to {course.title}
        </Link>
      </motion.div>

      {/* Lesson header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span>Lesson {lessonIndex + 1}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {lesson.duration}
          </div>
        </div>
        <h1 className="font-display text-3xl font-bold text-llm-ink">{lesson.title}</h1>
        <p className="mt-2 text-lg text-slate-600">{lesson.description}</p>
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 rounded-2xl border border-llm-blue-pale bg-white p-8 shadow-sm"
      >
        <div className="prose prose-slate max-w-none space-y-4 text-slate-700">
          {lesson.content.split("\n\n").map((para, i) => (
            <p key={i} className="leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        {/* Key Points */}
        <div className="mt-8 rounded-xl border-l-4 border-llm-blue bg-llm-blue-pale/40 p-4">
          <h3 className="font-semibold text-llm-ink">Key Takeaways</h3>
          <ul className="mt-3 space-y-2">
            {lesson.keyPoints.map((point, i) => (
              <li key={i} className="text-sm text-slate-700">
                ✓ {point}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Completion action */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8 rounded-2xl border border-llm-blue-pale bg-llm-blue-pale/30 p-6"
      >
        <button
          onClick={handleComplete}
          className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all ${
            isCompleted
              ? "bg-emerald-500 text-white hover:bg-emerald-600"
              : "bg-llm-blue text-white hover:bg-blue-600"
          }`}
        >
          <CheckCircle2 className="h-5 w-5" />
          {isCompleted ? "✓ Lesson Completed" : "Mark Lesson Complete"}
        </button>
        <p className="mt-2 text-xs text-slate-600">
          {isCompleted ? "Great job! You can move on to the next lesson." : "Click when you've finished reading this lesson."}
        </p>
      </motion.div>

      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid gap-4 sm:grid-cols-2"
      >
        {prevLesson ? (
          <Link href={`/courses/${courseId}/lesson/${prevLesson.id}`}>
            <button className="group w-full rounded-xl border-2 border-slate-200 p-4 text-left hover:border-llm-blue hover:bg-llm-blue-pale/20">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 group-hover:text-llm-blue">
                <ChevronLeft className="h-4 w-4" />
                Previous Lesson
              </div>
              <p className="mt-1 text-sm text-slate-500">{prevLesson.title}</p>
            </button>
          </Link>
        ) : (
          <Link href={`/courses/${courseId}`}>
            <button className="group w-full rounded-xl border-2 border-slate-200 p-4 text-left hover:border-llm-blue hover:bg-llm-blue-pale/20">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 group-hover:text-llm-blue">
                <ChevronLeft className="h-4 w-4" />
                Back to Course
              </div>
            </button>
          </Link>
        )}

        {nextLesson ? (
          <Link href={`/courses/${courseId}/lesson/${nextLesson.id}`}>
            <button className="group w-full rounded-xl border-2 border-slate-200 p-4 text-right hover:border-llm-blue hover:bg-llm-blue-pale/20">
              <div className="flex items-center justify-end gap-2 text-sm font-semibold text-slate-600 group-hover:text-llm-blue">
                Next Lesson
                <ChevronRight className="h-4 w-4" />
              </div>
              <p className="mt-1 text-sm text-slate-500">{nextLesson.title}</p>
            </button>
          </Link>
        ) : (
          <Link href={`/courses/${courseId}`}>
            <button className="group w-full rounded-xl border-2 border-emerald-200 bg-emerald-50 p-4 text-right hover:border-emerald-500 hover:bg-emerald-100">
              <div className="flex items-center justify-end gap-2 text-sm font-semibold text-emerald-700">
                All Done! View Course
                <ChevronRight className="h-4 w-4" />
              </div>
            </button>
          </Link>
        )}
      </motion.div>
    </div>
  );
}
