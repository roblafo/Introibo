/** Questions for the Response Trainer. */

export interface ResponseItem {
  id: string;
  /** The moment in the Mass. */
  when: string;
  priest: string;
  priestEn: string;
  response: string;
  responseEn: string;
}

export const RESPONSES: ResponseItem[] = [
  { id: "r-introibo", when: "Foot of the altar", priest: "Introíbo ad altáre Dei.", priestEn: "I will go in unto the altar of God.", response: "Ad Deum, qui lætíficat iuventútem meam.", responseEn: "Unto God, who giveth joy to my youth." },
  { id: "r-gloria-patri", when: "End of Psalm 42", priest: "Glória Patri, et Fílio, et Spirítui Sancto.", priestEn: "Glory be to the Father, and to the Son, and to the Holy Ghost.", response: "Sicut erat in princípio, et nunc, et semper, et in sǽcula sæculórum. Amen.", responseEn: "As it was in the beginning, is now, and ever shall be, world without end. Amen." },
  { id: "r-adiutorium", when: "Before the Confíteor", priest: "Adiutórium nostrum in nómine Dómini.", priestEn: "Our help is in the name of the Lord.", response: "Qui fecit cælum et terram.", responseEn: "Who made heaven and earth." },
  { id: "r-deus-tu", when: "After the absolution", priest: "Deus, tu convérsus vivificábis nos.", priestEn: "Thou wilt turn, O God, and bring us to life.", response: "Et plebs tua lætábitur in te.", responseEn: "And Thy people shall rejoice in Thee." },
  { id: "r-ostende", when: "After the absolution", priest: "Osténde nobis, Dómine, misericórdiam tuam.", priestEn: "Show us, O Lord, Thy mercy.", response: "Et salutáre tuum da nobis.", responseEn: "And grant us Thy salvation." },
  { id: "r-exaudi", when: "Before the priest goes up", priest: "Dómine, exáudi oratiónem meam.", priestEn: "O Lord, hear my prayer.", response: "Et clamor meus ad te véniat.", responseEn: "And let my cry come unto Thee." },
  { id: "r-vobiscum", when: "Throughout the Mass", priest: "Dóminus vobíscum.", priestEn: "The Lord be with you.", response: "Et cum spíritu tuo.", responseEn: "And with thy spirit." },
  { id: "r-kyrie", when: "Kýrie, second response", priest: "Kýrie, eléison.", priestEn: "Lord, have mercy (the third time).", response: "Christe, eléison.", responseEn: "Christ, have mercy." },
  { id: "r-epistle", when: "End of the Epistle", priest: "(The Epistle ends.)", priestEn: "The server answers for all.", response: "Deo grátias.", responseEn: "Thanks be to God." },
  { id: "r-gospel", when: "Announcing the Gospel", priest: "Sequéntia sancti Evangélii secúndum Matthǽum.", priestEn: "A continuation of the holy Gospel according to Matthew.", response: "Glória tibi, Dómine.", responseEn: "Glory be to Thee, O Lord." },
  { id: "r-gospel-end", when: "End of the Gospel", priest: "(The Gospel ends.)", priestEn: "The server answers for all.", response: "Laus tibi, Christe.", responseEn: "Praise be to Thee, O Christ." },
  { id: "r-orate", when: "End of the Offertory", priest: "Oráte, fratres: ut meum ac vestrum sacrifícium acceptábile fiat apud Deum Patrem omnipoténtem.", priestEn: "Pray, brethren, that my sacrifice and yours may be acceptable to God the Father almighty.", response: "Suscípiat Dóminus sacrifícium de mánibus tuis ad laudem et glóriam nóminis sui, ad utilitátem quoque nostram, totiúsque Ecclésiæ suæ sanctæ.", responseEn: "May the Lord receive the sacrifice from thy hands, to the praise and glory of His name, to our benefit also, and to that of all His holy Church." },
  { id: "r-saecula", when: "Before the Preface", priest: "Per ómnia sǽcula sæculórum.", priestEn: "World without end.", response: "Amen.", responseEn: "Amen." },
  { id: "r-sursum", when: "Preface dialogue", priest: "Sursum corda.", priestEn: "Lift up your hearts.", response: "Habémus ad Dóminum.", responseEn: "We have lifted them up to the Lord." },
  { id: "r-gratias", when: "Preface dialogue", priest: "Grátias agámus Dómino Deo nostro.", priestEn: "Let us give thanks to the Lord our God.", response: "Dignum et iustum est.", responseEn: "It is meet and just." },
  { id: "r-pater", when: "End of the Pater noster", priest: "Et ne nos indúcas in tentatiónem.", priestEn: "And lead us not into temptation.", response: "Sed líbera nos a malo.", responseEn: "But deliver us from evil." },
  { id: "r-pax", when: "Before the Agnus Dei", priest: "Pax Dómini sit semper vobíscum.", priestEn: "The peace of the Lord be always with you.", response: "Et cum spíritu tuo.", responseEn: "And with thy spirit." },
  { id: "r-ecce", when: "Before Communion", priest: "Ecce Agnus Dei, ecce qui tollit peccáta mundi.", priestEn: "Behold the Lamb of God, behold Him who taketh away the sins of the world.", response: "Dómine, non sum dignus, ut intres sub tectum meum: sed tantum dic verbo, et sanábitur ánima mea.", responseEn: "Lord, I am not worthy that Thou shouldst enter under my roof: but only say the word, and my soul shall be healed." },
  { id: "r-ite", when: "The dismissal", priest: "Ite, Missa est.", priestEn: "Go, it is the dismissal.", response: "Deo grátias.", responseEn: "Thanks be to God." },
  { id: "r-benedicat", when: "The last blessing", priest: "Benedícat vos omnípotens Deus, Pater, et Fílius, et Spíritus Sanctus.", priestEn: "May almighty God bless you, the Father, and the Son, and the Holy Ghost.", response: "Amen.", responseEn: "Amen." },
];

export interface DrillItem {
  id: string;
  q: string;
  la: string;
  /** The word under discussion, exactly as it appears in the line. */
  focus: string;
  options: string[];
  answer: string;
  why: string;
}

const CASES = ["Nominative", "Genitive", "Dative", "Accusative", "Ablative", "Vocative"];
/** Six cases, trimmed to four: the right one and three others in a fixed order. */
const caseOptions = (answer: string, ...others: string[]) =>
  CASES.filter((c) => c === answer || others.includes(c));

export const DRILLS: DrillItem[] = [
  { id: "g-peccatorum", q: "Which case is this?", la: "in remissiónem peccatórum", focus: "peccatórum", options: caseOptions("Genitive", "Accusative", "Ablative", "Nominative"), answer: "Genitive", why: "Of sins. Second declension genitive plural ends in -órum." },
  { id: "g-domine", q: "Which case is this?", la: "Dómine, exáudi oratiónem meam", focus: "Dómine", options: caseOptions("Vocative", "Nominative", "Ablative", "Genitive"), answer: "Vocative", why: "The Lord is being called on. Nouns in -us take -e." },
  { id: "g-dominum", q: "Which case is this?", la: "Habémus ad Dóminum", focus: "Dóminum", options: caseOptions("Accusative", "Nominative", "Genitive", "Dative"), answer: "Accusative", why: "The preposition ad is always followed by the accusative." },
  { id: "g-spiritu", q: "Which case is this?", la: "Et cum spíritu tuo", focus: "spíritu", options: caseOptions("Ablative", "Dative", "Accusative", "Nominative"), answer: "Ablative", why: "Cum takes the ablative. The dative would be spirítui." },
  { id: "g-deo", q: "Which case is this?", la: "Deo grátias", focus: "Deo", options: caseOptions("Dative", "Genitive", "Accusative", "Vocative"), answer: "Dative", why: "Thanks to God. The dative answers to whom." },
  { id: "g-mundi", q: "Which case is this?", la: "qui tollis peccáta mundi", focus: "mundi", options: caseOptions("Genitive", "Dative", "Nominative", "Ablative"), answer: "Genitive", why: "The sins of the world." },
  { id: "g-peccata", q: "Which case is this?", la: "qui tollis peccáta mundi", focus: "peccáta", options: caseOptions("Accusative", "Nominative", "Vocative", "Ablative"), answer: "Accusative", why: "The object of tollis. Neuter plurals end in -a." },
  { id: "g-spiritus", q: "Which case is this?", la: "In nómine Patris, et Fílii, et Spíritus Sancti", focus: "Spíritus", options: caseOptions("Genitive", "Nominative", "Vocative", "Accusative"), answer: "Genitive", why: "Of the Holy Ghost. Fourth declension genitive is also -us, and Sancti confirms it." },
  { id: "g-nomine", q: "Which case is this?", la: "qui venit in nómine Dómini", focus: "nómine", options: caseOptions("Ablative", "Accusative", "Dative", "Nominative"), answer: "Ablative", why: "In with no movement takes the ablative: stem nomin- plus -e." },
  { id: "g-caelum", q: "Why the accusative here?", la: "Et ascéndit in cælum", focus: "cælum", options: ["He moves into heaven", "Heaven is the subject", "He is in heaven already", "It is plural"], answer: "He moves into heaven", why: "In with the accusative means into." },
  { id: "g-fili", q: "Which case is this?", la: "Dómine Fili unigénite", focus: "Fili", options: caseOptions("Vocative", "Genitive", "Dative", "Nominative"), answer: "Vocative", why: "Nouns in -ius shorten to -i when called on. The genitive is Fílii." },
  { id: "g-patri", q: "Which case is this?", la: "Glória Patri, et Fílio", focus: "Patri", options: caseOptions("Dative", "Genitive", "Ablative", "Accusative"), answer: "Dative", why: "Glory to the Father. The genitive would be Patris." },
  { id: "g-culpa", q: "Which case is this?", la: "mea máxima culpa", focus: "culpa", options: caseOptions("Ablative", "Nominative", "Vocative", "Genitive"), answer: "Ablative", why: "Through my fault. An ablative of cause, with no preposition." },
  { id: "g-hominibus", q: "What number is this?", la: "pax homínibus bonæ voluntátis", focus: "homínibus", options: ["Singular", "Plural"], answer: "Plural", why: "The ending -ibus is always plural: to men." },
  { id: "g-bonae", q: "Which word does this describe?", la: "pax homínibus bonæ voluntátis", focus: "bonæ", options: ["pax", "homínibus", "voluntátis"], answer: "voluntátis", why: "Both are genitive singular feminine: of good will." },
  { id: "g-introibo", q: "Which tense is this?", la: "Introíbo ad altáre Dei", focus: "Introíbo", options: ["Present", "Imperfect", "Future", "Perfect"], answer: "Future", why: "The ending -bo: I will go in." },
  { id: "g-erat", q: "Which tense is this?", la: "Sicut erat in princípio", focus: "erat", options: ["Present", "Imperfect", "Future", "Perfect"], answer: "Imperfect", why: "Erat, it was. Erit would be future." },
  { id: "g-peccavi", q: "Which tense is this?", la: "quia peccávi nimis", focus: "peccávi", options: ["Present", "Imperfect", "Future", "Perfect"], answer: "Perfect", why: "Stem peccav- with the perfect ending -i: I have sinned." },
  { id: "g-resurrexit", q: "Which tense is this?", la: "Et resurréxit tértia die", focus: "resurréxit", options: ["Present", "Imperfect", "Future", "Perfect"], answer: "Perfect", why: "He rose again, once and for all. The present is resúrgit." },
  { id: "g-erit", q: "Which tense is this?", la: "cuius regni non erit finis", focus: "erit", options: ["Present", "Imperfect", "Future", "Perfect"], answer: "Future", why: "There will be no end." },
  { id: "g-orate", q: "Who is being addressed?", la: "Oráte, fratres", focus: "Oráte", options: ["One person", "More than one", "Nobody: it is a statement"], answer: "More than one", why: "The plural imperative ends in -te." },
  { id: "g-tollis", q: "Who is acting?", la: "Agnus Dei, qui tollis peccáta mundi", focus: "tollis", options: ["I", "Thou", "He", "They"], answer: "Thou", why: "The ending -s is second person singular." },
  { id: "g-laudamus", q: "Who is acting?", la: "Laudámus te", focus: "Laudámus", options: ["I", "You (all)", "We", "They"], answer: "We", why: "The ending -mus always means we." },
  { id: "g-adveniat", q: "Which mood is this?", la: "Advéniat regnum tuum", focus: "Advéniat", options: ["Indicative: a fact", "Imperative: a command", "Subjunctive: a wish"], answer: "Subjunctive: a wish", why: "May Thy kingdom come. The indicative is ádvenit." },
  { id: "g-libera", q: "Which mood is this?", la: "Sed líbera nos a malo", focus: "líbera", options: ["Indicative: a fact", "Imperative: a command", "Subjunctive: a wish"], answer: "Imperative: a command", why: "Deliver us! First conjugation singular imperative, -a." },
  { id: "g-adoratur", q: "Active or passive?", la: "qui cum Patre et Fílio simul adorátur", focus: "adorátur", options: ["Active: He adores", "Passive: He is adored"], answer: "Passive: He is adored", why: "The ending -tur is passive." },
  { id: "g-factum", q: "What does the pair factum est mean?", la: "Et Verbum caro factum est", focus: "factum", options: ["is making", "was made", "will be made", "made (something)"], answer: "was made", why: "A participle with est makes the perfect passive." },
  { id: "g-quem", q: "Why quem and not qui?", la: "per quem ómnia facta sunt", focus: "quem", options: ["Per takes the accusative", "It is plural", "It is feminine", "It asks a question"], answer: "Per takes the accusative", why: "The relative pronoun takes its case from its own clause." },
  { id: "g-dimissis", q: "What is this construction?", la: "dimíssis peccátis vestris, perdúcat vos", focus: "dimíssis", options: ["Ablative absolute", "Accusative after a preposition", "Vocative", "Purpose clause"], answer: "Ablative absolute", why: "Noun and participle in the ablative, standing apart: with your sins forgiven." },
  { id: "g-sanctam", q: "Which noun does this describe?", la: "Et unam, sanctam, cathólicam et apostólicam Ecclésiam", focus: "sanctam", options: ["Ecclésiam", "unam", "cathólicam"], answer: "Ecclésiam", why: "The three others are adjectives too. All four describe the Church." },
];

export type TrainerMode = "responses" | "grammar" | "mixed";
export const ROUND_LENGTH = 10;
