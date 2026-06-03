"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { LessonCard } from "@/components/academy/LessonCard";
import { ProgressBar } from "@/components/academy/ProgressBar";
import { CertificateBadge } from "@/components/academy/CertificateBadge";
import { ACADEMY_COURSES } from "@/lib/courses-content";
import { getCourseProgress, isCourseCertificateEarned } from "@/lib/courses-data";
import Link from "next/link";
import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";

export default function CourseDetailPage() {
  const { user } = useAuth();
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const course = useMemo(() => {
    return ACADEMY_COURSES.find((c) => c.id === courseId);
  }, [courseId]);

  const completedLessons = useMemo(() => {
    return user ? getCourseProgress(user.id, courseId) : [];
  }, [user, courseId]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="text-center">
          <p className="text-xl text-gray-600">Please log in to view this course</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="text-center">
          <p className="text-xl text-gray-600">Course not found</p>
          <Link href="/courses" className="text-blue-500 hover:underline mt-4 inline-block">
            ← Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const progress = (completedLessons.length / course.lessons.length) * 100;
  const isCertificateEarned = isCourseCertificateEarned(user.id, courseId, course);
  const nextLessonId =
    course.lessons[completedLessons.length]?.id ?? course.lessons[0]?.id;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-b border-gray-200 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <Link href="/courses" className="text-blue-500 hover:text-blue-700 font-medium text-sm mb-4 inline-block">
            ← Back to Courses
          </Link>

          <div className="flex items-start gap-4">
            <div className="text-5xl">{course.icon}</div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  Ages {course.ageGroup}
                </span>
                {isCertificateEarned && <CertificateBadge />}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{course.title}</h1>
              <p className="text-lg text-gray-600">{course.fullDescription}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mb-12 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Your Progress</h2>
            <p className="text-sm text-gray-600">
              {completedLessons.length} of {course.lessons.length} lessons completed
            </p>
          </div>
          <ProgressBar progress={progress} height="lg" />

          {isCertificateEarned && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="mt-4 p-4 rounded-lg bg-yellow-50 border border-yellow-200"
            >
              <p className="text-yellow-800 font-medium">
                🎉 Congratulations! You&apos;ve earned the certificate for this course!
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Lessons Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Lessons</h2>

          <div className="grid gap-4">
            {course.lessons.map((lesson, idx) => {
              const isCompleted = completedLessons.includes(lesson.id);
              return (
                <LessonCard
                  key={lesson.id}
                  courseId={courseId}
                  lesson={lesson}
                  lessonNumber={idx + 1}
                  isCompleted={isCompleted}
                />
              );
            })}
          </div>
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="mt-12"
        >
          {!isCertificateEarned && completedLessons.length < course.lessons.length && (
            <button
              onClick={() => router.push(`/courses/${courseId}/lesson/${nextLessonId}`)}
              className="w-full py-3 px-4 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors"
            >
              Continue Learning
            </button>
          )}

          {isCertificateEarned && (
            <button
              onClick={() => router.push("/courses")}
              className="w-full py-3 px-4 rounded-lg bg-yellow-500 text-white font-semibold hover:bg-yellow-600 transition-colors"
            >
              ← Return to Courses
            </button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
