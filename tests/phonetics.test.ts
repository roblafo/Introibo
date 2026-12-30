import { describe, expect, it } from "vitest";
import { respell, respellPhrase, toItalianSpeech, withJ } from "@/lib/latin/phonetics";

describe("respelling", () => {
  it.each([
    ["Dóminus vobíscum", "DOH-mee-noos voh-BEE-skoom"],
    ["cælum", "CHEH-loom"],
    ["excélsis", "ek-SHEL-sees"],
    ["Agnus Dei", "AH-nyoos DEH-ee"],
    ["mihi", "MEE-kee"],
    ["grátia", "GRAH-tsee-ah"],
    ["hóstia", "OH-stee-ah"],
    ["descéndit", "deh-SHEN-deet"],
    ["ecce", "ET-cheh"],
    ["eléison", "eh-LEH-ee-sohn"],
    ["adiutórium", "ahd-yoo-TOH-ree-oom"],
    ["allelúia", "ahl-leh-LOO-yah"],
    ["Iesus", "YEH-soos"],
    ["quæsumus", "KWEH-soo-moos"],
    ["Míchaël", "MEE-kah-el"],
    ["sanguis", "SAHN-gwees"],
  ])("%s", (latin, expected) => {
    expect(respellPhrase(latin)).toBe(expected);
  });

  it("stresses a heavy second-to-last syllable when no accent is printed", () => {
    expect(respell("magister")).toBe("mah-JEE-stehr");
    expect(respell("Dominus")).toBe("DOH-mee-noos");
  });
});

describe("spelling for an Italian voice", () => {
  it.each([
    ["cælum", "celum"],
    ["grátia", "gràzia"],
    ["mihi", "michi"],
    ["excélsis", "ecscèlsis"],
    ["Christe", "criste"],
    ["Michaéli", "micaèli"],
  ])("%s", (latin, expected) => {
    expect(toItalianSpeech(latin)).toBe(expected);
  });
});

it("prints consonantal i as j on request", () => {
  expect(["Iesu", "eius", "iudicáre", "adiutórium", "introíbo", "fílii"].map(withJ)).toEqual([
    "Jesu", "ejus", "judicáre", "adjutórium", "introíbo", "fílii",
  ]);
});
