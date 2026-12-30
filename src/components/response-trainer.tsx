"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import {
  DRILLS,
  RESPONSES,
  ROUND_LENGTH,
  type DrillItem,
  type ResponseItem,
  type TrainerMode,
} from "@/data/trainer";
import { respellPhrase } from "@/lib/latin/phonetics";
import { recordQuiz } from "@/lib/progress/store";
import { useProgress } from "@/lib/progress/use-progress";
import { ListenButton, VoiceNotice } from "./listen-button";
import { PracticeToggle } from "./practice-toggle";
import { SavePrompt } from "./save-prompt";

type Question =
  | { type: "response"; item: ResponseItem; options: string[] }
  | { type: "drill"; item: DrillItem; options: string[] };

function shuffle<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function responseQuestion(item: ResponseItem): Question {
  const others = [...new Set(RESPONSES.map((r) => r.response))].filter((r) => r !== item.response);
  return { type: "response", item, options: shuffle([item.response, ...shuffle(others).slice(0, 3)]) };
}
const drillQuestion = (item: DrillItem): Question => ({ type: "drill", item, options: item.options });

function makeRound(mode: TrainerMode): Question[] {
  const responses = shuffle(RESPONSES).map(responseQuestion);
  const drills = shuffle(DRILLS).map(drillQuestion);
  if (mode === "responses") return responses.slice(0, ROUND_LENGTH);
  if (mode === "grammar") return drills.slice(0, ROUND_LENGTH);
  const half = ROUND_LENGTH / 2;
  return shuffle([...responses.slice(0, half), ...drills.slice(0, half)]);
}

const answerOf = (q: Question) => (q.type === "response" ? q.item.response : q.item.answer);

const MODES: { mode: TrainerMode; title: string; about: string }[] = [
  { mode: "responses", title: "Mass responses", about: "The priest speaks. Choose what the server answers." },
  { mode: "grammar", title: "Grammar drills", about: "Name the case, tense or mood of a word from the Mass." },
  { mode: "mixed", title: "Both together", about: "Five responses and five grammar questions." },
];

interface Round {
  mode: TrainerMode;
  questions: Question[];
  at: number;
  picked: string | null;
  correct: number;
  streak: number;
  best: number;
  missed: Question[];
  finished: boolean;
}

function Highlighted({ la, focus }: { la: string; focus: string }) {
  const [before, ...rest] = la.split(focus);
  return (
    <>
      {before}
      <mark className="border-b-2 border-gold bg-transparent text-burgundy">{focus}</mark>
      {rest.join(focus)}
    </>
  );
}

export function ResponseTrainer() {
  const [round, setRound] = useState<Round | null>(null);
  const { progress } = useProgress();

  const start = (mode: TrainerMode, questions = makeRound(mode)) =>
    setRound({
      mode,
      questions,
      at: 0,
      picked: null,
      correct: 0,
      streak: 0,
      best: 0,
      missed: [],
      finished: false,
    });

  if (!round) {
    const total = progress.quizzes.reduce((n, q) => n + q.total, 0);
    const right = progress.quizzes.reduce((n, q) => n + q.correct, 0);
    const best = Math.max(0, ...progress.quizzes.map((q) => q.bestStreak));
    return (
      <div className="mt-8">
        <VoiceNotice />
        <ul className="mt-4 border-t border-hairline">
          {MODES.map(({ mode, title, about }) => (
            <li key={mode} className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-hairline py-5">
              <div className="min-w-0 flex-1 basis-64">
                <h2>{title}</h2>
                <p className="mt-1 text-faded">{about}</p>
              </div>
              <button type="button" className="btn btn-solid" onClick={() => start(mode)}>
                Start a round of {ROUND_LENGTH}
              </button>
            </li>
          ))}
        </ul>
        {total > 0 && (
          <p className="mt-6">
            Over your last {progress.quizzes.length === 1 ? "round" : `${progress.quizzes.length} rounds`}:{" "}
            {Math.round((right / total) * 100)}% right, and a longest run of {best} in a row.
          </p>
        )}
      </div>
    );
  }

  if (round.finished) {
    const total = round.questions.length;
    return (
      <div className="mt-8 max-w-2xl" aria-live="polite">
        <h2>
          {round.correct} of {total} right
        </h2>
        <p className="mt-2 text-lg">
          {round.correct === total
            ? "Every one. You are ready to serve."
            : round.best > 1
              ? `Your longest run was ${round.best} in a row.`
              : "Read through these, then try another round."}
        </p>
        {round.missed.length > 0 && (
          <>
            <h3 className="mt-8">To look at again</h3>
            <ul className="mt-2 border-t border-hairline">
              {round.missed.map((q) => (
                <li key={q.item.id} className="border-b border-hairline py-3">
                  <p lang="la" className="latin text-lg">
                    {q.type === "response" ? q.item.priest : <Highlighted la={q.item.la} focus={q.item.focus} />}
                  </p>
                  <p className="mt-1">
                    {q.type === "response" ? (
                      <span lang="la" className="latin text-burgundy">
                        {q.item.response}
                      </span>
                    ) : (
                      <>
                        <strong>{q.item.answer}.</strong> {q.item.why}
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-solid" onClick={() => start(round.mode)}>
            New round
          </button>
          <button type="button" className="btn" onClick={() => setRound(null)}>
            Choose another kind
          </button>
        </div>
        <div className="mt-10">
          <SavePrompt />
        </div>
      </div>
    );
  }

  const q = round.questions[round.at];
  const answer = answerOf(q);
  const { picked } = round;
  const right = picked === answer;
  const last = round.at === round.questions.length - 1;

  const pick = (option: string) => {
    if (picked !== null) return;
    const ok = option === answer;
    const streak = ok ? round.streak + 1 : 0;
    setRound({
      ...round,
      picked: option,
      correct: round.correct + (ok ? 1 : 0),
      streak,
      best: Math.max(round.best, streak),
      missed: ok ? round.missed : [...round.missed, q],
    });
  };

  const advance = () => {
    if (last) {
      recordQuiz(round.mode, round.correct, round.questions.length, round.best);
      setRound({ ...round, finished: true });
    } else {
      setRound({ ...round, at: round.at + 1, picked: null });
    }
  };

  return (
    <div className="mt-8 max-w-2xl">
      <div className="flex items-center justify-between gap-4 text-sm text-faded">
        <span>
          Question {round.at + 1} of {round.questions.length}
        </span>
        <span>
          {round.correct} right{round.streak > 1 && `, ${round.streak} in a row`}
        </span>
        <button type="button" className="link" onClick={() => setRound(null)}>
          Leave
        </button>
      </div>
      <div className="mt-2 h-1 bg-hairline">
        <div
          className="h-full bg-gold transition-[width] duration-300"
          style={{ width: `${((round.at + (picked === null ? 0 : 1)) / round.questions.length) * 100}%` }}
        />
      </div>

      {q.type === "response" ? (
        <div className="mt-8">
          <p className="text-sm italic text-burgundy">{q.item.when}</p>
          <div className="mt-2 flex items-start gap-3">
            <span className="font-latin text-2xl font-semibold text-burgundy" title="Priest">
              P.
            </span>
            <div className="flex-1">
              <p lang="la" className="latin text-2xl">
                {q.item.priest}
              </p>
              {!q.item.priest.startsWith("(") && (
                <p className="text-sm text-faded">{respellPhrase(q.item.priest)}</p>
              )}
              <p className="mt-1.5">{q.item.priestEn}</p>
              {!q.item.priest.startsWith("(") && (
                <div className="mt-2">
                  <ListenButton la={q.item.priest} />
                </div>
              )}
            </div>
          </div>
          <p className="mt-6 font-medium">What does the server answer?</p>
        </div>
      ) : (
        <div className="mt-8">
          <p lang="la" className="latin text-3xl">
            <Highlighted la={q.item.la} focus={q.item.focus} />
          </p>
          <p className="mt-1 text-sm text-faded">{respellPhrase(q.item.la)}</p>
          <p className="mt-5 font-medium">{q.item.q}</p>
        </div>
      )}

      <div className="mt-3 grid gap-2">
        {q.options.map((option) => {
          const isAnswer = option === answer;
          return (
            <button
              key={option}
              type="button"
              disabled={picked !== null}
              onClick={() => pick(option)}
              className={`btn w-full justify-start border-hairline py-3 text-left font-normal text-ink ${
                picked === null
                  ? ""
                  : isAnswer
                    ? "border-moss! bg-[#e9efe2]! opacity-100!"
                    : option === picked
                      ? "border-burgundy! opacity-100!"
                      : ""
              }`}
            >
              <span
                className={
                  q.type === "response" || /^[a-zæé]/.test(option) && q.item.q.startsWith("Which word") ? "latin" : ""
                }
              >
                {option}
              </span>
              {picked !== null && isAnswer && <Check className="ml-auto size-5 text-moss" aria-label="Right answer" />}
              {picked === option && !isAnswer && <X className="ml-auto size-5 text-burgundy" aria-label="Your answer" />}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="mt-6" role="status">
          <p className={`font-semibold ${right ? "text-moss" : "text-burgundy"}`}>
            {right ? "Correct" : "Not this time"}
          </p>
          {q.type === "response" ? (
            <>
              <p className="mt-1">{q.item.responseEn}</p>
              <p className="mt-1 text-sm text-faded">{respellPhrase(q.item.response)}</p>
              <PracticeToggle key={q.item.id} phrase={q.item.response} />
            </>
          ) : (
            <p className="mt-1">{q.item.why}</p>
          )}
          <button type="button" className="btn btn-solid mt-5" onClick={advance}>
            {last ? "See how you did" : "Next question"}
          </button>
        </div>
      )}
    </div>
  );
}
