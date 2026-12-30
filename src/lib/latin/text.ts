import { bare } from "./phonetics";

export type Token =
  | { type: "word"; text: string; key: string }
  | { type: "cross" }
  | { type: "plain"; text: string };

const TOKEN =
  /([A-Za-zÀ-ÖØ-öø-ÿĀ-ſǼǽ\u0301\u0308]+)(~[a-z]+)?|(✠)|([^A-Za-zÀ-ÖØ-öø-ÿĀ-ſǼǽ\u0301\u0308✠]+)/g;

/** Break a tagged line into words, crosses and punctuation. */
export function tokenize(line: string): Token[] {
  const out: Token[] = [];
  for (const m of line.matchAll(TOKEN)) {
    if (m[1]) out.push({ type: "word", text: m[1], key: bare(m[1]) + (m[2] ?? "") });
    else if (m[3]) out.push({ type: "cross" });
    else out.push({ type: "plain", text: m[4] });
  }
  return out;
}

/** The line as it should be read, with the lexicon tags taken out. */
export const plainLatin = (line: string) => line.replace(/~[a-z]+/g, "");
