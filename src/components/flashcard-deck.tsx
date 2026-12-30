"use client";

import { useEffect, useMemo, useState } from "react";
import { FLASHCARDS, THEMES, type Flashcard } from "@/data/flashcards";
import { respellPhrase } from "@/lib/latin/phonetics";
import { reviewCard } from "@/lib/progress/store";
import type { ProgressState } from "@/lib/progress/types";
import { useProgress } from "@/lib/progress/use-progress";
import { addDays, localDay, newCard, review, type Grade } from "@/lib/sm2";
import { ListenButton, VoiceNotice } from "./listen-button";
import { SavePrompt } from "./save-prompt";

const NEW_PER_SESSION = 10;
const GRADES: { grade: Grade; label: string; hint: string }[] = [
  { grade: "again", label: "Again", hint: "Did not know it" },
  { grade: "hard", label: "Hard", hint: "Only just" },
  { grade: "good", label: "Good", hint: "Knew it" },
  { grade: "easy", label: "Easy", hint: "At once" },
];
const PARTS_OF_SPEECH = [...new Set(FLASHCARDS.map((c) => c.pos))].sort();

const isDue = (p: ProgressState, id: string, day: string) => {
  const card = p.cards[id];
  return !!card && card.dueOn <= day;
};

function waiting(days: number) {
  if (days <= 1) return "tomorrow";
  if (days < 45) return `in ${days} days`;
  return `in ${Math.round(days / 30)} months`;
}

const dayName = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${day}T12:00`).toLocaleDateString(undefined, options);

/** The headword alone, for sounding out: "grátia, -æ" gives "grátia". */
const headword = (head: string) =>
  head.startsWith("a, ab") ? "ab" : head.startsWith("e, ex") ? "ex" : head.split(/[,\s(]/)[0];

interface Session {
  queue: Flashcard[];
  /** Cards missed this session. They come back, but are not graded twice. */
  missed: Set<string>;
  total: number;
}

export function FlashcardDeck() {
  const { ready, progress } = useProgress();
  const [theme, setTheme] = useState("all");
  const [pos, setPos] = useState("all");
  const [session, setSession] = useState<Session | null>(null);
  const [flipped, setFlipped] = useState(false);

  const chosen = useMemo(
    () =>
      FLASHCARDS.filter(
        (c) => (theme === "all" || c.theme === theme) && (pos === "all" || c.pos === pos),
      ),
    [theme, pos],
  );

  const card = session?.queue[0];

  const grade = (g: Grade) => {
    if (!session || !card) return;
    const again = g === "again";
    if (!session.missed.has(card.id)) reviewCard(card.id, g);
    const rest = session.queue.slice(1);
    setSession({
      ...session,
      queue: again ? [...rest, card] : rest,
      missed: again ? new Set(session.missed).add(card.id) : session.missed,
    });
    setFlipped(false);
  };

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || target.closest("input, select, a")) return;
      if (!flipped && (e.key === " " || e.key === "Enter") && !target.closest("button")) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped && /^[1-4]$/.test(e.key)) {
        grade(GRADES[Number(e.key) - 1].grade);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!ready) return <p className="mt-10 text-faded">Opening your cards…</p>;

  const today = localDay();
  const due = chosen.filter((c) => isDue(progress, c.id, today));
  const fresh = chosen.filter((c) => !progress.cards[c.id]);
  const learned = chosen.length - fresh.length;

  const start = (cards: Flashcard[]) => {
    setSession({ queue: cards, missed: new Set(), total: cards.length });
    setFlipped(false);
  };

  if (session && !card) {
    const nextDue = Object.values(progress.cards)
      .map((c) => c.dueOn)
      .sort()[0];
    return (
      <div className="mt-10 max-w-2xl">
        <h2>Finished for now</h2>
        <p className="mt-3">
          You went through {session.total} {session.total === 1 ? "card" : "cards"}
          {session.missed.size > 0 && `, and saw ${session.missed.size} of them again`}.
          {nextDue && nextDue > today && ` Your next review is ${nextDue === addDays(today, 1) ? "tomorrow" : `on ${dayName(nextDue, { weekday: "long", month: "long", day: "numeric" })}`}.`}
        </p>
        <button type="button" className="btn mt-5" onClick={() => setSession(null)}>
          Back to the deck
        </button>
        <div className="mt-10">
          <SavePrompt />
        </div>
      </div>
    );
  }

  if (session && card) {
    const say = headword(card.head);
    const state = progress.cards[card.id] ?? newCard(today);
    const repeat = session.missed.has(card.id);
    return (
      <div className="mt-8 max-w-2xl">
        <div className="mb-3 flex items-center justify-between text-sm text-faded">
          <span>
            {session.queue.length} {session.queue.length === 1 ? "card" : "cards"} left
          </span>
          <button type="button" className="link" onClick={() => setSession(null)}>
            Stop here
          </button>
        </div>
        <div className="min-h-88 border border-gold bg-white p-1.5">
          <div className="flex min-h-84 flex-col items-center justify-center border border-hairline px-5 py-8 text-center">
            <p className="text-sm text-faded">
              {card.pos}. {card.theme}
            </p>
            <p lang="la" className="mt-3 font-latin text-4xl font-semibold text-burgundy sm:text-5xl">
              {card.head}
            </p>
            <p className="mt-2 text-faded">{respellPhrase(say)}</p>
            <div className="mt-3">
              <ListenButton la={say} />
            </div>
            {flipped && (
              <div className="mt-6 w-full border-t border-hairline pt-6" aria-live="polite">
                <p className="text-xl font-medium">{card.meaning}</p>
                <p className="mt-4">
                  <span lang="la" className="latin text-xl">
                    {card.exampleLa}
                  </span>
                  <span className="block text-sm text-faded">{respellPhrase(card.exampleLa)}</span>
                  <span className="mt-1 block">{card.exampleEn}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {flipped ? (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {GRADES.map(({ grade: g, label, hint }, i) => (
              <button
                key={g}
                type="button"
                className={`btn flex-col gap-0 py-2 ${g === "good" ? "btn-solid" : ""}`}
                onClick={() => grade(g)}
              >
                <span>
                  {label} <kbd className="ml-1 hidden font-sans text-xs opacity-70 sm:inline">{i + 1}</kbd>
                </span>
                <span className="text-xs font-normal opacity-80">
                  {g === "again" ? "soon" : repeat ? hint : waiting(review(state, g, today).intervalDays)}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <button type="button" className="btn btn-solid mt-4 w-full" onClick={() => setFlipped(true)}>
            Show the meaning
          </button>
        )}
      </div>
    );
  }

  const select = "field w-auto min-w-52";
  return (
    <div className="mt-8">
      <VoiceNotice />
      <div className="mt-4 flex flex-wrap gap-4">
        <label className="text-sm">
          <span className="mb-1 block">Theme</span>
          <select className={select} value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="all">All themes</option>
            {THEMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block">Part of speech</span>
          <select className={select} value={pos} onChange={(e) => setPos(e.target.value)}>
            <option value="all">All kinds</option>
            {PARTS_OF_SPEECH.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {due.length > 0 && (
          <button type="button" className="btn btn-solid" onClick={() => start(due)}>
            Review {due.length} due
          </button>
        )}
        {fresh.length > 0 && (
          <button
            type="button"
            className={`btn ${due.length === 0 ? "btn-solid" : ""}`}
            onClick={() => start(fresh.slice(0, NEW_PER_SESSION))}
          >
            Learn {Math.min(fresh.length, NEW_PER_SESSION)} new
          </button>
        )}
        <p className="text-sm text-faded">
          {chosen.length === 0
            ? "No cards match both choices. Change one of them."
            : `${learned} of ${chosen.length} started${due.length === 0 && learned > 0 ? ". Nothing is due today." : "."}`}
        </p>
      </div>

      <ul className="mt-10 grid gap-x-12 border-t border-hairline md:grid-cols-2">
        {chosen.map((c) => {
          const s = progress.cards[c.id];
          return (
            <li key={c.id} className="flex items-baseline gap-3 border-b border-hairline py-2.5">
              <span lang="la" className="latin">
                {c.head}
              </span>
              <span className="min-w-0 text-sm">{c.meaning}</span>
              <span className="ml-auto shrink-0 text-xs text-faded">
                {!s ? "new" : s.dueOn <= today ? <strong className="text-burgundy">due</strong> : s.dueOn === addDays(today, 1) ? "tomorrow" : dayName(s.dueOn, { month: "short", day: "numeric" })}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
