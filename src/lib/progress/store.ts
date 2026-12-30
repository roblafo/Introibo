/**
 * The learner's progress, for guests and for signed-in users.
 *
 * Guests are kept in localStorage. Signed-in learners are kept in Supabase, with
 * unsent changes held in a small queue in the browser so that nothing is lost if
 * the connection drops. Signing in adds the guest's progress to the account.
 */
import type { User } from "@supabase/supabase-js";
import type { TrainerMode } from "@/data/trainer";
import { getSupabase } from "@/lib/supabase/client";
import { localDay, newCard, review, type Grade } from "@/lib/sm2";
import { eraseProgress, loadProgress, saveOperations } from "./remote";
import { applyOperation, emptyState, mergeGuest } from "./state";
import type { Operation, PracticeKind, ProgressState } from "./types";

export interface Account {
  id: string;
  email: string;
  name: string;
}

export interface Snapshot {
  /** False until we know who is here and have their progress. */
  ready: boolean;
  account: Account | null;
  progress: ProgressState;
  save: "saved" | "saving" | "failed";
  /** The account's progress could not be read. */
  loadFailed: boolean;
  /** Set once, after a guest's progress has been added to an account. */
  merged: boolean;
}

const GUEST_KEY = "introibo.guest.v1";
const queueKey = (userId: string) => `introibo.queue.v1.${userId}`;

const initial: Snapshot = {
  ready: false,
  account: null,
  progress: emptyState(),
  save: "saved",
  loadFailed: false,
  merged: false,
};

let snapshot: Snapshot = initial;
let queue: Operation[] = [];
let flushing = false;
let started = false;
/** Rises with every sign-in or sign-out, so late answers for the last user are ignored. */
let session = 0;
const listeners = new Set<() => void>();

function update(patch: Partial<Snapshot>) {
  snapshot = { ...snapshot, ...patch };
  for (const listener of listeners) listener();
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function readQueue(userId: string): Operation[] {
  return readJson<{ ops: Operation[] }>(queueKey(userId), { ops: [] }).ops;
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is full or blocked. Progress still works until the page closes.
  }
}

function removeKey(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nothing to do.
  }
}

async function flush(): Promise<void> {
  const db = getSupabase();
  const account = snapshot.account;
  if (!db || !account || !snapshot.ready || flushing || queue.length === 0) return;
  flushing = true;
  const mine = session;
  const batch = queue;
  update({ save: "saving" });
  try {
    await saveOperations(db, account.id, batch);
    if (mine === session) {
      queue = queue.slice(batch.length);
      writeJson(queueKey(account.id), { ops: queue });
      update({ save: "saved" });
    }
  } catch {
    if (mine === session) update({ save: "failed" });
  } finally {
    flushing = false;
  }
  if (snapshot.save !== "failed" && queue.length > 0) void flush();
}

function commit(...ops: Operation[]) {
  const progress = ops.reduce(applyOperation, snapshot.progress);
  update({ progress });
  if (snapshot.account) {
    queue = [...queue, ...ops];
    writeJson(queueKey(snapshot.account.id), { ops: queue });
    void flush();
  } else {
    writeJson(GUEST_KEY, progress);
  }
}

function toAccount(user: User): Account {
  const meta = user.user_metadata as { full_name?: string; name?: string };
  return { id: user.id, email: user.email ?? "", name: meta.full_name ?? meta.name ?? "" };
}

function becomeGuest() {
  session += 1;
  queue = [];
  update({ ...initial, ready: true, progress: readJson(GUEST_KEY, emptyState()) });
}

async function becomeUser(user: User): Promise<void> {
  const db = getSupabase();
  if (!db) return;
  session += 1;
  const mine = session;
  const account = toAccount(user);
  update({ ...initial, account });
  queue = readQueue(account.id);
  try {
    const remote = await loadProgress(db);
    if (mine !== session) return;
    const known = queue.reduce(applyOperation, remote);
    const guestOps = mergeGuest(readJson(GUEST_KEY, emptyState()), known);
    queue = [...queue, ...guestOps];
    writeJson(queueKey(account.id), { ops: queue });
    removeKey(GUEST_KEY);
    update({
      ready: true,
      progress: guestOps.reduce(applyOperation, known),
      merged: guestOps.length > 0,
    });
    void flush();
  } catch {
    if (mine === session) update({ loadFailed: true });
  }
}

/** Called once, when the app first loads in the browser. */
export function startProgress() {
  if (started) return;
  started = true;
  window.addEventListener("online", () => void flush());
  const db = getSupabase();
  if (!db) {
    becomeGuest();
    return;
  }
  db.auth.onAuthStateChange((_event, current) => {
    const user = current?.user;
    if (user ? user.id === snapshot.account?.id : snapshot.ready && !snapshot.account) return;
    // Supabase must finish its own work before it is called again.
    setTimeout(() => (user ? void becomeUser(user) : becomeGuest()), 0);
  });
}

export const progressStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot: () => snapshot,
  getServerSnapshot: () => initial,
};

const today = (kind: PracticeKind): Operation => ({ type: "day", day: localDay(), kind });

export function completeLesson(slug: string, correct: number, total: number) {
  const record = { completedAt: new Date().toISOString(), correct, total };
  commit({ type: "lesson", slug, record }, today("lesson"));
}

export function reviewCard(id: string, grade: Grade) {
  const day = localDay();
  const before = snapshot.progress.cards[id] ?? newCard(day);
  const { easeFactor, intervalDays, repetitions, lapses, dueOn } = review(before, grade, day);
  const record = {
    easeFactor,
    intervalDays,
    repetitions,
    lapses,
    dueOn,
    reviewedAt: new Date().toISOString(),
  };
  commit({ type: "card", id, record }, today("flashcards"));
}

export function recordQuiz(mode: TrainerMode, correct: number, total: number, bestStreak: number) {
  const record = {
    id: crypto.randomUUID(),
    mode,
    correct,
    total,
    bestStreak,
    at: new Date().toISOString(),
  };
  commit({ type: "quiz", record }, today("quiz"));
}

export function recordPronunciation(phrase: string, score: number) {
  const record = { id: crypto.randomUUID(), phrase, score, at: new Date().toISOString() };
  commit({ type: "pronunciation", record }, today("pronunciation"));
}

export const retrySave = () => void flush();
export const dismissMerged = () => update({ merged: false });

export async function retryLoad() {
  const user = (await getSupabase()?.auth.getSession())?.data.session?.user;
  if (user) await becomeUser(user);
  else becomeGuest();
}

export async function signOut() {
  await getSupabase()?.auth.signOut({ scope: "local" });
}

export async function eraseEverything(): Promise<void> {
  const db = getSupabase();
  if (snapshot.account && db) {
    await eraseProgress(db, snapshot.account.id);
    queue = [];
    removeKey(queueKey(snapshot.account.id));
  } else {
    removeKey(GUEST_KEY);
  }
  update({ progress: emptyState(), save: "saved" });
}
