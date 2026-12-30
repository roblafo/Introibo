/**
 * The flashcard deck. Headword, meaning and part of speech come from the
 * lexicon, so a correction there reaches the cards too. Card ids are saved with
 * each learner's progress: never reuse or rename one.
 */
import { LEMMAS, partOfSpeech, type LemmaId } from "./lexicon";

export const THEMES = [
  "God and heaven",
  "Sin and mercy",
  "Prayer and praise",
  "The altar and the Creed",
  "People and saints",
  "World and time",
  "Joining words",
] as const;
export type Theme = (typeof THEMES)[number];

export interface Flashcard {
  id: string;
  theme: Theme;
  pos: string;
  head: string;
  meaning: string;
  exampleLa: string;
  exampleEn: string;
}

type Row = [lemma: LemmaId, exampleLa: string, exampleEn: string];

const rows: Record<Theme, Row[]> = {
  "God and heaven": [
    ["deus", "Deum de Deo", "God of God"],
    ["dominus", "Dóminus vobíscum", "the Lord be with you"],
    ["pater", "in nómine Patris", "in the name of the Father"],
    ["filius", "Fílium Dei unigénitum", "the only-begotten Son of God"],
    ["spiritus", "Cum Sancto Spíritu", "with the Holy Ghost"],
    ["caelum", "qui es in cælis", "who art in heaven"],
    ["gloria", "Glória in excélsis Deo", "glory to God in the highest"],
    ["regnum", "advéniat regnum tuum", "Thy kingdom come"],
    ["lux", "Emítte lucem tuam", "send forth Thy light"],
    ["sanctus", "Sanctus, Sanctus, Sanctus", "holy, holy, holy"],
    ["omnipotens", "Patrem omnipoténtem", "the Father almighty"],
    ["aeternus", "ad vitam ætérnam", "to life everlasting"],
  ],
  "Sin and mercy": [
    ["peccatum", "remissiónem peccatórum", "the remission of sins"],
    ["pecco", "quia peccávi nimis", "that I have sinned exceedingly"],
    ["culpa", "mea máxima culpa", "through my most grievous fault"],
    ["misericordia", "Osténde nobis misericórdiam tuam", "show us Thy mercy"],
    ["misereor", "miserére nobis", "have mercy on us"],
    ["remissio", "in remissiónem peccatórum", "for the remission of sins"],
    ["dimitto", "dimítte nobis débita nostra", "forgive us our trespasses"],
    ["libero", "líbera nos a malo", "deliver us from evil"],
    ["tentatio", "ne nos indúcas in tentatiónem", "lead us not into temptation"],
    ["malum", "a malo", "from evil"],
    ["salus", "propter nostram salútem", "for our salvation"],
  ],
  "Prayer and praise": [
    ["oro", "Ora pro nobis", "pray for us"],
    ["oratio", "exáudi oratiónem meam", "hear my prayer"],
    ["laudo", "Laudámus te", "we praise Thee"],
    ["benedico", "Benedícimus te", "we bless Thee"],
    ["adoro", "Adorámus te", "we adore Thee"],
    ["gratia", "Grátias ágimus tibi", "we give Thee thanks"],
    ["exaudio", "Dómine, exáudi", "O Lord, hear"],
    ["do", "Panem nostrum da nobis", "give us our bread"],
    ["clamo", "Ad te clamámus", "to thee do we cry"],
    ["dignus", "Dignum et iustum est", "it is meet and just"],
    ["nomen", "sanctificétur nomen tuum", "hallowed be Thy name"],
  ],
  "The altar and the Creed": [
    ["altare", "Introíbo ad altáre Dei", "I will go in unto the altar of God"],
    ["sacrificium", "Suscípiat Dóminus sacrifícium", "may the Lord receive the sacrifice"],
    ["agnus", "Agnus Dei", "Lamb of God"],
    ["corpus", "Corpus Dómini nostri", "the Body of our Lord"],
    ["sanguis", "Sanguis Christi", "Blood of Christ"],
    ["panis", "Panem nostrum quotidiánum", "our daily bread"],
    ["credo", "Credo in unum Deum", "I believe in one God"],
    ["ecclesia", "apostólicam Ecclésiam", "the apostolic Church"],
    ["verbum", "Et Verbum caro factum est", "and the Word was made flesh"],
    ["caro", "Verbum caro factum est", "the Word was made flesh"],
    ["crux", "per passiónem eius et crucem", "by His Passion and Cross"],
    ["resurrectio", "resurrectiónem mortuórum", "the resurrection of the dead"],
  ],
  "People and saints": [
    ["homo", "propter nos hómines", "for us men"],
    ["virgo", "ex María Vírgine", "of the Virgin Mary"],
    ["mater", "Mater Dei", "Mother of God"],
    ["frater", "Oráte, fratres", "pray, brethren"],
    ["anima", "sanábitur ánima mea", "my soul shall be healed"],
    ["cor", "Sursum corda", "lift up your hearts"],
    ["peccator", "pro nobis peccatóribus", "for us sinners"],
    ["beatus", "beátæ Maríæ semper Vírgini", "to blessed Mary ever Virgin"],
    ["angelus", "Ángelus Dómini", "the Angel of the Lord"],
  ],
  "World and time": [
    ["mundus", "peccáta mundi", "the sins of the world"],
    ["terra", "et in terra pax", "and on earth peace"],
    ["pax", "dona nobis pacem", "grant us peace"],
    ["vita", "vitam ventúri sǽculi", "the life of the world to come"],
    ["mors", "in hora mortis nostræ", "at the hour of our death"],
    ["saeculum", "in sǽcula sæculórum", "for ever and ever"],
    ["dies", "tértia die", "on the third day"],
    ["voluntas", "Fiat volúntas tua", "Thy will be done"],
    ["omnis", "ante ómnia sǽcula", "before all ages"],
    ["semper", "et nunc, et semper", "now and always"],
    ["nunc", "nunc et in hora mortis", "now and at the hour of death"],
  ],
  "Joining words": [
    ["qui", "qui tollis peccáta mundi", "who takest away the sins of the world"],
    ["cum", "et cum spíritu tuo", "and with thy spirit"],
    ["per", "per ómnia sǽcula", "through all ages"],
    ["pro", "ora pro nobis", "pray for us"],
    ["propter", "propter nostram salútem", "for our salvation"],
    ["sicut", "sicut in cælo et in terra", "on earth as it is in heaven"],
    ["quia", "Quia tu es, Deus", "for Thou, O God, art"],
    ["ut", "ut intres sub tectum meum", "that Thou shouldst enter under my roof"],
    ["sum", "non sum dignus", "I am not worthy"],
  ],
};

export const FLASHCARDS: Flashcard[] = THEMES.flatMap((theme) =>
  rows[theme].map(([lemma, exampleLa, exampleEn]) => {
    const [head, cls, meaning] = LEMMAS[lemma];
    return { id: lemma, theme, pos: partOfSpeech(cls), head, meaning, exampleLa, exampleEn };
  }),
);
