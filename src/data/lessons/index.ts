import type { Lesson, Unit } from "./types";
import { module1 } from "./module01";
import { module2 } from "./module02";
import { module3 } from "./module03";
import { module4 } from "./module04";
import { module5 } from "./module05";
import { module6 } from "./module06";
import { module7 } from "./module07";
import { module8 } from "./module08";
import { module9 } from "./module09";
import { module10 } from "./module10";
import { module11 } from "./module11";
import { module12 } from "./module12";

export type { Block, Example, Exercise, Lesson, Unit } from "./types";

export const UNITS: Unit[] = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
  module11,
  module12,
];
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
