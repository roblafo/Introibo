/**
 * Scores Speak & Check.
 *
 * The browser listens in Italian, so "Dóminus vobíscum" can come back as
 * "domino sfo bisco". Comparing letters or whole words would be unfair, so both
 * sides are first reduced to sounds, then lined up with a weighted Levenshtein
 * alignment that ignores where the recogniser put the spaces.
 */
import { WORD, bare, soundKey } from "./phonetics";

export interface WordResult {
  word: string;
  score: number;
  matched: boolean;
}

export interface MatchResult {
  score: number;
  words: WordResult[];
  heard: string;
}

/** Sounds of an Italian (or Latin) word as a recogniser would spell it. */
export function heardKey(word: string): string {
  const w = bare(word)
    .replace(/æ|œ|ae|oe/g, "e")
    .replace(/[^a-z]/g, "")
    .replace(/ph/g, "f")
    .replace(/th/g, "t")
    .replace(/y|j/g, "i")
    .replace(/w/g, "v");
  let out = "";
  for (let i = 0; i < w.length; i += 1) {
    const ch = w[i];
    const rest = w.slice(i);
    const prev = w[i - 1] ?? "";
    if (/^sc[ei]/.test(rest) || /^sch?[ei]/.test(rest)) {
      if (rest.startsWith("sch")) {
        out += "sk";
        i += 2;
      } else {
        out += "S";
        i += /^sci[aou]/.test(rest) ? 2 : 1;
      }
    } else if (/^x+c[ei]/.test(rest)) {
      out += "kS";
      i += 1;
    } else if (/^c+h/.test(rest)) {
      out += "k";
      i += rest.indexOf("h");
    } else if (/^c+[ei]/.test(rest)) {
      out += "C";
      i += /^c+/.exec(rest)![0].length - 1;
      if (/^i[aou]/.test(w.slice(i + 1))) i += 1;
    } else if (/^g+h/.test(rest)) {
      out += "g";
      i += rest.indexOf("h");
    } else if (rest.startsWith("gn")) {
      out += "N";
      i += 1;
    } else if (rest.startsWith("gli")) {
      out += "li";
      i += 2;
    } else if (/^g+[ei]/.test(rest)) {
      out += "J";
      i += /^g+/.exec(rest)![0].length - 1;
      if (/^i[aou]/.test(w.slice(i + 1))) i += 1;
    } else if (/^ti[aeou]/.test(rest) && i > 0 && !"stx".includes(prev)) {
      out += "ts";
    } else if (ch === "z") {
      out += "ts";
    } else if (ch === "c" || ch === "q" || ch === "k") {
      out += "k";
    } else if (ch === "x") {
      out += "ks";
    } else if (ch !== "h") {
      out += ch;
    }
  }
  return out.replace(/(ts)+/g, "ts").replace(/(.)\1+/g, "$1");
}

const NEAR = [
  "ei", "ou", "ao", "ae", "pb", "td", "kg", "fv", "sz", "mn", "CJ", "CS", "SJ",
  "sS", "tC", "Nn", "bv", "lr", "kC", "gJ", "ui",
];
const nearPairs = new Set(NEAR.flatMap((p) => [p, p[1] + p[0]]));

function substitution(a: string, b: string): number {
  if (a === b) return 0;
  return nearPairs.has(a + b) ? 0.5 : 1;
}

/** Dropping a glide or a final m, s or t is a small slip, not a missed word. */
function deletion(sound: string): number {
  return "imst".includes(sound) ? 0.7 : 1;
}

const INSERTION = 0.8;
const PASS = 0.7;

function align(words: string[], heard: string): MatchResult {
  const keys = words.map(soundKey);
  const expected = keys.join("");
  const owner = keys.flatMap((k, i) => [...k].map(() => i));
  const actual = (heard.match(WORD) ?? []).map(heardKey).join("");
  const n = expected.length;
  const m = actual.length;

  const cost: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i += 1) cost[i][0] = cost[i - 1][0] + deletion(expected[i - 1]);
  for (let j = 1; j <= m; j += 1) cost[0][j] = cost[0][j - 1] + INSERTION;
  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      cost[i][j] = Math.min(
        cost[i - 1][j - 1] + substitution(expected[i - 1], actual[j - 1]),
        cost[i - 1][j] + deletion(expected[i - 1]),
        cost[i][j - 1] + INSERTION,
      );
    }
  }

  // Walk back through the table, charging each slip to the word it fell in.
  const slips = new Array<number>(words.length).fill(0);
  const close = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    const here = cost[i][j];
    if (i > 0 && j > 0) {
      const s = substitution(expected[i - 1], actual[j - 1]);
      if (close(here, cost[i - 1][j - 1] + s)) {
        slips[owner[i - 1]] += s;
        i -= 1;
        j -= 1;
        continue;
      }
    }
    if (i > 0 && close(here, cost[i - 1][j] + deletion(expected[i - 1]))) {
      slips[owner[i - 1]] += deletion(expected[i - 1]);
      i -= 1;
      continue;
    }
    // Extra sound: charge half to the word it interrupts, nothing at the edges.
    if (i > 0 && i < n) slips[owner[i - 1]] += INSERTION / 2;
    j -= 1;
  }

  const results = words.map((word, k) => {
    const length = Math.max(keys[k].length, 1);
    const score = Math.max(0, 1 - slips[k] / length);
    // One wobbly sound in "et" or "in" should not fail the word.
    return { word, score, matched: score >= (length <= 2 ? 0.5 : PASS) };
  });
  const score = m === 0 ? 0 : Math.max(0, 1 - cost[n][m] / Math.max(n, m, 1));
  return { score: Math.round(score * 100), words: results, heard };
}

/** Score every alternative the recogniser offers and keep the kindest. */
export function scoreSpeech(expected: string, alternatives: string[]): MatchResult {
  const words = expected.replace(/✠/g, "").match(WORD) ?? [];
  const results = (alternatives.length ? alternatives : [""]).map((a) => align(words, a));
  return results.reduce((best, r) => (r.score > best.score ? r : best));
}
