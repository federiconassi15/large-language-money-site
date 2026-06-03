"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { QuizQuestion } from "@/lib/courses-data";

interface QuizCardProps {
  question: QuizQuestion;
  onComplete: (correct: boolean) => void;
}

export function QuizCard({ question, onComplete }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    if (question.type === "multiple-choice") {
      const option = (question.options || []).find((o) => o.id === selectedAnswer);
      const correct = option?.isCorrect || false;
      setIsCorrect(correct);
      setSubmitted(true);
      onComplete(correct);
    } else if (question.type === "true-false") {
      const correct = selectedAnswer === question.correctAnswer;
      setIsCorrect(correct);
      setSubmitted(true);
      onComplete(correct);
    } else if (question.type === "short-answer") {
      setSubmitted(true);
      onComplete(true);
    }
  };

  const isAnswered = selectedAnswer !== null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-lg border border-gray-200 bg-white p-6"
    >
      {/* Question */}
      <h3 className="mb-6 text-lg font-semibold text-gray-900">{question.question}</h3>

      {/* Multiple Choice */}
      {question.type === "multiple-choice" && (
        <div className="space-y-3 mb-6">
          {question.options?.map((option) => (
            <motion.button
              key={option.id}
              onClick={() => !submitted && setSelectedAnswer(option.id)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
                selectedAnswer === option.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              } ${
                submitted && option.isCorrect
                  ? "border-green-500 bg-green-50"
                  : submitted &&
                    selectedAnswer === option.id &&
                    !option.isCorrect
                  ? "border-red-500 bg-red-50"
                  : ""
              }`}
              disabled={submitted}
            >
              <p className="font-medium text-gray-900">{option.text}</p>
            </motion.button>
          ))}
        </div>
      )}

      {/* True/False */}
      {question.type === "true-false" && (
        <div className="flex gap-4 mb-6">
          {["true", "false"].map((answer) => (
            <motion.button
              key={answer}
              onClick={() => !submitted && setSelectedAnswer(answer)}
              className={`flex-1 p-4 rounded-lg border-2 font-medium transition-colors ${
                selectedAnswer === answer
                  ? "border-blue-500 bg-blue-50 text-blue-900"
                  : "border-gray-200 bg-white text-gray-900 hover:border-gray-300"
              } ${
                submitted && answer === question.correctAnswer
                  ? "border-green-500 bg-green-50 text-green-900"
                  : submitted &&
                    selectedAnswer === answer &&
                    answer !== question.correctAnswer
                  ? "border-red-500 bg-red-50 text-red-900"
                  : ""
              }`}
              disabled={submitted}
            >
              {answer.charAt(0).toUpperCase() + answer.slice(1)}
            </motion.button>
          ))}
        </div>
      )}

      {/* Short Answer */}
      {question.type === "short-answer" && (
        <div className="mb-6">
          <p className="text-sm text-gray-600 italic">
            Write your answer and click submit. (No automatic grading)
          </p>
        </div>
      )}

      {/* Feedback */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`mb-6 p-4 rounded-lg ${
            isCorrect
              ? "bg-green-50 border border-green-200"
              : "bg-red-50 border border-red-200"
          }`}
        >
          <p
            className={`font-medium mb-2 ${
              isCorrect ? "text-green-900" : "text-red-900"
            }`}
          >
            {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
          </p>
          <p className={`text-sm ${isCorrect ? "text-green-800" : "text-red-800"}`}>
            {question.explanation}
          </p>
        </motion.div>
      )}

      {/* Submit Button */}
      {!submitted && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          disabled={!isAnswered}
          className="w-full py-2 px-4 rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Submit Answer
        </motion.button>
      )}
    </motion.div>
  );
}
