"use client";

import { COURSES } from "@/lib/courses";
import { CourseCard } from "@/components/academy/CourseCard";

export default function CoursesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-llm-ink">Student Academy</h1>
        <p className="mt-2 text-slate-600">Structured courses to build financial skills — start with the course that fits your age.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {COURSES.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </div>
  );
}
