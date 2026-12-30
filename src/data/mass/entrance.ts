import type { LatinText } from "../types";

export const signumCrucis: LatinText = {
  slug: "signum-crucis",
  title: "Signum Crucis",
  english: "The Sign of the Cross",
  intro:
    "The priest begins at the foot of the altar with the Sign of the Cross. Every name in it is in the genitive: in the name of whom?",
  art: "crucified",
  lines: [
    {
      id: "signum-1",
      speaker: "priest",
      la: "In nómine Patris, et Fílii, ✠ et Spíritus~gen Sancti.",
      en: "In the name of the Father, and of the Son, ✠ and of the Holy Ghost.",
    },
    { id: "signum-2", speaker: "server", la: "Amen.", en: "Amen." },
  ],
};

export const adAltare: LatinText = {
  slug: "prayers-at-the-foot-of-the-altar",
  title: "Introíbo ad altáre Dei",
  english: "Prayers at the Foot of the Altar",
  intro:
    "Priest and server say Psalm 42 in alternation before going up to the altar. The psalm is left out in Requiem Masses and in Passiontide.",
  art: "christmasMass",
  lines: [
    { id: "foot-1", speaker: "priest", la: "Introíbo ad altáre Dei.", en: "I will go in unto the altar of God." },
    {
      id: "foot-2",
      speaker: "server",
      la: "Ad Deum, qui lætíficat iuventútem meam.",
      en: "Unto God, who giveth joy to my youth.",
    },
    {
      id: "foot-3",
      speaker: "priest",
      la: "Iúdica me, Deus~voc, et discérne causam meam de gente non sancta~abl: ab hómine iníquo et dolóso érue me.",
      en: "Judge me, O God, and distinguish my cause from the nation that is not holy: deliver me from the unjust and deceitful man.",
      rubric: "Psalm 42",
    },
    {
      id: "foot-4",
      speaker: "server",
      la: "Quia tu es, Deus~voc, fortitúdo mea: quare me repulísti, et quare tristis incédo, dum afflígit me inimícus?",
      en: "For Thou, O God, art my strength: why hast Thou cast me off, and why do I go sorrowful whilst the enemy afflicteth me?",
    },
    {
      id: "foot-5",
      speaker: "priest",
      la: "Emítte lucem tuam et veritátem tuam: ipsa~npl me deduxérunt et adduxérunt in~acc montem sanctum~acc tuum~acc, et in~acc tabernácula tua~accpl.",
      en: "Send forth Thy light and Thy truth: they have conducted me and brought me unto Thy holy hill, and into Thy tabernacles.",
    },
    {
      id: "foot-6",
      speaker: "server",
      la: "Et introíbo ad altáre Dei: ad Deum, qui lætíficat iuventútem meam.",
      en: "And I will go in unto the altar of God: unto God, who giveth joy to my youth.",
    },
    {
      id: "foot-7",
      speaker: "priest",
      la: "Confitébor tibi in cíthara, Deus~voc, Deus~voc meus~voc: quare tristis es, ánima~voc mea~voc, et quare contúrbas me?",
      en: "To Thee, O God, my God, I will give praise upon the harp: why art thou sad, O my soul, and why dost thou disquiet me?",
    },
    {
      id: "foot-8",
      speaker: "server",
      la: "Spera in Deo~abl, quóniam adhuc confitébor illi~dat: salutáre~n vultus mei, et Deus meus.",
      en: "Hope in God, for I will still give praise to Him: the salvation of my countenance, and my God.",
    },
    {
      id: "foot-9",
      speaker: "priest",
      la: "Glória Patri, et Fílio, et Spirítui Sancto~dat.",
      en: "Glory be to the Father, and to the Son, and to the Holy Ghost.",
    },
    {
      id: "foot-10",
      speaker: "server",
      la: "Sicut erat in princípio, et nunc, et semper, et in~acc sǽcula sæculórum. Amen.",
      en: "As it was in the beginning, is now, and ever shall be, world without end. Amen.",
    },
    { id: "foot-11", speaker: "priest", la: "Introíbo ad altáre Dei.", en: "I will go in unto the altar of God." },
    {
      id: "foot-12",
      speaker: "server",
      la: "Ad Deum, qui lætíficat iuventútem meam.",
      en: "Unto God, who giveth joy to my youth.",
    },
    {
      id: "foot-13",
      speaker: "priest",
      la: "Adiutórium nostrum~nom ✠ in nómine Dómini.",
      en: "Our help ✠ is in the name of the Lord.",
      rubric: "All make the Sign of the Cross",
    },
    { id: "foot-14", speaker: "server", la: "Qui fecit cælum et terram.", en: "Who made heaven and earth." },
  ],
};

export const confiteor: LatinText = {
  slug: "confiteor",
  title: "Confíteor",
  english: "I Confess",
  intro:
    "The priest confesses first, then the servers on behalf of all. This is the servers' form, which ends with tibi, pater and te, pater: to you, Father.",
  art: "prodigal",
  lines: [
    {
      id: "confiteor-1",
      speaker: "server",
      la: "Confíteor Deo omnipoténti, beátæ~dat Maríæ~dat semper Vírgini,",
      en: "I confess to almighty God, to blessed Mary ever Virgin,",
      rubric: "Bowing low",
    },
    {
      id: "confiteor-2",
      speaker: "server",
      la: "beáto Michaéli Archángelo, beáto Ioánni Baptístæ,",
      en: "to blessed Michael the Archangel, to blessed John the Baptist,",
    },
    {
      id: "confiteor-3",
      speaker: "server",
      la: "sanctis~dat Apóstolis Petro et Paulo, ómnibus~dat Sanctis~dat, et tibi, pater~voc:",
      en: "to the holy Apostles Peter and Paul, to all the Saints, and to you, Father,",
    },
    {
      id: "confiteor-4",
      speaker: "server",
      la: "quia peccávi nimis cogitatióne, verbo et ópere:",
      en: "that I have sinned exceedingly in thought, word and deed:",
    },
    {
      id: "confiteor-5",
      speaker: "server",
      la: "mea~abl culpa, mea~abl culpa, mea~abl máxima~abl culpa.",
      en: "through my fault, through my fault, through my most grievous fault.",
      rubric: "Striking the breast three times",
    },
    {
      id: "confiteor-6",
      speaker: "server",
      la: "Ídeo precor beátam Maríam semper Vírginem,",
      en: "Therefore I beseech blessed Mary ever Virgin,",
    },
    {
      id: "confiteor-7",
      speaker: "server",
      la: "beátum Michaélem Archángelum, beátum Ioánnem Baptístam,",
      en: "blessed Michael the Archangel, blessed John the Baptist,",
    },
    {
      id: "confiteor-8",
      speaker: "server",
      la: "sanctos Apóstolos Petrum et Paulum, omnes~acc Sanctos, et te, pater~voc,",
      en: "the holy Apostles Peter and Paul, all the Saints, and you, Father,",
    },
    {
      id: "confiteor-9",
      speaker: "server",
      la: "oráre pro me~abl ad Dóminum, Deum nostrum~acc.",
      en: "to pray to the Lord our God for me.",
    },
    {
      id: "confiteor-10",
      speaker: "priest",
      la: "Misereátur vestri omnípotens Deus, et, dimíssis peccátis vestris, perdúcat vos~acc ad vitam ætérnam.",
      en: "May almighty God have mercy on you, forgive you your sins, and bring you to life everlasting.",
    },
    { id: "confiteor-11", speaker: "server", la: "Amen.", en: "Amen." },
    {
      id: "confiteor-12",
      speaker: "priest",
      la: "Indulgéntiam, ✠ absolutiónem et remissiónem peccatórum nostrórum tríbuat nobis~dat omnípotens et miséricors Dóminus.",
      en: "May the almighty and merciful Lord grant us pardon, ✠ absolution and remission of our sins.",
    },
    { id: "confiteor-13", speaker: "server", la: "Amen.", en: "Amen." },
    {
      id: "confiteor-14",
      speaker: "priest",
      la: "Deus~voc, tu convérsus vivificábis nos~acc.",
      en: "Thou wilt turn, O God, and bring us to life.",
      rubric: "Bowing slightly",
    },
    { id: "confiteor-15", speaker: "server", la: "Et plebs tua lætábitur in te~abl.", en: "And Thy people shall rejoice in Thee." },
    {
      id: "confiteor-16",
      speaker: "priest",
      la: "Osténde nobis~dat, Dómine, misericórdiam tuam.",
      en: "Show us, O Lord, Thy mercy.",
    },
    { id: "confiteor-17", speaker: "server", la: "Et salutáre~acc tuum~accn da nobis~dat.", en: "And grant us Thy salvation." },
    { id: "confiteor-18", speaker: "priest", la: "Dómine, exáudi oratiónem meam.", en: "O Lord, hear my prayer." },
    { id: "confiteor-19", speaker: "server", la: "Et clamor meus ad te véniat.", en: "And let my cry come unto Thee." },
    { id: "confiteor-20", speaker: "priest", la: "Dóminus vobíscum.", en: "The Lord be with you." },
    { id: "confiteor-21", speaker: "server", la: "Et cum spíritu tuo.", en: "And with thy spirit." },
  ],
};

export const kyrie: LatinText = {
  slug: "kyrie",
  title: "Kýrie",
  english: "Lord, Have Mercy",
  intro:
    "Nine petitions, three to each Person of the Trinity. The words are Greek, kept in the Roman Mass from its earliest centuries.",
  art: "kells",
  lines: [
    { id: "kyrie-1", speaker: "priest", la: "Kýrie, eléison.", en: "Lord, have mercy." },
    { id: "kyrie-2", speaker: "server", la: "Kýrie, eléison.", en: "Lord, have mercy." },
    { id: "kyrie-3", speaker: "priest", la: "Kýrie, eléison.", en: "Lord, have mercy." },
    { id: "kyrie-4", speaker: "server", la: "Christe, eléison.", en: "Christ, have mercy." },
    { id: "kyrie-5", speaker: "priest", la: "Christe, eléison.", en: "Christ, have mercy." },
    { id: "kyrie-6", speaker: "server", la: "Christe, eléison.", en: "Christ, have mercy." },
    { id: "kyrie-7", speaker: "priest", la: "Kýrie, eléison.", en: "Lord, have mercy." },
    { id: "kyrie-8", speaker: "server", la: "Kýrie, eléison.", en: "Lord, have mercy." },
    { id: "kyrie-9", speaker: "priest", la: "Kýrie, eléison.", en: "Lord, have mercy." },
  ],
};

export const gloria: LatinText = {
  slug: "gloria",
  title: "Glória in excélsis",
  english: "Glory to God in the Highest",
  intro:
    "The hymn of the angels at Bethlehem, said on Sundays outside Advent, Septuagesima and Lent, and on feasts.",
  art: "coronationAngelico",
  lines: [
    { id: "gloria-1", speaker: "priest", la: "Glória in excélsis Deo.", en: "Glory to God in the highest." },
    {
      id: "gloria-2",
      speaker: "all",
      la: "Et in terra pax homínibus bonæ voluntátis.",
      en: "And on earth peace to men of good will.",
    },
    {
      id: "gloria-3",
      speaker: "all",
      la: "Laudámus te. Benedícimus te. Adorámus te. Glorificámus te.",
      en: "We praise Thee. We bless Thee. We adore Thee. We glorify Thee.",
    },
    {
      id: "gloria-4",
      speaker: "all",
      la: "Grátias ágimus tibi propter magnam glóriam tuam.",
      en: "We give Thee thanks for Thy great glory.",
    },
    {
      id: "gloria-5",
      speaker: "all",
      la: "Dómine Deus~voc, Rex~voc cæléstis~voc, Deus~voc Pater~voc omnípotens~voc.",
      en: "O Lord God, heavenly King, God the Father almighty.",
    },
    {
      id: "gloria-6",
      speaker: "all",
      la: "Dómine Fili unigénite, Iesu~voc Christe.",
      en: "O Lord Jesus Christ, the only-begotten Son.",
    },
    {
      id: "gloria-7",
      speaker: "all",
      la: "Dómine Deus~voc, Agnus~voc Dei, Fílius~voc Patris.",
      en: "O Lord God, Lamb of God, Son of the Father.",
    },
    {
      id: "gloria-8",
      speaker: "all",
      la: "Qui tollis peccáta mundi, miserére nobis~dat.",
      en: "Thou who takest away the sins of the world, have mercy on us.",
    },
    {
      id: "gloria-9",
      speaker: "all",
      la: "Qui tollis peccáta mundi, súscipe deprecatiónem nostram.",
      en: "Thou who takest away the sins of the world, receive our prayer.",
    },
    {
      id: "gloria-10",
      speaker: "all",
      la: "Qui sedes ad déxteram Patris, miserére nobis~dat.",
      en: "Thou who sittest at the right hand of the Father, have mercy on us.",
    },
    {
      id: "gloria-11",
      speaker: "all",
      la: "Quóniam tu solus Sanctus. Tu solus Dóminus. Tu solus Altíssimus, Iesu~voc Christe.",
      en: "For Thou only art holy. Thou only art the Lord. Thou only art most high, O Jesus Christ.",
    },
    {
      id: "gloria-12",
      speaker: "all",
      la: "Cum Sancto Spíritu, ✠ in glória~abl Dei Patris. Amen.",
      en: "With the Holy Ghost, ✠ in the glory of God the Father. Amen.",
    },
  ],
};
