"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { CourseCard } from "@/components/academy/CourseCard";
import { ACADEMY_COURSES } from "@/lib/courses-content";
import { getCourseProgress, isCourseCertificateEarned } from "@/lib/courses-data";
import { motion } from "framer-motion";

export default function CoursesPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="text-center">
          <p className="text-xl text-gray-600">Please log in to view courses</p>
        </div>
      </div>
    );
  }

  // Get progress for each course
  const courseProgressData = ACADEMY_COURSES.map((course) => {
    const completedLessons = getCourseProgress(user.id, course.id);
    const progress = (completedLessons.length / course.lessons.length) * 100;
    const certificateEarned = isCourseCertificateEarned(user.id, course.id, course);
    return { course, progress, certificateEarned };
  });

  // Separate featured and other courses
  const featuredCourses = courseProgressData.filter((c) => c.course.featured);
  const otherCourses = courseProgressData.filter((c) => !c.course.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-b border-gray-200 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Financial Courses</h1>
          <p className="text-lg text-gray-600">
            Learn money management, investing, and wealth building from expert-created courses
          </p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Featured Courses */}
        {featuredCourses.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-16"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Featured Courses</h2>
              <p className="text-gray-600">Start with these recommended courses</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((item, idx) => (
                <motion.div
                  key={item.course.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * (idx + 1) }}
                >
                  <CourseCard
                    course={item.course}
                    progress={item.progress}
                    isCertificateEarned={item.certificateEarned}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* All Courses */}
        {otherCourses.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">All Courses</h2>
              <p className="text-gray-600">Explore all available financial courses</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCourses.map((item, idx) => (
                <motion.div
                  key={item.course.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.1 * (idx + 1 + featuredCourses.length),
                  }}
                >
                  <CourseCard
                    course={item.course}
                    progress={item.progress}
                    isCertificateEarned={item.certificateEarned}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* No courses available */}
        {ACADEMY_COURSES.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center py-16"
          >
            <p className="text-lg text-gray-600">No courses available yet</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
