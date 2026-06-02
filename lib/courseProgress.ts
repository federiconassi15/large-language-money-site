export const PROGRESS_KEY = "llm_course_progress_v1";

export type ProgressMap = Record<string, string[]>; // courseId -> lessonId[] completed

export function readProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as ProgressMap;
  } catch {
    return {};
  }
}

export function saveProgress(map: ProgressMap) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  } catch {}
}

export function isLessonCompleted(courseId: string, lessonId: string): boolean {
  const map = readProgress();
  const list = map[courseId] ?? [];
  return list.includes(lessonId);
}

export function toggleLessonCompletion(courseId: string, lessonId: string): boolean {
  const map = readProgress();
  const list = new Set(map[courseId] ?? []);
  if (list.has(lessonId)) {
    list.delete(lessonId);
  } else {
    list.add(lessonId);
  }
  map[courseId] = Array.from(list);
  saveProgress(map);
  return list.has(lessonId);
}

export function getCompletedCount(courseId: string): number {
  const map = readProgress();
  return (map[courseId] ?? []).length;
}

export function clearProgress() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PROGRESS_KEY);
}
