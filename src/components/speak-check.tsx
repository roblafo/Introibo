"use client";

import { Check, Mic, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { scoreSpeech, type MatchResult } from "@/lib/latin/match";
import { WORD, respellPhrase } from "@/lib/latin/phonetics";
import { recordPronunciation } from "@/lib/progress/store";
import { useCanListen, useListener } from "@/lib/speech";
import { ListenButton } from "./listen-button";

const MAX_WORDS = 9;
const count = (s: string) => s.match(WORD)?.length ?? 0;

/** Browsers stop listening at the first pause, so long lines are practised in parts. */
export function splitPhrase(phrase: string): string[] {
  if (count(phrase) <= MAX_WORDS) return [phrase];
  const parts: string[] = [];
  for (const piece of phrase.split(/(?<=[,;:.?!])\s+/)) {
    const last = parts[parts.length - 1];
    if (last && count(last) + count(piece) <= MAX_WORDS) parts[parts.length - 1] = `${last} ${piece}`;
    else parts.push(piece);
  }
  return parts;
}

function verdict(score: number) {
  if (score >= 88) return "Clear and correct.";
  if (score >= 70) return "Good. Polish the marked words and say it once more.";
  if (score >= 45) return "Partly there. Listen again, then say it a little slower.";
  return "Not caught this time. Listen first, then speak close to the microphone.";
}

export function SpeakCheck({ phrase }: { phrase: string }) {
  const parts = useMemo(() => splitPhrase(phrase.replace(/\s*✠\s*/g, " ").trim()), [phrase]);
  const [part, setPart] = useState(0);
  const [result, setResult] = useState<MatchResult | null>(null);
  const canListen = useCanListen();
  const current = parts[part];

  const { listen, start, stop } = useListener((alternatives) => {
    const scored = scoreSpeech(current, alternatives);
    setResult(scored);
    recordPronunciation(current, scored.score);
  });
  const listening = listen.phase === "listening";

  const go = (to: number) => {
    setPart(to);
    setResult(null);
  };

  return (
    <div className="border-l-2 border-gold bg-vellum px-4 py-4 sm:px-5">
      {parts.length > 1 && (
        <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-faded">
          Part
          {parts.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-current={i === part ? "step" : undefined}
              onClick={() => go(i)}
              className={`grid size-8 place-items-center rounded-full border ${
                i === part ? "border-burgundy bg-burgundy text-parchment" : "border-hairline bg-parchment"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      <p lang="la" className="latin text-xl">
        {current}
      </p>
      <p className="mt-1 text-sm text-faded">{respellPhrase(current)}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <ListenButton la={current} label="Listen first" className="btn" />
        {canListen && (
          <button type="button" className="btn btn-solid" onClick={listening ? stop : start}>
            {listening ? (
              <span className="size-3 animate-pulse rounded-full bg-[#ff8d7a]" aria-hidden="true" />
            ) : result ? (
              <RotateCcw className="size-4" aria-hidden="true" />
            ) : (
              <Mic className="size-4" aria-hidden="true" />
            )}
            {listening ? "Listening. Speak now" : result ? "Speak again" : "Speak"}
          </button>
        )}
      </div>

      {canListen === false && (
        <p className="mt-4 text-sm">
          <strong>This browser cannot check your speech.</strong> Firefox and some others do not
          offer it. Use Listen first and repeat aloud, or open this page in Chrome or Safari for a
          score.
        </p>
      )}

      <div aria-live="polite">
        {listen.phase === "problem" && <p className="mt-4 text-sm text-burgundy">{listen.message}</p>}

        {result && !listening && (
          <div className="mt-5">
            <div className="flex items-baseline gap-3">
              <span className="font-latin text-5xl font-semibold leading-none text-burgundy">
                {result.score}%
              </span>
              <span className="text-sm">{verdict(result.score)}</span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-3">
              {result.words.map((w, i) => (
                <li
                  key={i}
                  className={`border-b-2 pb-0.5 ${w.matched ? "border-moss" : "border-dashed border-burgundy"}`}
                >
                  <span lang="la" className="latin text-lg">
                    {w.word}
                  </span>
                  <span
                    className={`mt-0.5 flex items-center gap-1 text-xs ${w.matched ? "text-moss" : "text-burgundy"}`}
                  >
                    {w.matched ? (
                      <>
                        <Check className="size-3" aria-hidden="true" /> matched
                      </>
                    ) : (
                      <>
                        <RotateCcw className="size-3" aria-hidden="true" /> retry
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            {result.heard && (
              <p className="mt-3 text-sm text-faded">
                The browser heard: <span lang="it">“{result.heard}”</span>
              </p>
            )}
            {part < parts.length - 1 && (
              <button type="button" className="btn btn-small mt-4 bg-parchment" onClick={() => go(part + 1)}>
                Go to part {part + 2}
              </button>
            )}
          </div>
        )}
      </div>

      {canListen && (
        <p className="mt-4 text-xs text-faded">
          A practice aid, not a certified grader: your browser listens for Italian and we compare
          the sounds. Your browser may send the recording to its maker&apos;s speech service. Introibo
          keeps only the score.
        </p>
      )}
    </div>
  );
}
