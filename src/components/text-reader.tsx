"use client";

import { Mic, Square, Volume2 } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { lookup } from "@/data/lexicon";
import type { Speaker, TextLine } from "@/data/types";
import { respellPhrase, withJ } from "@/lib/latin/phonetics";
import { plainLatin, tokenize } from "@/lib/latin/text";
import { setSetting, useSettings } from "@/lib/settings";
import { speak, stopSpeaking, useSpeech } from "@/lib/speech";
import { VoiceNotice } from "./listen-button";
import { Cross } from "./ornament";
import { SpeakCheck } from "./speak-check";
import { WordInspector } from "./word-inspector";

interface Selected {
  line: string;
  index: number;
  text: string;
  key: string;
}

/** Who speaks: Priest and Server at Mass, Versicle and Response in the prayers. */
const MARKS: Record<"mass" | "prayer", Record<Speaker, [mark: string, name: string] | null>> = {
  mass: { priest: ["P.", "Priest"], server: ["S.", "Server"], all: null },
  prayer: { priest: ["V.", "Versicle"], server: ["R.", "Response"], all: null },
};

function LatinWords({
  line,
  selected,
  spellWithJ,
  onSelect,
}: {
  line: TextLine;
  selected: Selected | null;
  spellWithJ: boolean;
  onSelect: (s: Selected, element: HTMLElement) => void;
}) {
  const tokens = tokenize(line.la);
  const here = selected?.line === line.id ? selected.index : -1;
  const firstWord = tokens.findIndex((t) => t.type === "word");
  return tokens.map((t, i) => {
    if (t.type === "cross") return <Cross key={i} className="mx-0.5 inline size-[0.7em] text-burgundy" />;
    if (t.type === "plain") return <span key={i}>{t.text}</span>;
    return (
      <button
        key={i}
        type="button"
        data-word
        className="word"
        aria-pressed={here === i}
        // One stop per line for the Tab key. Arrow keys move between words.
        tabIndex={i === (here >= 0 ? here : firstWord) ? 0 : -1}
        onClick={(e) =>
          onSelect({ line: line.id, index: i, text: t.text, key: t.key }, e.currentTarget)
        }
      >
        {spellWithJ ? withJ(t.text) : t.text}
      </button>
    );
  });
}

function Toggle({ on, onChange, children }: { on: boolean; onChange: (v: boolean) => void; children: string }) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 accent-burgundy"
      />
      {children}
    </label>
  );
}

export function TextReader({ lines, marks }: { lines: TextLine[]; marks: "mass" | "prayer" }) {
  const [selected, setSelected] = useState<Selected | null>(null);
  const [practising, setPractising] = useState<string | null>(null);
  const { showEnglish, showSounds, spellWithJ } = useSettings();
  const { speaking, status } = useSpeech();
  const root = useRef<HTMLDivElement>(null);
  const canSpeak = status !== "none";
  const readingHere = lines.some((l) => l.id === speaking);

  const select = (word: Selected, element: HTMLElement) => {
    setSelected(word);
    // On small screens the inspector covers the lower half, so lift the word clear of it.
    requestAnimationFrame(() => element.scrollIntoView({ block: "nearest" }));
  };

  const moveFocus = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const words = [...(root.current?.querySelectorAll<HTMLElement>("[data-word]") ?? [])];
    const at = words.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    const to = words[at + (e.key === "ArrowRight" ? 1 : -1)];
    if (!to) return;
    e.preventDefault();
    to.focus();
    to.click();
  };

  const inspector = selected && (
    <WordInspector
      word={selected.text}
      shown={spellWithJ ? withJ(selected.text) : selected.text}
      info={lookup(selected.key)}
      onClose={() => setSelected(null)}
    />
  );

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12">
      <div className="min-w-0">
        <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-hairline py-2">
          {canSpeak && (
            <button
              type="button"
              className="btn btn-small"
              onClick={() =>
                readingHere
                  ? stopSpeaking()
                  : void speak(lines.map((l) => ({ id: l.id, la: plainLatin(l.la) })))
              }
            >
              {readingHere ? (
                <Square className="size-4" aria-hidden="true" />
              ) : (
                <Volume2 className="size-4" aria-hidden="true" />
              )}
              {readingHere ? "Stop" : "Read it all aloud"}
            </button>
          )}
          <Toggle on={showEnglish} onChange={(v) => setSetting("showEnglish", v)}>
            English
          </Toggle>
          <Toggle on={showSounds} onChange={(v) => setSetting("showSounds", v)}>
            Pronunciation
          </Toggle>
          <Toggle on={spellWithJ} onChange={(v) => setSetting("spellWithJ", v)}>
            Spell Iesu as Jesu
          </Toggle>
        </div>
        <VoiceNotice />

        <div ref={root} onKeyDown={moveFocus} className={selected ? "max-lg:pb-[50vh]" : ""}>
          {lines.map((line) => {
            const mark = line.speaker && MARKS[marks][line.speaker];
            const la = plainLatin(line.la);
            const reading = speaking === line.id;
            const open = practising === line.id;
            return (
              <div
                key={line.id}
                id={line.id}
                className={`border-b border-hairline py-4 transition-colors ${reading ? "bg-vellum" : ""}`}
              >
                {line.rubric && <p className="mb-1.5 pl-9 text-sm italic text-burgundy">{line.rubric}</p>}
                <div className="flex">
                  <span className="w-9 shrink-0 pt-0.5 font-latin text-xl font-semibold text-burgundy">
                    {mark && <abbr title={mark[1]} className="no-underline">{mark[0]}</abbr>}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className={showEnglish ? "gap-8 md:grid md:grid-cols-2" : ""}>
                      <div>
                        <p lang="la" className="latin text-[1.2rem] sm:text-[1.3rem]">
                          <LatinWords
                            line={line}
                            selected={selected}
                            spellWithJ={spellWithJ}
                            onSelect={select}
                          />
                        </p>
                        {showSounds && (
                          <p className="mt-1 text-sm leading-relaxed text-faded">{respellPhrase(la)}</p>
                        )}
                      </div>
                      {showEnglish && (
                        <p className="mt-1.5 text-faded md:mt-0.5 md:border-l md:border-hairline md:pl-6">{line.en}</p>
                      )}
                    </div>
                    <div className="mt-2 flex gap-1 text-sm text-faded">
                      {canSpeak && (
                        <button
                          type="button"
                          className="-ml-2 flex min-h-9 items-center gap-1.5 rounded px-2 hover:bg-vellum hover:text-burgundy"
                          onClick={() => (reading ? stopSpeaking() : void speak([{ id: line.id, la }]))}
                        >
                          {reading ? (
                            <Square className="size-4" aria-hidden="true" />
                          ) : (
                            <Volume2 className="size-4" aria-hidden="true" />
                          )}
                          {reading ? "Stop" : "Listen"}
                          <span className="sr-only">: {la}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        aria-expanded={open}
                        className="flex min-h-9 items-center gap-1.5 rounded px-2 hover:bg-vellum hover:text-burgundy"
                        onClick={() => setPractising(open ? null : line.id)}
                      >
                        <Mic className="size-4" aria-hidden="true" />
                        {open ? "Close practice" : "Speak and check"}
                        <span className="sr-only">: {la}</span>
                      </button>
                    </div>
                  </div>
                </div>
                {open && (
                  <div className="mt-3 sm:pl-9">
                    <SpeakCheck phrase={la} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <aside className="hidden lg:block" aria-label="Word inspector">
        <div className="sticky top-28 border-t-2 border-gold pt-5" aria-live="polite">
          {inspector ?? (
            <p className="text-faded">
              Choose any Latin word to see its meaning, its grammar and how to say it. Then use the
              left and right arrow keys to walk through the line.
            </p>
          )}
        </div>
      </aside>

      {inspector && (
        <div
          role="dialog"
          aria-label="Word inspector"
          className="fixed inset-x-0 bottom-0 z-40 max-h-[60vh] overflow-y-auto border-t-2 border-gold bg-parchment px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-[0_-12px_40px_rgb(46_26_12/0.22)] lg:hidden"
        >
          {inspector}
        </div>
      )}
    </div>
  );
}
