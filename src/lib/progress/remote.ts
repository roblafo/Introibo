import type { PostgrestError, SupabaseClient } from "@supabase/supabase-js";
import { RECENT, emptyState } from "./state";
import type { Operation, ProgressState } from "./types";

const PAGE = 1000;

/** Supabase returns at most 1,000 rows a request, and a long streak has more. */
async function allDays(db: SupabaseClient): Promise<{ day: string; kind: string }[]> {
  const rows: { day: string; kind: string }[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db
      .from("practice_days")
      .select("day, kind")
      .order("day", { ascending: false })
      .order("kind")
      .range(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE) return rows;
  }
}

export async function loadProgress(db: SupabaseClient): Promise<ProgressState> {
  const [lessons, cards, quizzes, pronunciations, days] = await Promise.all([
    db.from("lesson_progress").select("lesson_slug, completed_at, exercise_correct, exercise_total"),
    db
      .from("flashcard_progress")
      .select("card_id, ease_factor, interval_days, repetitions, lapses, due_on, last_reviewed_at"),
    db
      .from("quiz_attempts")
      .select("id, mode, correct, total, best_streak, created_at")
      .order("created_at", { ascending: false })
      .limit(RECENT),
    db
      .from("pronunciation_attempts")
      .select("id, phrase, score, created_at")
      .order("created_at", { ascending: false })
      .limit(RECENT),
    allDays(db),
  ]);
  const failed = [lessons, cards, quizzes, pronunciations].find((r) => r.error);
  if (failed?.error) throw failed.error;

  const state = emptyState();
  for (const r of lessons.data ?? []) {
    state.lessons[r.lesson_slug] = {
      completedAt: r.completed_at,
      correct: r.exercise_correct,
      total: r.exercise_total,
    };
  }
  for (const r of cards.data ?? []) {
    state.cards[r.card_id] = {
      easeFactor: Number(r.ease_factor),
      intervalDays: r.interval_days,
      repetitions: r.repetitions,
      lapses: r.lapses,
      dueOn: r.due_on,
      reviewedAt: r.last_reviewed_at,
    };
  }
  state.quizzes = (quizzes.data ?? []).map((r) => ({
    id: r.id,
    mode: r.mode,
    correct: r.correct,
    total: r.total,
    bestStreak: r.best_streak,
    at: r.created_at,
  }));
  state.pronunciations = (pronunciations.data ?? []).map((r) => ({
    id: r.id,
    phrase: r.phrase,
    score: r.score,
    at: r.created_at,
  }));
  state.days = days.map((r) => `${r.day}|${r.kind}`);
  return state;
}

/** Later operations on the same lesson or card replace earlier ones. */
function latest<T>(items: [string, T][]): T[] {
  return [...new Map(items).values()];
}

/** The database refused the data itself, so sending it again cannot help. */
const isRejected = (e: PostgrestError) => /^(22|23)/.test(e.code ?? "");

export async function saveOperations(
  db: SupabaseClient,
  userId: string,
  ops: Operation[],
): Promise<void> {
  const lessons: [string, object][] = [];
  const cards: [string, object][] = [];
  const quizzes: object[] = [];
  const pronunciations: object[] = [];
  const days: object[] = [];
  for (const op of ops) {
    if (op.type === "lesson") {
      lessons.push([
        op.slug,
        {
          user_id: userId,
          lesson_slug: op.slug,
          completed_at: op.record.completedAt,
          exercise_correct: op.record.correct,
          exercise_total: op.record.total,
        },
      ]);
    } else if (op.type === "card") {
      cards.push([
        op.id,
        {
          user_id: userId,
          card_id: op.id,
          ease_factor: op.record.easeFactor,
          interval_days: op.record.intervalDays,
          repetitions: op.record.repetitions,
          lapses: op.record.lapses,
          due_on: op.record.dueOn,
          last_reviewed_at: op.record.reviewedAt,
        },
      ]);
    } else if (op.type === "quiz") {
      const { id, mode, correct, total, bestStreak, at } = op.record;
      quizzes.push({ id, user_id: userId, mode, correct, total, best_streak: bestStreak, created_at: at });
    } else if (op.type === "pronunciation") {
      const { id, phrase, score, at } = op.record;
      pronunciations.push({ id, user_id: userId, phrase, score, created_at: at });
    } else {
      days.push({ user_id: userId, day: op.day, kind: op.kind });
    }
  }

  const writes = [
    { table: "lesson_progress", rows: latest(lessons), onConflict: "user_id,lesson_slug", ignoreDuplicates: false },
    { table: "flashcard_progress", rows: latest(cards), onConflict: "user_id,card_id", ignoreDuplicates: false },
    { table: "quiz_attempts", rows: quizzes, onConflict: "id", ignoreDuplicates: true },
    { table: "pronunciation_attempts", rows: pronunciations, onConflict: "id", ignoreDuplicates: true },
    { table: "practice_days", rows: days, onConflict: "user_id,day,kind", ignoreDuplicates: true },
  ];
  for (const { table, rows, onConflict, ignoreDuplicates } of writes) {
    if (rows.length === 0) continue;
    const { error } = await db.from(table).upsert(rows, { onConflict, ignoreDuplicates });
    if (!error) continue;
    if (!isRejected(error)) throw error;
    console.error(`Introibo: ${table} refused a row and it was dropped.`, error.message);
  }
}

const TABLES = [
  "lesson_progress",
  "flashcard_progress",
  "quiz_attempts",
  "pronunciation_attempts",
  "practice_days",
];

export async function eraseProgress(db: SupabaseClient, userId: string): Promise<void> {
  for (const table of TABLES) {
    const { error } = await db.from(table).delete().eq("user_id", userId);
    if (error) throw error;
  }
}
