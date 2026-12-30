import type { Unit } from "./types";

export const unit1: Unit = {
  title: "Pronunciation and syllables",
  latin: "Vox",
  summary: "Read any line of the Missal aloud, with the right sounds and the right stress.",
  lessons: [
    {
      slug: "vowels",
      title: "Five pure vowels, and æ and œ",
      goal: "Say every Latin vowel the Roman way, without sliding into English sounds.",
      art: "kells",
      minutes: 8,
      blocks: [
        {
          kind: "text",
          body: [
            "The Church says her Latin as Rome says it. Each vowel has one sound, and that sound never changes, however long or short the word. English vowels slide: say *no* slowly and you will hear your lips close at the end. A Latin *o* stays still.",
            "Learn these five and you can already pronounce most of the Mass.",
          ],
        },
        {
          kind: "sounds",
          items: [
            { letters: "a", say: "ah, as in father", la: "pax", en: "peace" },
            { letters: "e", say: "eh, as in met", la: "et", en: "and" },
            { letters: "i, y", say: "ee, as in feet", la: "Kýrie", en: "Lord" },
            { letters: "o", say: "oh, short and steady, near the o in for", la: "nobis", en: "to us" },
            { letters: "u", say: "oo, as in moon", la: "cum", en: "with" },
          ],
        },
        {
          kind: "text",
          heading: "Two letters, one sound",
          body: [
            "Three pairs of vowels are said together as one syllable. In *æ* and *œ* the two letters are printed joined, and both sound exactly like *e*.",
            "In *au* you hear both vowels in one quick movement, *ah* closing to *oo*, much like the *ow* in *now*.",
          ],
        },
        {
          kind: "sounds",
          items: [
            { letters: "æ", say: "eh, the same as e", la: "cælum", en: "heaven" },
            { letters: "œ", say: "eh, the same as e", la: "pœnas", en: "punishments" },
            { letters: "au", say: "ah-oo run together, one syllable", la: "Laudámus", en: "we praise" },
          ],
        },
        {
          kind: "rule",
          body: "All other vowel pairs are two syllables. *Dei* is *De-i*, *mei* is *me-i*, *fílii* is *fí-li-i*, and *eléison* has four: *e-lé-i-son*.",
        },
        {
          kind: "examples",
          heading: "From the Mass",
          items: [
            { la: "Glória in excélsis Deo.", en: "Glory to God in the highest.", note: "Deo is two syllables: DEH-oh." },
            { la: "Pater noster, qui es in cælis.", en: "Our Father, who art in heaven.", note: "Cælis is CHEH-lees, never KIGH-lees." },
            { la: "Kýrie, eléison.", en: "Lord, have mercy.", note: "Seven syllables in all: Ky-ri-e e-le-i-son." },
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          q: "How is the first syllable of this word said?",
          la: "cælum",
          options: ["chigh", "cheh", "kigh", "see"],
          answer: 1,
          why: "Æ sounds like e, and the c before it is soft. Cælum is CHEH-loom.",
        },
        {
          kind: "choice",
          q: "How many syllables are in this word?",
          la: "eléison",
          options: ["Two", "Three", "Four", "Five"],
          answer: 2,
          why: "E-le-i-son. The e and i are separate vowels.",
        },
        {
          kind: "tap",
          q: "Tap the word with a vowel pair that makes one syllable.",
          la: "Laudámus te, Dómine Deus",
          answer: ["Laudámus"],
          why: "Au is one syllable. In Deus the e and u stay apart: DEH-oos.",
        },
        {
          kind: "choice",
          q: "Which English word has the sound of Latin u?",
          la: "Dóminus",
          options: ["cup", "moon", "use", "put"],
          answer: 1,
          why: "Latin u is always the oo of moon, so the ending is noos.",
        },
        {
          kind: "choice",
          q: "Which respelling is right?",
          la: "Dei",
          options: ["day", "die", "DEH-ee", "DEE-eye"],
          answer: 2,
          why: "Two pure vowels, two syllables: DEH-ee.",
        },
      ],
    },
    {
      slug: "consonants",
      title: "Soft c and g, and the letters that surprise",
      goal: "Know at sight when c is ch, when g is j, and what to do with gn, sc, ti and h.",
      art: "matthew",
      minutes: 10,
      blocks: [
        {
          kind: "text",
          body: [
            "Most Latin consonants sound as they do in English. A handful do not, and nearly all of those depend on one question: **what vowel comes next?**",
            "Before *e*, *i*, *y*, *æ* and *œ*, the letters *c*, *g* and *sc* go soft. Before anything else they stay hard.",
          ],
        },
        {
          kind: "sounds",
          items: [
            { letters: "c + e, i, æ, œ", say: "ch, as in church", la: "pacem", en: "peace" },
            { letters: "c elsewhere", say: "k", la: "corpus", en: "body" },
            { letters: "g + e, i", say: "j, as in gentle", la: "ágimus", en: "we give" },
            { letters: "g elsewhere", say: "g, as in go", la: "glória", en: "glory" },
            { letters: "sc + e, i", say: "sh, as in shell", la: "descéndit", en: "he came down" },
            { letters: "xc + e, i", say: "k-sh", la: "excélsis", en: "the highest" },
            { letters: "cc + e, i", say: "t-ch", la: "ecce", en: "behold" },
          ],
        },
        {
          kind: "text",
          heading: "Pairs of letters",
          body: [
            "*Gn* is a single sound, the *ny* of *canyon*. *Ch* is always *k*. *Th* is a plain *t*, and *ph* is *f*. *Qu* is *kw*.",
            "*Ti* before another vowel becomes *tsee*: *grátia* is GRAH-tsee-ah. It stays *tee* when *s*, *t* or *x* comes before it, as in *hóstia*.",
          ],
        },
        {
          kind: "sounds",
          items: [
            { letters: "gn", say: "ny, as in canyon", la: "Agnus", en: "lamb" },
            { letters: "ch", say: "k", la: "Christe", en: "O Christ" },
            { letters: "th", say: "t", la: "cathólicam", en: "catholic" },
            { letters: "ti + vowel", say: "tsee", la: "grátias", en: "thanks" },
            { letters: "sti + vowel", say: "stee", la: "hóstia", en: "victim, host" },
            { letters: "qu", say: "kw", la: "quóniam", en: "for, because" },
          ],
        },
        {
          kind: "text",
          heading: "H, and the i that is a consonant",
          body: [
            "*H* is silent: *hora* is OH-rah, *hómines* is OH-mee-nes. Two words are exceptions, and you will meet both: in *mihi* and *nihil* the *h* is a *k*.",
            "At the start of a word or between vowels, *i* followed by a vowel is the *y* of *yes*. So *Iesus* is YEH-soos. Many hand missals print this letter as *j*: *Jesus*, *ejus*, *judicáre*. The sound is the same. You can switch the spelling in any text here to match your missal.",
          ],
        },
        {
          kind: "sounds",
          items: [
            { letters: "h", say: "silent", la: "hóminibus", en: "to men" },
            { letters: "mihi, nihil", say: "h is k", la: "mihi", en: "to me" },
            { letters: "i + vowel", say: "y, as in yes", la: "Iesus", en: "Jesus" },
          ],
        },
        {
          kind: "examples",
          heading: "From the Mass",
          items: [
            { la: "Agnus Dei, qui tollis peccáta mundi.", en: "Lamb of God, who takest away the sins of the world." },
            { la: "Grátias agámus Dómino Deo nostro.", en: "Let us give thanks to the Lord our God." },
            { la: "Fiat mihi secúndum verbum tuum.", en: "Be it done unto me according to thy word.", note: "From the Angelus. Mihi is MEE-kee." },
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          q: "Which respelling is right?",
          la: "Agnus",
          options: ["AG-noos", "AH-nyoos", "AHN-goos", "AJ-noos"],
          answer: 1,
          why: "Gn is one sound, ny. Agnus is AH-nyoos.",
        },
        {
          kind: "choice",
          q: "Which respelling is right?",
          la: "excélsis",
          options: ["ek-SHEL-sees", "ex-KEL-sis", "ek-SEL-sees", "eks-CHEL-sees"],
          answer: 0,
          why: "Xc before e is k-sh: ek-SHEL-sees.",
        },
        {
          kind: "tap",
          q: "Tap the word where the h is sounded.",
          la: "Fiat mihi hódie",
          answer: ["mihi"],
          why: "H is silent in hódie. In mihi (and nihil) it is a k.",
        },
        {
          kind: "tap",
          q: "Tap the word with a soft c, the ch of church.",
          la: "Credo in Spíritum Sanctum, qui procédit",
          answer: ["procédit"],
          why: "The c in procédit comes before e. In Credo and Sanctum the c is hard.",
        },
        {
          kind: "choice",
          q: "Why is the ti in hóstia not said tsee?",
          la: "hóstia",
          options: ["The word is Greek", "An s comes before it", "It is at the end", "The h is silent"],
          answer: 1,
          why: "After s, t or x, ti keeps its plain t: OH-stee-ah.",
        },
        {
          kind: "choice",
          q: "Which respelling is right?",
          la: "descéndit",
          options: ["des-KEN-dit", "deh-SEN-deet", "deh-SHEN-deet", "des-CHEN-deet"],
          answer: 2,
          why: "Sc before e is sh: deh-SHEN-deet.",
        },
      ],
    },
    {
      slug: "syllables-and-stress",
      title: "Where the stress falls",
      goal: "Find the stressed syllable in any Latin word, with or without the printed accent.",
      art: "coronationAngelico",
      minutes: 8,
      blocks: [
        {
          kind: "text",
          body: [
            "Your missal does most of this work for you. In words of three or more syllables it prints an acute accent over the vowel to stress: *Dóminus*, *peccáta*, *sæculórum*.",
            "A word has as many syllables as it has vowel sounds. Count the vowels, treat *æ*, *œ* and *au* as one each, and you have the number.",
          ],
        },
        {
          kind: "table",
          caption: "Breaking words into syllables",
          columns: ["Word", "Syllables", "Say"],
          rows: [
            ["*nomen*", "*no-men*", "NOH-men"],
            ["*Dóminus*", "*Dó-mi-nus*", "DOH-mee-noos"],
            ["*peccáta*", "*pec-cá-ta*", "pek-KAH-tah"],
            ["*sanctus*", "*sanc-tus*", "SAHNK-toos"],
            ["*omnipoténtem*", "*om-ni-po-tén-tem*", "ohm-nee-poh-TEN-tem"],
          ],
          note: "A single consonant goes with the vowel after it. Double consonants split, and both are heard.",
        },
        {
          kind: "text",
          heading: "The rule behind the accents",
          body: [
            "**One syllable:** no question. **Two syllables:** always the first, so missals print no accent. *Pater* is PAH-tehr, *ora* is OH-rah.",
            "**Three or more:** the stress falls on the second-to-last syllable if that syllable is heavy, and otherwise on the one before it. It never falls on the last. A syllable is heavy when it ends in a consonant (*ex-cél-sis*), holds *æ*, *œ* or *au*, or has a vowel that is long by nature.",
            "You cannot see that last kind of length on the page. That is why the accent is printed, and why it pays to read it.",
          ],
        },
        {
          kind: "rule",
          body: "The stress can move when an ending changes: *Dóminus* but *Dominórum*, *peccátum* but *peccatórum*, *orátio* but *oratiónem*.",
        },
        {
          kind: "examples",
          heading: "From the Mass",
          items: [
            { la: "Et in sǽcula sæculórum. Amen.", en: "World without end. Amen.", note: "Sǽcula stresses the first syllable, sæculórum the third." },
            { la: "In remissiónem peccatórum.", en: "For the remission of sins." },
            { la: "Miserére nobis.", en: "Have mercy on us.", note: "mee-seh-REH-reh, not mih-ZEHR-eh-reh." },
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          q: "Missals print no accent on this word. Which syllable is stressed?",
          la: "Pater",
          options: ["The first", "The second", "Neither"],
          answer: 0,
          why: "Two-syllable words always stress the first: PAH-tehr.",
        },
        {
          kind: "choice",
          q: "How is this word stressed?",
          la: "Miserére",
          options: ["MEE-seh-reh-reh", "mee-SEH-reh-reh", "mee-seh-REH-reh", "mee-seh-reh-REH"],
          answer: 2,
          why: "The accent marks the second-to-last syllable. Latin never stresses the last.",
        },
        {
          kind: "choice",
          q: "How many syllables?",
          la: "sæculórum",
          options: ["Three", "Four", "Five"],
          answer: 1,
          why: "Sæ-cu-ló-rum. Æ counts as one vowel.",
        },
        {
          kind: "tap",
          q: "Tap the word stressed on its first syllable.",
          la: "remissiónem peccatórum Dómine",
          answer: ["Dómine"],
          why: "DOH-mee-neh. The others carry the accent on the second-to-last syllable.",
        },
        {
          kind: "choice",
          q: "Dóminus becomes Dominórum. What moved the stress?",
          options: [
            "The meaning changed",
            "The new ending made the second-to-last syllable long",
            "Plurals are always stressed at the end",
          ],
          answer: 1,
          why: "The ó in -órum is long, so the second-to-last syllable takes the stress.",
        },
      ],
    },
  ],
};
