import type { LatinText } from "../types";

export const orateFratres: LatinText = {
  slug: "orate-fratres",
  title: "Oráte, fratres",
  english: "Pray, Brethren",
  intro:
    "At the end of the Offertory the priest turns to the people and asks their prayers. The reply, the Suscípiat, is one of the longest the servers learn by heart.",
  art: "christmasMass",
  lines: [
    {
      id: "orate-1",
      speaker: "priest",
      la: "Oráte, fratres: ut meum ac vestrum sacrifícium~nom acceptábile fiat apud Deum Patrem omnipoténtem.",
      en: "Pray, brethren, that my sacrifice and yours may be acceptable to God the Father almighty.",
    },
    {
      id: "orate-2",
      speaker: "server",
      la: "Suscípiat Dóminus sacrifícium de mánibus tuis",
      en: "May the Lord receive the sacrifice from thy hands,",
    },
    {
      id: "orate-3",
      speaker: "server",
      la: "ad laudem et glóriam nóminis sui,",
      en: "to the praise and glory of His name,",
    },
    {
      id: "orate-4",
      speaker: "server",
      la: "ad utilitátem quoque nostram, totiúsque Ecclésiæ suæ sanctæ.",
      en: "to our benefit also, and to that of all His holy Church.",
    },
    { id: "orate-5", speaker: "priest", la: "Amen.", en: "Amen.", rubric: "In a low voice" },
  ],
};

export const prefatio: LatinText = {
  slug: "preface-dialogue",
  title: "Sursum corda",
  english: "The Preface Dialogue",
  intro:
    "Among the oldest words of the Roman Mass, quoted by St Cyprian in the third century. They open the Preface, which leads into the Sanctus.",
  art: "disputa",
  lines: [
    { id: "preface-1", speaker: "priest", la: "Per ómnia sǽcula sæculórum.", en: "World without end." },
    { id: "preface-2", speaker: "server", la: "Amen.", en: "Amen." },
    { id: "preface-3", speaker: "priest", la: "Dóminus vobíscum.", en: "The Lord be with you." },
    { id: "preface-4", speaker: "server", la: "Et cum spíritu tuo.", en: "And with thy spirit." },
    { id: "preface-5", speaker: "priest", la: "Sursum corda.", en: "Lift up your hearts." },
    { id: "preface-6", speaker: "server", la: "Habémus ad Dóminum.", en: "We have lifted them up to the Lord." },
    {
      id: "preface-7",
      speaker: "priest",
      la: "Grátias agámus Dómino Deo~dat nostro.",
      en: "Let us give thanks to the Lord our God.",
    },
    { id: "preface-8", speaker: "server", la: "Dignum et iustum est.", en: "It is meet and just." },
  ],
};

export const sanctus: LatinText = {
  slug: "sanctus",
  title: "Sanctus",
  english: "Holy, Holy, Holy",
  intro:
    "The song of the Seraphim in Isaias, joined to the crowd's cry on Palm Sunday. The bell rings three times and all kneel for the Canon.",
  art: "ghent",
  lines: [
    {
      id: "sanctus-1",
      speaker: "all",
      la: "Sanctus, Sanctus, Sanctus Dóminus, Deus Sábaoth.",
      en: "Holy, holy, holy, Lord God of hosts.",
    },
    {
      id: "sanctus-2",
      speaker: "all",
      la: "Pleni sunt cæli~nom et terra~nom glória~abl tua~abl.",
      en: "Heaven and earth are full of Thy glory.",
    },
    { id: "sanctus-3", speaker: "all", la: "Hosánna in excélsis.", en: "Hosanna in the highest." },
    {
      id: "sanctus-4",
      speaker: "all",
      la: "Benedíctus, ✠ qui venit in nómine Dómini.",
      en: "Blessed ✠ is He that cometh in the name of the Lord.",
    },
    { id: "sanctus-5", speaker: "all", la: "Hosánna in excélsis.", en: "Hosanna in the highest." },
  ],
};

export const paterNosterMass: LatinText = {
  slug: "pater-noster-at-mass",
  title: "Pater noster",
  english: "The Our Father at Mass",
  intro:
    "At Low Mass and High Mass the priest says or sings the prayer alone, and the people answer with its last petition: Sed líbera nos a malo.",
  art: "jerome",
  lines: [
    {
      id: "paterm-1",
      speaker: "priest",
      la: "Orémus. Præcéptis salutáribus móniti, et divína~abl institutióne formáti, audémus dícere:",
      en: "Let us pray. Taught by saving precepts, and following the divine instruction, we make bold to say:",
    },
    {
      id: "paterm-2",
      speaker: "priest",
      la: "Pater~voc noster~voc, qui es in cælis: sanctificétur nomen tuum~nom:",
      en: "Our Father, who art in heaven, hallowed be Thy name:",
    },
    {
      id: "paterm-3",
      speaker: "priest",
      la: "advéniat regnum tuum~nom: fiat volúntas tua, sicut in cælo et in terra.",
      en: "Thy kingdom come: Thy will be done on earth as it is in heaven.",
    },
    {
      id: "paterm-4",
      speaker: "priest",
      la: "Panem nostrum~acc quotidiánum da nobis~dat hódie:",
      en: "Give us this day our daily bread:",
    },
    {
      id: "paterm-5",
      speaker: "priest",
      la: "et dimítte nobis~dat débita nostra~acc, sicut et nos~nom dimíttimus debitóribus nostris~dat:",
      en: "and forgive us our trespasses, as we forgive those who trespass against us:",
    },
    {
      id: "paterm-6",
      speaker: "priest",
      la: "et ne nos~acc indúcas in~acc tentatiónem:",
      en: "and lead us not into temptation:",
    },
    { id: "paterm-7", speaker: "server", la: "Sed líbera nos~acc a malo.", en: "But deliver us from evil." },
    { id: "paterm-8", speaker: "priest", la: "Amen.", en: "Amen.", rubric: "In a low voice" },
  ],
};

export const agnusDei: LatinText = {
  slug: "agnus-dei",
  title: "Agnus Dei",
  english: "Lamb of God",
  intro:
    "The priest strikes his breast at each petition. In Requiem Masses the endings change to dona eis réquiem.",
  art: "ghent",
  lines: [
    {
      id: "agnus-1",
      speaker: "priest",
      la: "Pax Dómini sit semper vobíscum.",
      en: "The peace of the Lord be always with you.",
    },
    { id: "agnus-2", speaker: "server", la: "Et cum spíritu tuo.", en: "And with thy spirit." },
    {
      id: "agnus-3",
      speaker: "all",
      la: "Agnus~voc Dei, qui tollis peccáta mundi: miserére nobis~dat.",
      en: "Lamb of God, who takest away the sins of the world, have mercy on us.",
    },
    {
      id: "agnus-4",
      speaker: "all",
      la: "Agnus~voc Dei, qui tollis peccáta mundi: miserére nobis~dat.",
      en: "Lamb of God, who takest away the sins of the world, have mercy on us.",
    },
    {
      id: "agnus-5",
      speaker: "all",
      la: "Agnus~voc Dei, qui tollis peccáta mundi: dona nobis~dat pacem.",
      en: "Lamb of God, who takest away the sins of the world, grant us peace.",
    },
  ],
};

export const nonSumDignus: LatinText = {
  slug: "domine-non-sum-dignus",
  title: "Dómine, non sum dignus",
  english: "Lord, I Am Not Worthy",
  intro:
    "The words of the centurion in the Gospel, with one change: he said my servant, and the Church says my soul. Said three times, striking the breast.",
  art: "emmaus",
  lines: [
    {
      id: "dignus-1",
      speaker: "priest",
      la: "Ecce Agnus Dei, ecce qui tollit peccáta mundi.",
      en: "Behold the Lamb of God, behold Him who taketh away the sins of the world.",
      rubric: "Before the Communion of the faithful",
    },
    {
      id: "dignus-2",
      speaker: "all",
      la: "Dómine, non sum dignus, ut intres sub~acc tectum meum~acc:",
      en: "Lord, I am not worthy that Thou shouldst enter under my roof:",
      rubric: "Three times",
    },
    {
      id: "dignus-3",
      speaker: "all",
      la: "sed tantum dic verbo, et sanábitur ánima mea.",
      en: "but only say the word, and my soul shall be healed.",
    },
    {
      id: "dignus-4",
      speaker: "priest",
      la: "Corpus Dómini nostri~gen Iesu Christi custódiat ánimam tuam in~acc vitam ætérnam. Amen.",
      en: "May the Body of our Lord Jesus Christ preserve thy soul unto life everlasting. Amen.",
      rubric: "The priest to each communicant, who does not answer",
    },
  ],
};

export const iteMissaEst: LatinText = {
  slug: "ite-missa-est",
  title: "Ite, Missa est",
  english: "Dismissal and Blessing",
  intro:
    "Mass takes its name from these words. Kneel for the blessing, then stand for the Last Gospel, which ends with Deo grátias.",
  art: "transfiguration",
  lines: [
    { id: "ite-1", speaker: "priest", la: "Dóminus vobíscum.", en: "The Lord be with you." },
    { id: "ite-2", speaker: "server", la: "Et cum spíritu tuo.", en: "And with thy spirit." },
    { id: "ite-3", speaker: "priest", la: "Ite, Missa est.", en: "Go, it is the dismissal." },
    { id: "ite-4", speaker: "server", la: "Deo~dat grátias.", en: "Thanks be to God." },
    {
      id: "ite-5",
      speaker: "priest",
      la: "Benedícat vos~acc omnípotens Deus, Pater, et Fílius, ✠ et Spíritus Sanctus.",
      en: "May almighty God bless you, the Father, and the Son, ✠ and the Holy Ghost.",
    },
    { id: "ite-6", speaker: "server", la: "Amen.", en: "Amen." },
  ],
};
