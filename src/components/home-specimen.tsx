"use client";

import { useState } from "react";
import { lookup } from "@/data/lexicon";
import { tokenize } from "@/lib/latin/text";
import { ListenButton } from "./listen-button";
import { Pronunciation } from "./word-inspector";

const LINE = "Introíbo ad altáre Dei.";

/** The first words of the Mass, ready to be asked about. */
export function HomeSpecimen() {
  const tokens = tokenize(LINE);
  const [at, setAt] = useState(0);
  const word = tokens[at];
  if (word.type !== "word") return null;
  const info = lookup(word.key)!;

  return (
    <div>
      <p lang="la" className="font-latin text-[clamp(2.4rem,1.6rem+3.6vw,4.25rem)] leading-[1.1] font-semibold tracking-tight">
        {tokens.map((t, i) =>
          t.type === "word" ? (
            <button key={i} type="button" className="word" aria-pressed={i === at} onClick={() => setAt(i)}>
              {t.text}
            </button>
          ) : t.type === "plain" ? (
            <span key={i}>{t.text}</span>
          ) : null,
        )}
      </p>
      <div className="mt-5 min-h-36 border-l-2 border-gold pl-5" aria-live="polite">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Pronunciation word={word.text} className="text-lg" />
          <ListenButton la={word.text} />
        </p>
        <p className="mt-2 text-xl font-medium">{info.gloss}</p>
        <p className="mt-1 text-faded">
          {info.grammar}. {info.job}
        </p>
      </div>
    </div>
  );
}
