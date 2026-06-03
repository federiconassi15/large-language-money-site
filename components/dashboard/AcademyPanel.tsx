"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { ACADEMY_COURSES } from "@/lib/courses-content";
import { getCourseProgress, isCourseCertificateEarned } from "@/lib/courses-data";
import Link from "next/link";
import { motion } from "framer-motion";

export function AcademyPanel() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">Student Academy</h1>
      <p className="mt-2 text-gray-600">
        Earn certificates by completing financial education courses
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        {ACADEMY_COURSES.map((course, i) => {
          const completedLessons = getCourseProgress(user.id, course.id);
          const progress = (completedLessons.length / course.lessons.length) * 100;
          const isCertificateEarned = isCourseCertificateEarned(user.id, course.id, course);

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
                  className="group cursor-pointer rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="mb-4 text-4xl">{course.icon}</div>
                  <div className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    Ages {course.ageGroup}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">{course.shortDescription}</p>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Progress</span>
                      <span className="font-semibold">
                        {completedLessons.length}/{course.lessons.length}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full rounded-full bg-blue-500"
                      />
                    </div>
                  </div>

                  {isCertificateEarned && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="mt-3 flex items-center gap-1 rounded-lg bg-yellow-50 px-3 py-2 text-xs font-semibold text-yellow-700"
                    >
                      🏆 Certificate Earned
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
        className="mt-8 rounded-lg border border-gray-200 bg-blue-50 p-6"
      >
        <h3 className="font-semibold text-gray-900">How It Works</h3>
        <ul className="mt-3 space-y-2 text-sm text-gray-700">
          <li>✓ Choose a course that matches your age and interests</li>
          <li>✓ Read each lesson carefully and complete quizzes</li>
          <li>✓ Click &quot;Mark Lesson Complete&quot; when finished</li>
          <li>✓ Earn a certificate when you complete all lessons</li>
          <li>✓ Your progress is saved automatically</li>
        </ul>
      </motion.div>
    </div>
  );
}
