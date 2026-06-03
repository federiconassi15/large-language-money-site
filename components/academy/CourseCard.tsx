"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ProgressBar } from "./ProgressBar";
import { CertificateBadge } from "./CertificateBadge";
import type { Course } from "@/lib/courses-data";

interface CourseCardProps {
  course: Course;
  progress: number; // 0-100
  isCertificateEarned: boolean;
}

export function CourseCard({ course, progress, isCertificateEarned }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link href={`/courses/${course.id}`}>
        <div className="relative h-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          {/* Header */}
          <div className="mb-4 flex items-start justify-between">
            <div className="text-4xl">{course.icon}</div>
            {isCertificateEarned && <CertificateBadge />}
          </div>

          {/* Title and Description */}
          <h3 className="mb-2 text-lg font-semibold text-gray-900">{course.title}</h3>
          <p className="mb-4 text-sm text-gray-600">{course.shortDescription}</p>

          {/* Age Group Badge */}
          <div className="mb-4 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            Ages {course.ageGroup}
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="mb-2 flex justify-between text-xs">
              <span className="text-gray-600">Progress</span>
              <span className="font-medium text-gray-900">{Math.round(progress)}%</span>
            </div>
            <ProgressBar progress={progress} />
          </div>

          {/* Lessons Count */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>📚</span>
            <span>{course.lessons.length} lessons</span>
          </div>

          {/* Featured Badge */}
          {course.featured && (
            <div className="absolute right-0 top-0 rounded-bl-lg rounded-tr-lg bg-blue-500 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
