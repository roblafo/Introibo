/**
 * Ecclesiastical (Roman) Latin phonetics.
 *
 * Everything the app says about how a word sounds comes from this one file: the
 * English-friendly respelling, the text handed to an Italian voice, and the
 * sound key used to score Speak & Check. Input is Latin as the Missal prints it,
 * with an acute accent on the stressed syllable of words of three or more
 * syllables.
 */

type Vowel = "a" | "e" | "i" | "o" | "u" | "au" | "eu" | "ui";

interface Unit {
  kind: "V" | "C";
  /** Vowel quality, or the consonant as respelled in English letters. */
  sound: string;
  stressed?: boolean;
  /** Vowel written æ or œ: always long, so it attracts the stress. */
  long?: boolean;
  /** A consonantal i, which many hand missals print as j. */
  fromI?: boolean;
  /** Index of the letter this unit starts at, in the unaccented word. */
  at: number;
}

export interface Syllable {
  text: string;
  stressed: boolean;
}

interface Letter {
  ch: string;
  stressed: boolean;
  diaeresis: boolean;
}

const VOWELS = "aeiouyæœ";
const FRONT = "eiyæœ";
const isVowel = (ch: string | undefined) => !!ch && VOWELS.includes(ch);
const isFront = (ch: string | undefined) => !!ch && FRONT.includes(ch);

/** Lower-case and drop accents, keeping æ and œ. This is the lexicon key. */
export function bare(word: string): string {
  return word
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function toLetters(word: string): Letter[] {
  const out: Letter[] = [];
  for (const ch of word.toLowerCase().normalize("NFD")) {
    const last = out[out.length - 1];
    if (ch === "\u0301") {
      if (last) last.stressed = true;
    } else if (ch === "\u0308") {
      if (last) last.diaeresis = true;
    } else if (/[a-zæœ]/.test(ch)) {
      out.push({ ch, stressed: false, diaeresis: false });
    }
  }
  return out;
}

/** Compounds in which the i after a prefix is a consonant: ad-iutórium. */
const PREFIXED_I = /^(ad|con|in|ob|sub|ab|dis|per)i(u|a[cm]|ec)/;
/** The few words where "eu" is one sound. "Deus" is not one of them. */
const EU_DIPHTHONG = /^(eu(ch|ge|lo)|heu|seu|neu|ceu)/;
/** Words where "su" before a vowel is sw: suávis, consuétus. */
const SU_GLIDE = /su(a[vds]|e[vts])/;

function toUnits(word: string): Unit[] {
  const L = toLetters(word);
  const w = L.map((l) => l.ch).join("");
  const units: Unit[] = [];
  const hIsK = /^(mihi|nihil)/.test(w);
  const prefixed = PREFIXED_I.exec(w);
  const prefixedAt = prefixed ? prefixed[1].length : -1;
  const suGlide = SU_GLIDE.exec(w);
  const suAt = suGlide ? suGlide.index + 1 : -1;

  const cons = (sound: string, at: number, extra: Partial<Unit> = {}) =>
    units.push({ kind: "C", sound, at, ...extra });
  const vow = (sound: Vowel, at: number, stressed: boolean, long = false) =>
    units.push({ kind: "V", sound, at, stressed, long });

  let i = 0;
  while (i < L.length) {
    const ch = w[i];
    const next = w[i + 1];
    const after = w[i + 2];
    const prev = w[i - 1];
    const prevUnit = units[units.length - 1];

    // cui and huic are said almost as one syllable
    if ((w === "cui" || w === "huic") && ch === "u") {
      vow("ui", i, false);
      i += 2;
      continue;
    }

    if (isVowel(ch)) {
      if (ch === "i" && !L[i].stressed && isVowel(next)) {
        const initial = i === 0;
        const between = prevUnit?.kind === "V";
        if (initial || between || i === prefixedAt) {
          cons("y", i, { fromI: true });
          i += 1;
          continue;
        }
      }
      if (ch === "u" && i === suAt) {
        cons("w", i);
        i += 1;
        continue;
      }
      if (ch === "a" && next === "u" && !L[i + 1].stressed && !L[i + 1].diaeresis) {
        vow("au", i, L[i].stressed, true);
        i += 2;
        continue;
      }
      if (ch === "e" && next === "u" && EU_DIPHTHONG.test(w)) {
        vow("eu", i, L[i].stressed, true);
        i += 2;
        continue;
      }
      const quality: Vowel =
        ch === "æ" || ch === "œ" ? "e" : ch === "y" ? "i" : (ch as Vowel);
      vow(quality, i, L[i].stressed, ch === "æ" || ch === "œ");
      i += 1;
      continue;
    }

    switch (ch) {
      case "c":
        if (next === "h") {
          cons("k", i);
          i += 2;
        } else if (next === "c" && isFront(after)) {
          cons("t", i);
          cons("ch", i + 1);
          i += 2;
        } else {
          cons(isFront(next) ? "ch" : "k", i);
          i += 1;
        }
        break;
      case "s":
        if (next === "c" && isFront(after)) {
          cons("sh", i);
          i += 2;
        } else {
          cons("s", i);
          i += 1;
        }
        break;
      case "x":
        cons("k", i);
        if (next === "c" && isFront(after)) {
          cons("sh", i + 1);
          i += 2;
        } else {
          if (next !== "s") cons("s", i);
          i += 1;
        }
        break;
      case "g":
        if (next === "n") {
          cons("ny", i);
          i += 2;
        } else if (next === "u" && prev === "n" && isVowel(after)) {
          cons("g", i);
          cons("w", i + 1);
          i += 2;
        } else if (next === "g" && isFront(after)) {
          cons("d", i);
          cons("j", i + 1);
          i += 2;
        } else {
          cons(isFront(next) ? "j" : "g", i);
          i += 1;
        }
        break;
      case "t":
        if (next === "h") {
          cons("t", i);
          i += 2;
        } else if (
          next === "i" &&
          isVowel(after) &&
          !L[i + 1].stressed &&
          i > 0 &&
          !"stx".includes(prev)
        ) {
          cons("ts", i);
          i += 1;
        } else {
          cons("t", i);
          i += 1;
        }
        break;
      case "p":
        cons(next === "h" ? "f" : "p", i);
        i += next === "h" ? 2 : 1;
        break;
      case "q":
        cons("k", i);
        cons("w", i + 1);
        i += 2;
        break;
      case "h":
        if (hIsK) cons("k", i);
        i += 1;
        break;
      case "j":
        cons("y", i, { fromI: true });
        i += 1;
        break;
      case "z":
        cons("dz", i);
        i += 1;
        break;
      default:
        cons(ch, i);
        i += 1;
    }
  }
  return units;
}

const STOPS = ["p", "b", "t", "d", "k", "g", "f"];

/** Can these consonants begin a syllable together? */
function isOnset(cluster: string[]): boolean {
  if (cluster.length <= 1) return true;
  const [a, b] = cluster;
  if (cluster.length === 2) {
    if (b === "w") return a === "k" || a === "g" || a === "s";
    if (a === "s") return ["p", "t", "k"].includes(b);
    if (STOPS.includes(a) && (b === "l" || b === "r")) {
      return !(b === "l" && (a === "t" || a === "d"));
    }
    return false;
  }
  if (cluster.length === 3 && a === "s") return isOnset(cluster.slice(1));
  return false;
}

interface RawSyllable {
  onset: string[];
  nucleus: Unit;
  coda: string[];
}

function toRawSyllables(units: Unit[]): RawSyllable[] {
  const out: RawSyllable[] = [];
  let pending: string[] = [];
  for (const u of units) {
    if (u.kind === "C") {
      pending.push(u.sound);
      continue;
    }
    if (out.length === 0) {
      out.push({ onset: pending, nucleus: u, coda: [] });
    } else {
      let split = 0;
      while (split < pending.length && !isOnset(pending.slice(split))) split += 1;
      out[out.length - 1].coda = pending.slice(0, split);
      out.push({ onset: pending.slice(split), nucleus: u, coda: [] });
    }
    pending = [];
  }
  if (out.length > 0) out[out.length - 1].coda = pending;
  return out;
}

function stressIndex(raw: RawSyllable[]): number {
  const marked = raw.findIndex((s) => s.nucleus.stressed);
  if (marked >= 0) return marked;
  if (raw.length <= 2) return 0;
  const penult = raw[raw.length - 2];
  const after = raw[raw.length - 1].onset;
  // ma-gi-ster: the st is said with the last syllable but still counts as weight.
  const heavy =
    penult.nucleus.long || penult.coda.length > 0 || (after[0] === "s" && after.length > 1);
  return heavy ? raw.length - 2 : raw.length - 3;
}

const OPEN: Record<string, string> = {
  a: "ah",
  e: "eh",
  i: "ee",
  o: "oh",
  u: "oo",
  au: "ahw",
  eu: "ehw",
  ui: "oo-ee",
};

function spell(s: RawSyllable): string {
  const v = s.nucleus.sound;
  const coda = s.coda.join("");
  const vowel = v === "e" && coda && !coda.startsWith("r") ? "e" : OPEN[v];
  return s.onset.join("") + vowel + coda;
}

/** Split a Latin word into respelled syllables, with the stressed one marked. */
export function syllables(word: string): Syllable[] {
  const raw = toRawSyllables(toUnits(word));
  const stress = stressIndex(raw);
  return raw.map((s, i) => ({
    text: spell(s),
    stressed: raw.length > 1 && i === stress,
  }));
}

/** "Dóminus" becomes "DOH-mee-noos". */
export function respell(word: string): string {
  return syllables(word)
    .map((s) => (s.stressed ? s.text.toUpperCase() : s.text))
    .join("-");
}

/** Respell a whole phrase, word by word. */
export function respellPhrase(phrase: string): string {
  return (phrase.match(WORD) ?? []).map(respell).join(" ");
}

export const WORD = /[A-Za-zÀ-ÖØ-öø-ÿĀ-ſǼǽ\u0301\u0308]+/g;

/** Does this word need a printed accent for its stress to be certain? */
export function stressIsMarked(word: string): boolean {
  const raw = toRawSyllables(toUnits(word));
  return raw.length <= 2 || raw.some((s) => s.nucleus.stressed);
}

/** Reprint consonantal i as j, the way most hand missals do: Iesu, Jesu. */
export function withJ(word: string): string {
  const chars = [...word.normalize("NFC")];
  const at = new Set(toUnits(word).filter((u) => u.fromI).map((u) => u.at));
  return chars
    .map((ch, i) => (at.has(i) ? (ch === "I" ? "J" : ch === "i" ? "j" : ch) : ch))
    .join("");
}

const GRAVE: Record<string, string> = { a: "à", e: "è", i: "ì", o: "ò", u: "ù" };

/**
 * Rewrite a Latin word in Italian spelling so an Italian voice says it the Roman
 * way: cælum to "celum", grátia to "gràzia", mihi to "michi".
 */
function italianWord(word: string): string {
  const L = toLetters(word);
  const w = L.map((l) => l.ch).join("");
  const hIsK = /^(mihi|nihil)/.test(w);
  const manySyllables = syllables(word).length > 2;
  let out = "";
  for (let i = 0; i < w.length; i += 1) {
    const ch = w[i];
    const next = w[i + 1];
    const after = w[i + 2];
    if (isVowel(ch)) {
      const plain = ch === "æ" || ch === "œ" ? "e" : ch === "y" ? "i" : ch;
      out += L[i].stressed && manySyllables ? GRAVE[plain] : plain;
    } else if (ch === "h") {
      if (hIsK) out += "ch";
    } else if (ch === "c" && next === "h") {
      out += isFront(after) ? "ch" : "c";
      i += 1;
    } else if (ch === "k") {
      out += isFront(next) ? "ch" : "c";
    } else if (ch === "p" && next === "h") {
      out += "f";
      i += 1;
    } else if (ch === "t" && next === "h") {
      out += "t";
      i += 1;
    } else if (ch === "x" && next === "c" && isFront(after)) {
      out += "cs";
    } else if (
      ch === "t" && next === "i" && isVowel(after) &&
      !L[i + 1].stressed && i > 0 && !"stx".includes(w[i - 1])
    ) {
      out += "z";
    } else if (ch === "j") {
      out += "i";
    } else {
      out += ch;
    }
  }
  return out;
}

/** Prepare a Latin phrase for an Italian text-to-speech voice. */
export function toItalianSpeech(phrase: string): string {
  return phrase
    .replace(/✠/g, "")
    .replace(WORD, (w) => italianWord(w))
    .replace(/[;:]/g, ",")
    .replace(/\s+/g, " ")
    .trim();
}

const KEY: Record<string, string> = {
  ch: "C", sh: "S", j: "J", ny: "N", ts: "ts", dz: "ts", y: "i", w: "u",
};

/** Collapse a Latin word to a string of sounds, for comparing with speech. */
export function soundKey(word: string): string {
  return toUnits(word)
    .map((u) => (u.kind === "V" ? u.sound : (KEY[u.sound] ?? u.sound)))
    .join("")
    .replace(/(.)\1+/g, "$1");
}
