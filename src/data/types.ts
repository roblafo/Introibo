import type { ArtId } from "./artwork";

/** Who says a line. "all" covers lines said by everyone, or by the learner alone. */
export type Speaker = "priest" | "server" | "all";

export interface TextLine {
  /** Unique within the whole library: used for audio, scores and links. */
  id: string;
  speaker?: Speaker;
  /**
   * Latin with the Missal's stress accents. A word may carry a tag, as in
   * "nostra~acc", which picks one reading from the lexicon when the same
   * spelling can be parsed in more than one way. Tags are never shown.
   */
  la: string;
  en: string;
  /** A rubric printed before the line. */
  rubric?: string;
}

export interface LatinText {
  slug: string;
  /** Latin title. */
  title: string;
  english: string;
  /** One or two sentences on what this text is and when it is said. */
  intro: string;
  art: ArtId;
  lines: TextLine[];
}
