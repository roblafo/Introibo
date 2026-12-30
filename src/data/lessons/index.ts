import type { Lesson, Unit } from "./types";
import { unit1 } from "./unit1";
import { unit2 } from "./unit2";
import { unit3 } from "./unit3";
import { unit4 } from "./unit4";
import { unit5 } from "./unit5";

export type { Block, Example, Exercise, Lesson, Unit } from "./types";

export const UNITS: Unit[] = [unit1, unit2, unit3, unit4, unit5];
export const LESSONS: Lesson[] = UNITS.flatMap((u) => u.lessons);

export interface LessonPlace {
  lesson: Lesson;
  unit: Unit;
  unitNumber: number;
  previous?: Lesson;
  next?: Lesson;
}

export function findLesson(slug: string): LessonPlace | undefined {
  const index = LESSONS.findIndex((l) => l.slug === slug);
  if (index < 0) return undefined;
  const unitIndex = UNITS.findIndex((u) => u.lessons.some((l) => l.slug === slug));
  return {
    lesson: LESSONS[index],
    unit: UNITS[unitIndex],
    unitNumber: unitIndex + 1,
    previous: LESSONS[index - 1],
    next: LESSONS[index + 1],
  };
}
