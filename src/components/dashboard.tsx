"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { FLASHCARDS } from "@/data/flashcards";
import { practiceDays } from "@/lib/progress/state";
import { useProgress } from "@/lib/progress/use-progress";
import { addDays, localDay, streak } from "@/lib/sm2";
import { ArtBanner } from "./art-banner";
import { SavePrompt } from "./save-prompt";
import type { ArtId } from "@/data/artwork";

export interface DashboardUnit {
  title: string;
  lessons: { slug: string; title: string; goal: string; minutes: number; art: ArtId }[];
}

const CARD_IDS = new Set(FLASHCARDS.map((c) => c.id));

export function Dashboard({ units }: { units: DashboardUnit[] }) {
  const { ready, account, progress, loadFailed } = useProgress();

  if (!ready) {
    return (
      <p className="mt-10 text-faded">
        {loadFailed ? "Your progress will appear here once it loads." : "Opening your progress…"}
      </p>
    );
  }

  const lessons = units.flatMap((u) => u.lessons);
  const finished = lessons.filter((l) => progress.lessons[l.slug]).length;
  const next = lessons.find((l) => !progress.lessons[l.slug]);
  const percent = Math.round((finished / lessons.length) * 100);

  const today = localDay();
  const started = Object.entries(progress.cards).filter(([id]) => CARD_IDS.has(id));
  const due = started.filter(([, c]) => c.dueOn <= today).length;

  const allDays = practiceDays(progress);
  const kept = new Set(allDays);
  const daily = streak(allDays, today);
  const speaking = streak(practiceDays(progress, "pronunciation"), today);
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));

  const answered = progress.quizzes.reduce((n, q) => n + q.total, 0);
  const right = progress.quizzes.reduce((n, q) => n + q.correct, 0);

  return (
    <div>
      <section className="grid gap-x-10 gap-y-6 border-b border-hairline pb-12 md:grid-cols-[1fr_24rem] md:items-center">
        <div>
          {next ? (
            <>
              <p className="text-burgundy">
                {finished === 0 ? "Begin with the first lesson" : "Your next lesson"}
              </p>
              <h2 className="mt-1 text-4xl sm:text-5xl">{next.title}</h2>
              <p className="mt-3 max-w-[55ch] text-lg text-faded">{next.goal}</p>
              <Link href={`/learn/${next.slug}`} className="btn btn-solid mt-6">
                {finished === 0 ? "Start" : "Continue"}, {next.minutes} minutes
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </>
          ) : (
            <>
              <h2 className="text-4xl sm:text-5xl">You have finished the course</h2>
              <p className="mt-3 max-w-[55ch] text-lg text-faded">
                Keep the words fresh with your cards, and take the grammar to the texts themselves.
              </p>
              <Link href="/mass" className="btn btn-solid mt-6">
                Read the Mass texts
              </Link>
            </>
          )}
        </div>
        <ArtBanner id={next?.art ?? "ghent"} className="h-60" sizes="(min-width: 48rem) 24rem, 100vw" priority />
      </section>

      <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
        <section>
          <h2>Days kept</h2>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="font-latin text-6xl font-semibold leading-none text-burgundy">{daily}</span>
            <span className="text-lg">{daily === 1 ? "day" : "days"} in a row</span>
          </p>
          <ol className="mt-5 flex gap-2">
            {week.map((day) => {
              const done = kept.has(day);
              const date = new Date(`${day}T12:00`);
              return (
                <li key={day} className="text-center text-xs text-faded">
                  <span
                    className={`mb-1 grid size-9 place-items-center border ${
                      done ? "border-burgundy bg-burgundy text-parchment" : "border-hairline"
                    }`}
                  >
                    {done && <Check className="size-4" aria-hidden="true" />}
                    <span className="sr-only">{done ? "Practised" : "No practice"}</span>
                  </span>
                  {date.toLocaleDateString(undefined, { weekday: "short" })}
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-sm text-faded">
            {kept.has(today)
              ? "Today is kept."
              : daily > 0
                ? "Do anything here today to keep it going."
                : "A lesson, a round of cards or one spoken phrase counts as a day."}
          </p>
        </section>

        <section>
          <h2>Cards to review</h2>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="font-latin text-6xl font-semibold leading-none text-burgundy">{due}</span>
            <span className="text-lg">due today</span>
          </p>
          <p className="mt-4 text-faded">
            {started.length} of {FLASHCARDS.length} words started.
          </p>
          <Link href="/flashcards" className="btn mt-4">
            {due > 0 ? `Review ${due}` : started.length === 0 ? "Start the deck" : "Learn new words"}
          </Link>
        </section>

        <section>
          <h2>The course</h2>
          <p className="mt-2 text-faded">
            {finished} of {lessons.length} lessons, {percent}% complete
          </p>
          <ul className="mt-4 space-y-3">
            {units.map((unit, i) => {
              const done = unit.lessons.filter((l) => progress.lessons[l.slug]).length;
              return (
                <li key={unit.title}>
                  <div className="flex justify-between gap-4 text-sm">
                    <span>
                      {i + 1}. {unit.title}
                    </span>
                    <span className="shrink-0 text-faded">
                      {done} of {unit.lessons.length}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 bg-hairline">
                    <div className="h-full bg-gold" style={{ width: `${(done / unit.lessons.length) * 100}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <h2>Speaking and responses</h2>
          {progress.pronunciations.length === 0 ? (
            <p className="mt-2 text-faded">
              Your pronunciation scores will show here. Open a prayer and choose Speak and check under
              any line. <Link href="/prayers/ave-maria" className="link">Try the Ave María</Link>
            </p>
          ) : (
            <>
              <p className="mt-2 text-faded">
                {speaking === 0
                  ? "Speak one phrase today to start a speaking streak."
                  : `Spoken ${speaking} ${speaking === 1 ? "day" : "days"} in a row.`}
              </p>
              <ul className="mt-3 border-t border-hairline">
                {progress.pronunciations.slice(0, 5).map((p) => (
                  <li key={p.id} className="flex items-baseline gap-3 border-b border-hairline py-2">
                    <span lang="la" className="latin min-w-0 truncate">
                      {p.phrase}
                    </span>
                    <span className="ml-auto font-semibold tabular-nums">{p.score}%</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="mt-4">
            {answered > 0 ? (
              <>
                {Math.round((right / answered) * 100)}% right in the response trainer lately.{" "}
                <Link href="/trainer" className="link">
                  Do another round
                </Link>
              </>
            ) : (
              <Link href="/trainer" className="link">
                Practise the Mass responses
              </Link>
            )}
          </p>
        </section>
      </div>

      {!account && (
        <div className="mt-14">
          <SavePrompt />
        </div>
      )}
    </div>
  );
}
