/** The SM-2 spaced-repetition schedule, with dates as local YYYY-MM-DD strings. */

export type Grade = "again" | "hard" | "good" | "easy";

export interface CardState {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  dueOn: string;
}

const QUALITY: Record<Grade, number> = { again: 1, hard: 3, good: 4, easy: 5 };

export const newCard = (today: string): CardState => ({
  easeFactor: 2.5,
  intervalDays: 0,
  repetitions: 0,
  lapses: 0,
  dueOn: today,
});

export function localDay(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Calendar arithmetic in UTC, so daylight-saving changes cannot shift a day. */
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

export function review(state: CardState, grade: Grade, today: string): CardState {
  const q = QUALITY[grade];
  const ease = state.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  const easeFactor = Math.max(1.3, Math.round(ease * 100) / 100);

  if (q < 3) {
    return {
      easeFactor,
      intervalDays: 1,
      repetitions: 0,
      lapses: state.lapses + 1,
      dueOn: addDays(today, 1),
    };
  }
  const repetitions = state.repetitions + 1;
  const intervalDays =
    repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.round(state.intervalDays * easeFactor);
  return {
    easeFactor,
    intervalDays,
    repetitions,
    lapses: state.lapses,
    dueOn: addDays(today, intervalDays),
  };
}

/** Consecutive days ending today, or yesterday if today has not been kept yet. */
export function streak(days: Iterable<string>, today: string): number {
  const set = new Set(days);
  let day = set.has(today) ? today : addDays(today, -1);
  let count = 0;
  while (set.has(day)) {
    count += 1;
    day = addDays(day, -1);
  }
  return count;
}
