"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { QuizCard } from "@/components/academy/QuizCard";
import { ACADEMY_COURSES } from "@/lib/courses-content";
import { getCourseProgress, toggleLessonCompletion } from "@/lib/courses-data";
import Link from "next/link";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useMemo, useState, useEffect } from "react";

export default function LessonPage() {
  const { user } = useAuth();
  const params = useParams();
  const courseId = params.id as string;
  const lessonId = params.lessonId as string;
  const [isCompleted, setIsCompleted] = useState(false);
  const [quizAnswersCorrect, setQuizAnswersCorrect] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);

  const course = useMemo(() => {
    return ACADEMY_COURSES.find((c) => c.id === courseId);
  }, [courseId]);

  const lesson = useMemo(() => {
    return course?.lessons.find((l) => l.id === lessonId);
  }, [course, lessonId]);

  const progress = useMemo(() => {
    return user ? getCourseProgress(user.id, courseId) : [];
  }, [user, courseId]);

  useEffect(() => {
    setIsCompleted(progress.includes(lessonId));
  }, [progress, lessonId]);

  if (!user || !course || !lesson) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <p className="text-gray-600">Loading lesson...</p>
      </div>
    );
  }

  const lessonIndex = course.lessons.findIndex((l) => l.id === lessonId);
  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null;

  const handleComplete = () => {
    if (user) {
      toggleLessonCompletion(user.id, courseId, lessonId);
      setIsCompleted(!isCompleted);
    }
  };

  const handleQuizAnswer = (correct: boolean) => {
    setQuizAnswersCorrect((prev) => prev + (correct ? 1 : 0));
    setQuizTotal((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-b border-gray-200 bg-white"
      >
        <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <Link href={`/courses/${courseId}`} className="text-blue-500 hover:text-blue-700 font-medium text-sm mb-4 inline-block">
            ← Back to {course.title}
          </Link>

          <div className="mt-4">
            <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
              <span>Lesson {lessonIndex + 1}</span>
              <span>•</span>
              <span>⏱️ {lesson.duration} min</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
            <p className="text-lg text-gray-600">{lesson.description}</p>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Lesson Content Sections */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="mb-12 rounded-lg border border-gray-200 bg-white p-8 shadow-sm prose prose-sm max-w-none"
        >
          {lesson.sections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + idx * 0.05 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.heading}</h2>
              <p className="text-gray-700 leading-relaxed mb-4">{section.content}</p>

              {section.examples && (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6 rounded">
                  <h4 className="font-semibold text-blue-900 mb-2">Examples:</h4>
                  <ul className="space-y-2">
                    {section.examples.map((example, i) => (
                      <li key={i} className="text-blue-800 text-sm">
                        • {example}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Key Terms */}
        {lesson.keyTerms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mb-12 rounded-lg border border-gray-200 bg-white p-8 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Terms</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lesson.keyTerms.map((term, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + idx * 0.05 }}
                  className="p-4 rounded-lg bg-blue-50 border border-blue-200"
                >
                  <h4 className="font-semibold text-blue-900 mb-1">{term.term}</h4>
                  <p className="text-sm text-blue-800">{term.definition}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Quiz Section */}
        {lesson.quiz.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.25 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quiz</h2>
            <div className="space-y-6">
              {lesson.quiz.map((question, idx) => (
                <QuizCard
                  key={question.id}
                  question={question}
                  onComplete={handleQuizAnswer}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Key Takeaways */}
        {lesson.keyTakeaways.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="mb-12 rounded-lg border-l-4 border-yellow-500 bg-yellow-50 p-8"
          >
            <h3 className="text-xl font-bold text-yellow-900 mb-4">Key Takeaways</h3>
            <ul className="space-y-2">
              {lesson.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="text-yellow-800 flex gap-2">
                  <span className="text-yellow-600 font-bold">•</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Completion Action */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.35 }}
          className="mb-12 rounded-lg border border-gray-200 bg-white p-8 shadow-sm text-center"
        >
          <button
            onClick={() => {
              handleComplete();
              setShowCompletion(true);
              setTimeout(() => setShowCompletion(false), 3000);
            }}
            className={`px-8 py-3 rounded-lg font-semibold transition-colors mb-2 ${
              isCompleted
                ? "bg-green-500 text-white hover:bg-green-600"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            {isCompleted ? "✓ Lesson Completed" : "Mark Lesson Complete"}
          </button>
          <p className="text-sm text-gray-600 mt-2">
            {isCompleted
              ? "Great job! You can move to the next lesson."
              : "Click when you've finished reading this lesson."}
          </p>

          {showCompletion && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 p-3 rounded-lg bg-green-50 text-green-800"
            >
              ✓ Lesson marked complete!
            </motion.div>
          )}
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {prevLesson ? (
            <Link href={`/courses/${courseId}/lesson/${prevLesson.id}`}>
              <button className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-left">
                <div className="text-sm font-semibold text-gray-600 hover:text-blue-600 mb-1">
                  ← Previous Lesson
                </div>
                <p className="text-xs text-gray-500">{prevLesson.title}</p>
              </button>
            </Link>
          ) : (
            <Link href={`/courses/${courseId}`}>
              <button className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-left">
                <div className="text-sm font-semibold text-gray-600 hover:text-blue-600">
                  ← Back to Course
                </div>
              </button>
            </Link>
          )}

          {nextLesson ? (
            <Link href={`/courses/${courseId}/lesson/${nextLesson.id}`}>
              <button className="w-full p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-right">
                <div className="text-sm font-semibold text-gray-600 hover:text-blue-600 mb-1">
                  Next Lesson →
                </div>
                <p className="text-xs text-gray-500">{nextLesson.title}</p>
              </button>
            </Link>
          ) : (
            <Link href={`/courses/${courseId}`}>
              <button className="w-full p-4 rounded-lg border-2 border-yellow-200 bg-yellow-50 hover:border-yellow-500 hover:bg-yellow-100 transition-all text-right">
                <div className="text-sm font-semibold text-yellow-700">
                  All Done! View Course →
                </div>
              </button>
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
}
