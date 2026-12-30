import { FORMS } from "./forms";
import { LEMMAS, type LemmaId } from "./lemmas";

export { FORMS, LEMMAS };
export type { LemmaId };

export interface WordInfo {
  key: string;
  gloss: string;
  /** Plain-English grammar: "Noun, genitive singular, masculine". */
  grammar: string;
  /** What the case or mood is doing, for a learner who has forgotten. */
  job?: string;
  lemma: string;
  lemmaMeaning: string;
  /** "2nd declension", "3rd conjugation" and so on. */
  family?: string;
  note?: string;
}

const CASES: Record<string, [name: string, job: string]> = {
  nom: ["nominative", "Names the subject, the one doing or being."],
  gen: ["genitive", "Shows belonging: of, or 's."],
  dat: ["dative", "Shows the one to or for whom something is done."],
  acc: ["accusative", "Marks the direct object, or follows a preposition such as ad or per."],
  abl: ["ablative", "By, with, from or in. Also follows prepositions such as cum, de and pro."],
  voc: ["vocative", "Calls on someone directly."],
};
const GENDERS: Record<string, string> = { m: "masculine", f: "feminine", n: "neuter", c: "masculine or feminine" };
const NUMBERS: Record<string, string> = { sg: "singular", pl: "plural" };
const PERSONS: Record<string, string> = { "1": "1st person", "2": "2nd person", "3": "3rd person" };
const TENSES: Record<string, string> = { pres: "present", impf: "imperfect", fut: "future", perf: "perfect" };
const MOODS: Record<string, [name: string, job: string]> = {
  ind: ["indicative", "States a fact."],
  subj: ["subjunctive", "Expresses a wish, a purpose or what may be."],
  impv: ["imperative", "Gives a command or makes a request."],
  inf: ["infinitive", "The to- form of the verb."],
  ptc: ["participle", "A verb used as an adjective. It agrees with a noun."],
  gerund: ["gerund", "A verb used as a noun: the act of doing."],
};
const ORDINAL: Record<string, string> = { "1": "1st", "2": "2nd", "3": "3rd", "4": "4th", "5": "5th" };

const POS: Record<string, string> = {
  prep: "Preposition",
  conj: "Conjunction",
  adv: "Adverb",
  interj: "Interjection",
  pron: "Pronoun",
  num: "Numeral",
  foreign: "Hebrew or Greek word",
};

export function partOfSpeech(cls: string): string {
  if (cls.startsWith("n") && cls !== "num") return "Noun";
  if (cls.startsWith("adj")) return "Adjective";
  if (cls.startsWith("v")) return "Verb";
  return POS[cls];
}

function family(cls: string): string | undefined {
  const noun = /^n([1-5])/.exec(cls);
  if (noun) return `${ORDINAL[noun[1]]} declension`;
  if (cls === "nirr") return "irregular noun";
  if (cls === "adj12") return "1st and 2nd declension endings";
  if (cls === "adj3") return "3rd declension endings";
  if (cls === "virr") return "irregular verb";
  const verb = /^v([1-4])(io)?(d)?$/.exec(cls);
  if (!verb) return undefined;
  return (
    `${ORDINAL[verb[1]]} conjugation` +
    (verb[2] ? " (-io)" : "") +
    (verb[3] ? ", deponent: passive in form, active in meaning" : "")
  );
}

export function describeParse(cls: string, parse: string): { grammar: string; job?: string } {
  const tags = parse.split(" ");
  const pos = partOfSpeech(cls);
  const has = (group: Record<string, unknown>) => tags.find((t) => t in group);
  const mood = has(MOODS);
  const kase = has(CASES);
  const number = has(NUMBERS);
  const person = has(PERSONS);
  const tense = has(TENSES);
  const gender = tags.find((t) => t in GENDERS) ?? (/^n\d([mfnc])/.exec(cls)?.[1]);

  if (mood) {
    const voice = tags.includes("pass")
      ? "passive"
      : tags.includes("dep") || (mood === "ptc" && tense === "perf")
        ? undefined
        : "active";
    if (mood === "ptc") {
      const agreement = [
        kase && CASES[kase][0],
        number && NUMBERS[number],
        gender && GENDERS[gender],
      ].filter(Boolean).join(" ");
      const passive = (tense === "perf" && !tags.includes("dep")) || tags.includes("pass") ? "passive " : "";
      return { grammar: `Verb, ${TENSES[tense!]} ${passive}participle, ${agreement}`, job: MOODS.ptc[1] };
    }
    if (mood === "gerund") {
      return { grammar: `Verb, gerund, ${CASES[kase!][0]}`, job: MOODS.gerund[1] };
    }
    const parts = [
      person && `${PERSONS[person]} ${NUMBERS[number!]}`,
      [tense && TENSES[tense], voice === "active" && mood !== "ind" ? undefined : voice, MOODS[mood][0]]
        .filter(Boolean)
        .join(" "),
      !person && number && NUMBERS[number],
    ].filter(Boolean);
    const label = pos === "Verb" ? "Verb" : pos;
    return { grammar: [label, ...parts].join(", "), job: MOODS[mood][1] };
  }
  if (kase) {
    const parts = [`${CASES[kase][0]} ${NUMBERS[number!]}`, gender && GENDERS[gender]].filter(Boolean);
    if (tags.includes("superl")) parts.push("superlative");
    return { grammar: [pos, ...parts].join(", "), job: CASES[kase][1] };
  }
  return { grammar: tags[0] === "indecl" ? `${pos}, never changes form` : pos };
}

export function lookup(key: string): WordInfo | undefined {
  const row = FORMS[key];
  if (!row) return undefined;
  const [lemmaId, parse, gloss, note] = row;
  const [head, cls, meaning] = LEMMAS[lemmaId];
  return {
    key,
    gloss,
    ...describeParse(cls, parse),
    lemma: head,
    lemmaMeaning: meaning,
    family: family(cls),
    note,
  };
}
