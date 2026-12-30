import type { TrainerMode } from "@/data/trainer";
import type { CardState } from "@/lib/sm2";

export type PracticeKind = "lesson" | "flashcards" | "quiz" | "pronunciation";

export interface LessonRecord {
  completedAt: string;
  correct: number;
  total: number;
}
export interface CardRecord extends CardState {
  reviewedAt: string;
}
export interface QuizRecord {
  id: string;
  mode: TrainerMode;
  correct: number;
  total: number;
  bestStreak: number;
  at: string;
}
export interface PronunciationRecord {
  id: string;
  phrase: string;
  score: number;
  at: string;
}

export interface ProgressState {
  lessons: Record<string, LessonRecord>;
  cards: Record<string, CardRecord>;
  /** Newest first, trimmed to the most recent. */
  quizzes: QuizRecord[];
  pronunciations: PronunciationRecord[];
  /** "2026-12-30|quiz", one entry per day and kind of practice. */
  days: string[];
}

/**
 * Every change is an operation. The same operations update the screen, are kept
 * in the browser for guests, and are sent to Supabase. Each can be applied twice
 * without harm, so a save that is retried never counts double.
 */
export type Operation =
  | { type: "lesson"; slug: string; record: LessonRecord }
  | { type: "card"; id: string; record: CardRecord }
  | { type: "quiz"; record: QuizRecord }
  | { type: "pronunciation"; record: PronunciationRecord }
  | { type: "day"; day: string; kind: PracticeKind };
