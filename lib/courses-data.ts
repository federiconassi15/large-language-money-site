// Quiz types and course data structure
export type QuizQuestionType = "multiple-choice" | "true-false" | "short-answer";

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  question: string;
  options?: QuizOption[];
  correctAnswer?: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: number; // minutes
  description: string;
  content: string;
  sections: LessonSection[];
  exercises: Exercise[];
  keyTerms: KeyTerm[];
  quiz: QuizQuestion[];
  keyTakeaways: string[];
}

export interface LessonSection {
  heading: string;
  content: string;
  examples?: string[];
}

export interface Exercise {
  title: string;
  description: string;
  instructions: string[];
}

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface Course {
  id: string;
  title: string;
  ageGroup: string; // "8-13", "14-18", "19+"
  shortDescription: string;
  fullDescription: string;
  featured: boolean;
  icon: string;
  lessons: Lesson[];
}

export type AgeGroup = "8-13" | "14-18" | "19+";

export interface UserCourseProgress {
  courseId: string;
  completedLessonIds: string[];
  lastAccessedAt: string;
  certificateEarned: boolean;
}

// Progress tracking functions
export function getCourseProgress(userId: string, courseId: string): string[] {
  if (typeof window === "undefined") return [];
  const key = `course_progress_${userId}_${courseId}`;
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : [];
}

export function saveCourseProgress(userId: string, courseId: string, lessonIds: string[]): void {
  if (typeof window === "undefined") return;
  const key = `course_progress_${userId}_${courseId}`;
  localStorage.setItem(key, JSON.stringify(lessonIds));
}

export function toggleLessonCompletion(userId: string, courseId: string, lessonId: string): string[] {
  const progress = getCourseProgress(userId, courseId);
  const updated = progress.includes(lessonId)
    ? progress.filter((id) => id !== lessonId)
    : [...progress, lessonId];
  saveCourseProgress(userId, courseId, updated);
  return updated;
}

export function isCourseCertificateEarned(userId: string, courseId: string, course: Course): boolean {
  const progress = getCourseProgress(userId, courseId);
  return progress.length === course.lessons.length && course.lessons.length > 0;
}

export function getCourseById(courses: Course[], id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getLessonById(course: Course, id: string): Lesson | undefined {
  return course.lessons.find((l) => l.id === id);
}

export function getAgeGroupLabel(ageGroup: AgeGroup): string {
  const labels: Record<AgeGroup, string> = {
    "8-13": "Ages 8–13",
    "14-18": "Ages 14–18",
    "19+": "Ages 19+",
  };
  return labels[ageGroup];
}
