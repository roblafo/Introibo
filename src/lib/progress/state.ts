import type { Operation, PracticeKind, ProgressState } from "./types";

export const RECENT = 30;

export const emptyState = (): ProgressState => ({
  lessons: {},
  cards: {},
  quizzes: [],
  pronunciations: [],
  days: [],
});

const newestFirst = <T extends { id: string; at: string }>(list: T[], item: T): T[] =>
  [item, ...list.filter((x) => x.id !== item.id)]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, RECENT);

export function applyOperation(state: ProgressState, op: Operation): ProgressState {
  switch (op.type) {
    case "lesson":
      return { ...state, lessons: { ...state.lessons, [op.slug]: op.record } };
    case "card":
      return { ...state, cards: { ...state.cards, [op.id]: op.record } };
    case "quiz":
      return { ...state, quizzes: newestFirst(state.quizzes, op.record) };
    case "pronunciation":
      return { ...state, pronunciations: newestFirst(state.pronunciations, op.record) };
    case "day": {
      const key = `${op.day}|${op.kind}`;
      return state.days.includes(key) ? state : { ...state, days: [...state.days, key] };
    }
  }
}

/** Days with practice of one kind, or of any kind. */
export function practiceDays(state: ProgressState, kind?: PracticeKind): string[] {
  return state.days
    .map((d) => d.split("|"))
    .filter(([, k]) => !kind || k === kind)
    .map(([day]) => day);
}

/**
 * What a guest's progress adds to an account. The account wins wherever it
 * already has the lesson, or has reviewed the card more recently.
 */
export function mergeGuest(guest: ProgressState, account: ProgressState): Operation[] {
  const ops: Operation[] = [];
  for (const [slug, record] of Object.entries(guest.lessons)) {
    if (!account.lessons[slug]) ops.push({ type: "lesson", slug, record });
  }
  for (const [id, record] of Object.entries(guest.cards)) {
    const theirs = account.cards[id];
    if (!theirs || theirs.reviewedAt < record.reviewedAt) ops.push({ type: "card", id, record });
  }
  for (const record of guest.quizzes) ops.push({ type: "quiz", record });
  for (const record of guest.pronunciations) ops.push({ type: "pronunciation", record });
  for (const key of guest.days) {
    const [day, kind] = key.split("|");
    if (!account.days.includes(key)) ops.push({ type: "day", day, kind: kind as PracticeKind });
  }
  return ops;
}
