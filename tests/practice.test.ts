import { describe, expect, it } from "vitest";
import { splitPhrase } from "@/components/speak-check";
import { MASS_TEXTS } from "@/data/mass";
import { scoreSpeech } from "@/lib/latin/match";
import { WORD } from "@/lib/latin/phonetics";
import { plainLatin } from "@/lib/latin/text";
import { applyOperation, emptyState, mergeGuest } from "@/lib/progress/state";
import { safePath } from "@/lib/safe-path";
import { addDays, newCard, review, streak } from "@/lib/sm2";

describe("Speak & Check scoring", () => {
  it("gives full marks for the Latin itself", () => {
    for (const text of MASS_TEXTS) {
      for (const line of text.lines) {
        const la = plainLatin(line.la).replace(/✠/g, "");
        expect(scoreSpeech(la, [la]).score, la).toBeGreaterThanOrEqual(90);
      }
    }
  });
  it("forgives Italian spellings and odd word breaks", () => {
    const r = scoreSpeech("Dóminus vobíscum", ["domino sfo bisco"]);
    expect(r.score).toBeGreaterThan(75);
    expect(r.words.every((w) => w.matched)).toBe(true);
  });
  it("marks the word that was left out", () => {
    const r = scoreSpeech("Miserére nobis", ["miserere"]);
    expect(r.words.map((w) => w.matched)).toEqual([true, false]);
  });
  it("does not reward something else", () => {
    expect(scoreSpeech("Et cum spíritu tuo", ["buongiorno come stai"]).score).toBeLessThan(35);
    expect(scoreSpeech("Amen", [""]).score).toBe(0);
  });
  it("uses the best of the alternatives", () => {
    expect(scoreSpeech("Agnus Dei", ["ciao", "agnus dei"]).score).toBe(100);
  });
  it("splits long lines without losing a word", () => {
    for (const text of MASS_TEXTS) {
      for (const line of text.lines) {
        const la = plainLatin(line.la).replace(/\s*✠\s*/g, " ");
        const words = (s: string) => s.match(WORD) ?? [];
        expect(splitPhrase(la).flatMap(words)).toEqual(words(la));
      }
    }
  });
});

describe("SM-2", () => {
  const day = "2026-02-27";
  it("spaces good answers 1 day, 6 days, then by the ease factor", () => {
    let card = newCard(day);
    card = review(card, "good", day);
    expect([card.intervalDays, card.dueOn]).toEqual([1, "2026-02-28"]);
    card = review(card, "good", card.dueOn);
    expect([card.intervalDays, card.dueOn]).toEqual([6, "2026-03-06"]);
    card = review(card, "good", card.dueOn);
    expect(card.intervalDays).toBe(15);
    expect(card.easeFactor).toBe(2.5);
  });
  it("starts a missed card again and never lets the ease fall below 1.3", () => {
    let card = { ...newCard(day), repetitions: 5, intervalDays: 60 };
    for (let i = 0; i < 10; i += 1) card = review(card, "again", day);
    expect(card).toMatchObject({ repetitions: 0, intervalDays: 1, lapses: 10, easeFactor: 1.3 });
  });
});

describe("streaks", () => {
  const today = "2026-03-10";
  it("counts back from today, or from yesterday if today is still open", () => {
    expect(streak([today, "2026-03-09", "2026-03-08", "2026-03-06"], today)).toBe(3);
    expect(streak(["2026-03-09", "2026-03-08"], today)).toBe(2);
    expect(streak(["2026-03-08"], today)).toBe(0);
  });
  it("crosses a clock change", () => expect(addDays("2026-03-08", -1)).toBe("2026-03-07"));
});

describe("guest progress", () => {
  it("adds to an account without overwriting newer work", () => {
    const card = { ...newCard("2026-01-01"), reviewedAt: "2026-01-01T00:00:00Z" };
    const guest = [
      { type: "lesson" as const, slug: "vowels", record: { completedAt: "2026-01-02", correct: 5, total: 5 } },
      { type: "card" as const, id: "deus", record: card },
      { type: "day" as const, day: "2026-01-02", kind: "lesson" as const },
    ].reduce(applyOperation, emptyState());
    const account = applyOperation(emptyState(), {
      type: "card",
      id: "deus",
      record: { ...card, repetitions: 3, reviewedAt: "2026-01-05T00:00:00Z" },
    });
    const merged = mergeGuest(guest, account).reduce(applyOperation, account);
    expect(merged.cards.deus.repetitions).toBe(3);
    expect(merged.lessons.vowels.correct).toBe(5);
    expect(merged.days).toEqual(["2026-01-02|lesson"]);
  });
});

it("keeps sign-in redirects on this site", () => {
  expect(safePath("/learn/vowels?x=1")).toBe("/learn/vowels?x=1");
  for (const bad of ["https://evil.test", "//evil.test", "/\\evil.test", "javascript:alert(1)", "", null]) {
    expect(safePath(bad)).toBe("/dashboard");
  }
});
