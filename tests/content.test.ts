import { describe, expect, it } from "vitest";
import { FLASHCARDS } from "@/data/flashcards";
import { LESSONS, UNITS, type Block } from "@/data/lessons";
import { FORMS, LEMMAS, lookup } from "@/data/lexicon";
import { MASS_TEXTS } from "@/data/mass";
import { PRAYERS } from "@/data/prayers";
import { DRILLS, RESPONSES } from "@/data/trainer";
import { WORD, bare, stressIsMarked } from "@/lib/latin/phonetics";
import { plainLatin, tokenize } from "@/lib/latin/text";

const texts = [...MASS_TEXTS, ...PRAYERS];
const lines = texts.flatMap((t) => t.lines);

describe("texts", () => {
  it("have unique ids", () => {
    expect(new Set(lines.map((l) => l.id)).size).toBe(lines.length);
    expect(new Set(texts.map((t) => t.slug)).size).toBe(texts.length);
  });
  it("have every word in the lexicon, and nothing left over", () => {
    const used = new Set<string>();
    for (const line of lines) {
      for (const t of tokenize(line.la)) {
        if (t.type !== "word") continue;
        used.add(t.key);
        expect(lookup(t.key), `${t.key} in ${line.id}`).toBeDefined();
      }
    }
    expect(Object.keys(FORMS).filter((k) => !used.has(k))).toEqual([]);
  });
  it("print an accent wherever the stress could be in doubt", () => {
    for (const line of lines) {
      for (const word of plainLatin(line.la).match(WORD) ?? []) {
        expect(stressIsMarked(word), `${word} in ${line.id}`).toBe(true);
      }
    }
  });
});

it("every dictionary entry is used", () => {
  const used = new Set(Object.values(FORMS).map(([lemma]) => lemma));
  expect(Object.keys(LEMMAS).filter((l) => !used.has(l as keyof typeof LEMMAS))).toEqual([]);
});

/** The Latin a lesson block asks the learner to hear or say. */
function latinIn(block: Block): string[] {
  switch (block.kind) {
    case "examples":
    case "sounds":
    case "vocab":
      return block.items.map((i) => i.la);
    case "dialogue":
      return block.lines.map((l) => l.la);
    default:
      return [];
  }
}

it("the course has twelve modules, and every lesson its own address", () => {
  expect(UNITS.length).toBe(12);
  expect(new Set(LESSONS.map((l) => l.slug)).size).toBe(LESSONS.length);
});

describe("lessons", () => {
  it.each(LESSONS.map((l) => [l.slug, l] as const))("%s can be answered", (_slug, lesson) => {
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(5);
    for (const ex of lesson.exercises) {
      if (ex.kind === "choice") {
        expect(ex.options[ex.answer]).toBeDefined();
        expect(new Set(ex.options).size).toBe(ex.options.length);
      } else if (ex.kind === "tap") {
        const words = tokenize(ex.la).flatMap((t) => (t.type === "word" ? [bare(t.text)] : []));
        for (const a of ex.answer) expect(words).toContain(bare(a));
      } else {
        expect(ex.la).toContain("___");
      }
    }
    for (const block of lesson.blocks) {
      if (block.kind === "table") {
        for (const row of block.rows) expect(row.length, block.caption).toBe(block.columns.length);
      }
      if (block.kind === "words") {
        expect(texts.map((t) => t.slug), "a text in the reader").toContain(block.slug);
      }
      for (const word of latinIn(block).flatMap((la) => la.match(WORD) ?? [])) {
        expect(stressIsMarked(word), word).toBe(true);
      }
    }
  });
});

describe("practice", () => {
  it("has 50 or more cards, with no repeats", () => {
    expect(FLASHCARDS.length).toBeGreaterThanOrEqual(50);
    expect(new Set(FLASHCARDS.map((c) => c.id)).size).toBe(FLASHCARDS.length);
  });
  it("has drills whose answer and focus are really there", () => {
    for (const d of DRILLS) {
      expect(d.options, d.id).toContain(d.answer);
      expect(d.la, d.id).toContain(d.focus);
    }
  });
  it("has accents on every response", () => {
    for (const r of RESPONSES) {
      for (const word of r.response.match(WORD) ?? []) expect(stressIsMarked(word), word).toBe(true);
    }
  });
});
