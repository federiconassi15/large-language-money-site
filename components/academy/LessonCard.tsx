"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Lesson } from "@/lib/courses-data";

interface LessonCardProps {
  courseId: string;
  lesson: Lesson;
  lessonNumber: number;
  isCompleted: boolean;
}

export function LessonCard({
  courseId,
  lesson,
  lessonNumber,
  isCompleted,
}: LessonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
      className="group"
    >
      <Link href={`/courses/${courseId}/lesson/${lesson.id}`}>
        <div className="rounded-lg border border-gray-200 bg-white p-4 transition-all hover:border-blue-300 hover:shadow-md">
          <div className="flex items-start justify-between gap-4">
            {/* Lesson Number and Title */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                  {lessonNumber}
                </span>
                <h3 className="font-semibold text-gray-900 truncate">{lesson.title}</h3>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2">{lesson.description}</p>

              {/* Duration and Completion Status */}
              <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                <span>⏱️ {lesson.duration} min</span>
                {isCompleted && <span className="text-green-600 font-medium">✓ Completed</span>}
              </div>
            </div>

            {/* Completion Checkmark */}
            {isCompleted && (
              <div className="flex-shrink-0 text-2xl text-green-500">✓</div>
            )}
          </div>

          {/* Arrow Indicator */}
          <div className="mt-3 text-blue-400 group-hover:translate-x-1 transition-transform">
            →
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
