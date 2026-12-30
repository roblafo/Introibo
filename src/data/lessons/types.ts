import type { ArtId } from "../artwork";

/**
 * Prose may use three marks: *Latin* sets words in the Latin face, **bold** marks
 * a key term, and _English_ marks a word quoted as such. In table cells, square brackets pick out an ending: Dómin[us].
 */
export interface Example {
  la: string;
  en: string;
  note?: string;
}

export type Block =
  | { kind: "text"; heading?: string; body: string[] }
  | { kind: "rule"; body: string }
  | { kind: "examples"; heading?: string; items: Example[] }
  /** `latin` sets every cell after the first column in the Latin face. */
  | { kind: "table"; caption: string; columns: string[]; rows: string[][]; note?: string; latin?: true }
  | { kind: "sounds"; items: { letters: string; say: string; la: string; en: string }[] }
  | { kind: "vocab"; heading?: string; items: { la: string; en: string }[] }
  | { kind: "dialogue"; heading?: string; lines: { who: string; la: string; en: string }[] }
  /** Every word of a text from the reader, parsed and glossed. */
  | { kind: "words"; slug: string }
  /** Write an answer in Latin, then compare it with a model. */
  | { kind: "write"; heading?: string; items: { prompt: string; model: string }[] };

export type Exercise =
  | { kind: "choice"; q: string; la?: string; options: string[]; answer: number; why: string }
  /** Tap one word in a line of Latin. `answer` lists every word that counts as right. */
  | { kind: "tap"; q: string; la: string; answer: string[]; why: string }
  /** Type the missing word. Accents and capitals are ignored when marking. */
  | { kind: "type"; q: string; la: string; accept: string[]; hint?: string; why: string };

export interface Lesson {
  slug: string;
  title: string;
  /** What the learner will be able to do at the end. */
  goal: string;
  art: ArtId;
  minutes: number;
  blocks: Block[];
  exercises: Exercise[];
}

export interface Unit {
  title: string;
  latin: string;
  summary: string;
  lessons: Lesson[];
}
