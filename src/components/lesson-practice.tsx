"use client";

import { ArrowRight, Check, X } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Exercise } from "@/data/lessons";
import { bare, respellPhrase } from "@/lib/latin/phonetics";
import { tokenize } from "@/lib/latin/text";
import { completeLesson } from "@/lib/progress/store";
import { useProgress } from "@/lib/progress/use-progress";
import { SavePrompt } from "./save-prompt";

/** Accept æ or ae, any accents, any capitals. */
const normal = (s: string) =>
  bare(s.trim()).replace(/æ/g, "ae").replace(/œ/g, "oe").replace(/j/g, "i").replace(/[^a-z]/g, "");

function Verdict({ right, answer, why, la }: { right: boolean; answer: string; why: string; la?: string }) {
  return (
    <div role="status" className={`mt-4 border-l-2 pl-4 ${right ? "border-moss" : "border-burgundy"}`}>
      <p className={`flex items-center gap-2 font-semibold ${right ? "text-moss" : "text-burgundy"}`}>
        {right ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <X className="size-4" aria-hidden="true" />
        )}
        {right ? "Correct" : <>Not quite. The answer is {answer}</>}
      </p>
      <p className="mt-1">{why}</p>
      {la && <p className="mt-1 text-sm text-faded">Say it: {respellPhrase(la)}</p>}
    </div>
  );
}

function ExerciseCard({
  exercise,
  number,
  onAnswer,
}: {
  exercise: Exercise;
  number: number;
  onAnswer: (right: boolean) => void;
}) {
  const [given, setGiven] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [hint, setHint] = useState(false);
  const ex = exercise;

  const isRight = (value: string) => {
    if (ex.kind === "choice") return value === ex.options[ex.answer];
    const accepted = ex.kind === "tap" ? ex.answer : ex.accept;
    return accepted.some((a) => normal(a) === normal(value));
  };
  const answer = (value: string) => {
    if (given !== null) return;
    setGiven(value);
    onAnswer(isRight(value));
  };
  const right = given !== null && isRight(given);
  const answerText =
    ex.kind === "choice"
      ? `“${ex.options[ex.answer]}”`
      : ex.kind === "tap"
        ? ex.answer.map((a) => `“${a}”`).join(" or ")
        : `“${ex.accept[ex.accept.length - 1]}”`;

  // Shown only after answering: in the pronunciation lessons it is the answer.
  const spoken = ex.kind === "type" ? ex.la.replace("___", ex.accept[ex.accept.length - 1]) : ex.la;

  return (
    <li className="border-b border-hairline py-7">
      <p className="flex gap-3 font-medium">
        <span className="font-latin text-xl leading-6 font-semibold text-burgundy">{number}</span>
        {ex.q}
      </p>

      <div className="mt-3 sm:pl-6">
        {ex.kind === "choice" && (
          <>
            {ex.la && (
              <p lang="la" className="latin mb-4 text-2xl">
                {ex.la}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {ex.options.map((option, i) => (
                <button
                  key={option}
                  type="button"
                  disabled={given !== null}
                  onClick={() => answer(option)}
                  className={`btn border-hairline text-left font-normal text-ink ${
                    given === null
                      ? ""
                      : i === ex.answer
                        ? "border-moss! bg-[#e9efe2]! opacity-100!"
                        : option === given
                          ? "border-burgundy! opacity-100!"
                          : ""
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        )}

        {ex.kind === "tap" && (
          <p lang="la" className="latin text-2xl leading-relaxed">
            {tokenize(ex.la).map((t, i) =>
              t.type === "word" ? (
                <button
                  key={i}
                  type="button"
                  disabled={given !== null}
                  onClick={() => answer(t.text)}
                  className={`rounded-sm border-b-2 px-1 ${
                    given !== null && isRight(t.text)
                      ? "border-moss bg-[#e9efe2]"
                      : given === t.text
                        ? "border-burgundy text-burgundy"
                        : "border-gold/50 hover:bg-vellum"
                  }`}
                >
                  {t.text}
                </button>
              ) : t.type === "plain" ? (
                <span key={i}>{t.text}</span>
              ) : null,
            )}
          </p>
        )}

        {ex.kind === "type" && (
          <form
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              if (typed.trim()) answer(typed);
            }}
          >
            <p lang="la" className="latin flex flex-wrap items-baseline gap-x-2 gap-y-2 text-2xl">
              {ex.la.split("___").map((piece, i) => (
                <span key={i} className="contents">
                  {i > 0 && (
                    <input
                      value={typed}
                      onChange={(e) => setTyped(e.target.value)}
                      readOnly={given !== null}
                      aria-label="Missing word"
                      autoCapitalize="off"
                      autoCorrect="off"
                      autoComplete="off"
                      spellCheck={false}
                      lang="la"
                      className="w-44 border-b-2 border-gold bg-white px-2 py-0.5 text-center"
                    />
                  )}
                  {piece.trim() && <span>{piece.trim()}</span>}
                </span>
              ))}
            </p>
            {given === null && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button type="submit" className="btn" disabled={!typed.trim()}>
                  Check
                </button>
                {ex.hint && !hint && (
                  <button type="button" className="link text-sm" onClick={() => setHint(true)}>
                    Show a hint
                  </button>
                )}
                {hint && <span className="text-sm text-faded">{ex.hint}</span>}
                <span className="text-sm text-faded">Accents are not needed.</span>
              </div>
            )}
          </form>
        )}

        {given !== null && <Verdict right={right} answer={answerText} why={ex.why} la={spoken} />}
      </div>
    </li>
  );
}

export function LessonPractice({
  slug,
  exercises,
  next,
}: {
  slug: string;
  exercises: Exercise[];
  next: { slug: string; title: string } | null;
}) {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const { ready, account, progress } = useProgress();
  const done = progress.lessons[slug];
  const answered = Object.keys(answers).length;
  const correct = Object.values(answers).filter(Boolean).length;

  return (
    <section aria-labelledby="practice">
      <h2 id="practice">Practise</h2>
      <ol className="mt-2 border-t border-hairline">
        {exercises.map((exercise, i) => (
          <ExerciseCard
            key={i}
            exercise={exercise}
            number={i + 1}
            onAnswer={(right) => setAnswers((a) => ({ ...a, [i]: right }))}
          />
        ))}
      </ol>

      <div className="mt-8" aria-live="polite">
        {answered > 0 && (
          <p className="mb-4">
            {correct} of {answered} right
            {answered < exercises.length && `, ${exercises.length - answered} still to do`}.
          </p>
        )}
        {done ? (
          <div className="space-y-5">
            <p className="flex items-center gap-2 font-semibold text-moss">
              <Check className="size-5" aria-hidden="true" /> Lesson complete
            </p>
            <div className="flex flex-wrap gap-3">
              {next ? (
                <Link href={`/learn/${next.slug}`} className="btn btn-solid">
                  Next: {next.title}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ) : (
                <Link href="/mass" className="btn btn-solid">
                  Read the Mass texts
                </Link>
              )}
              {answered === exercises.length && correct > done.correct && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => completeLesson(slug, correct, exercises.length)}
                >
                  Save the better score
                </button>
              )}
            </div>
            {!account && <SavePrompt />}
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-solid"
            disabled={!ready}
            onClick={() => completeLesson(slug, correct, exercises.length)}
          >
            <Check className="size-4" aria-hidden="true" />
            Mark lesson complete
          </button>
        )}
      </div>
    </section>
  );
}
