import type { Unit } from "./types";

export const unit4: Unit = {
  title: "Adjectives, pronouns and agreement",
  latin: "Concórdia",
  summary: "See which words belong together, even when they stand far apart.",
  lessons: [
    {
      slug: "adjective-agreement",
      title: "Adjectives that agree",
      goal: "Match an adjective to its noun by gender, number and case.",
      art: "coronationAngelico",
      minutes: 10,
      blocks: [
        {
          kind: "text",
          body: [
            "An English adjective never changes: one *holy* man, two *holy* women. A Latin adjective changes with its noun. It takes the same **gender**, the same **number** and the same **case**.",
            "Most adjectives use the endings you already know. The feminine follows *grátia*, the masculine *Dóminus*, the neuter *regnum*.",
          ],
        },
        {
          kind: "table",
          caption: "Sanctus, holy, in the singular",
          columns: ["Case", "Masculine", "Feminine", "Neuter"],
          rows: [
            ["Nominative", "sanct[us]", "sanct[a]", "sanct[um]"],
            ["Genitive", "sanct[i]", "sanct[æ]", "sanct[i]"],
            ["Dative", "sanct[o]", "sanct[æ]", "sanct[o]"],
            ["Accusative", "sanct[um]", "sanct[am]", "sanct[um]"],
            ["Ablative", "sanct[o]", "sanct[a]", "sanct[o]"],
            ["Vocative", "sanct[e]", "sanct[a]", "sanct[um]"],
          ],
        },
        {
          kind: "text",
          heading: "Agreement is not rhyme",
          body: [
            "Often the endings match by ear: *Spíritum Sanctum*, *Ecclésiam sanctam*. When noun and adjective come from different families they do not. In *Spíritus Sancti* both words are genitive singular masculine, one fourth declension, one second. They agree perfectly and do not rhyme at all.",
            "A second group of adjectives has third declension endings: *omnis*, all; *omnípotens*, almighty; *cæléstis*, heavenly. So it is *Deo omnipoténti*, both dative, and *Patrem omnipoténtem*, both accusative.",
          ],
        },
        {
          kind: "table",
          caption: "Omnis, all, every",
          columns: ["Case", "One (m, f)", "One (n)", "Many (m, f)", "Many (n)"],
          rows: [
            ["Nominative", "omn[is]", "omn[e]", "omn[es]", "ómn[ia]"],
            ["Genitive", "omn[is]", "omn[is]", "ómn[ium]", "ómn[ium]"],
            ["Dative", "omn[i]", "omn[i]", "ómn[ibus]", "ómn[ibus]"],
            ["Accusative", "omn[em]", "omn[e]", "omn[es]", "ómn[ia]"],
            ["Ablative", "omn[i]", "omn[i]", "ómn[ibus]", "ómn[ibus]"],
          ],
        },
        {
          kind: "text",
          heading: "Adjectives standing alone",
          body: [
            "With no noun beside it, an adjective becomes one. *Sancti* are holy ones, saints. *Vivos et mórtuos* are the living and the dead. *Omnia*, neuter plural, is all things.",
          ],
        },
        {
          kind: "examples",
          heading: "From the Mass",
          items: [
            { la: "Et unam, sanctam, cathólicam et apostólicam Ecclésiam.", en: "And one, holy, catholic and apostolic Church.", note: "Four feminine accusatives, all waiting for Ecclésiam." },
            { la: "Confíteor Deo omnipoténti.", en: "I confess to almighty God.", note: "Both dative." },
            { la: "Per ómnia sǽcula sæculórum.", en: "World without end.", note: "Ómnia agrees with sǽcula, neuter plural accusative." },
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          q: "Why sanctam and not sanctum?",
          la: "sanctam Ecclésiam",
          options: ["Ecclésia is feminine", "Ecclésia is plural", "It is genitive", "It comes first"],
          answer: 0,
          why: "The adjective takes the gender of its noun: feminine accusative singular, -am.",
        },
        {
          kind: "tap",
          q: "Tap the word that omnipoténtem describes.",
          la: "Patrem omnipoténtem, factórem cæli et terræ",
          answer: ["Patrem"],
          why: "The Father almighty: both accusative singular masculine.",
        },
        {
          kind: "type",
          q: "Fill in the form of sanctus: and in the Holy Ghost.",
          la: "Et in Spíritum ___",
          accept: ["Sanctum"],
          hint: "Spíritum is accusative singular masculine.",
          why: "Masculine accusative singular is sanctum.",
        },
        {
          kind: "choice",
          q: "What does ómnia mean here?",
          la: "per quem ómnia facta sunt",
          options: ["every man", "all things", "everywhere", "always"],
          answer: 1,
          why: "Neuter plural with no noun: all things were made.",
        },
        {
          kind: "tap",
          q: "Bonæ describes which word?",
          la: "pax homínibus bonæ voluntátis",
          answer: ["voluntátis"],
          why: "Both are genitive singular feminine: men of good will. Homínibus is dative plural.",
        },
      ],
    },
    {
      slug: "personal-pronouns",
      title: "I, thou, we: pronouns and possessives",
      goal: "Read me, mihi, tibi, nobis and vobis, and the adjectives built on them.",
      art: "prodigal",
      minutes: 10,
      blocks: [
        {
          kind: "text",
          body: [
            "The Mass is a conversation, so its smallest words are its commonest. Here they are in one table. You already know most of them by heart from the responses.",
          ],
        },
        {
          kind: "table",
          caption: "Personal pronouns",
          latin: true,
          columns: ["Case", "I", "thou", "we", "you (all)"],
          rows: [
            ["Nominative", "ego", "tu", "nos", "vos"],
            ["Genitive", "mei", "tui", "nostri", "vestri"],
            ["Dative", "mihi", "tibi", "nobis", "vobis"],
            ["Accusative", "me", "te", "nos", "vos"],
            ["Ablative", "me", "te", "nobis", "vobis"],
          ],
          note: "Genitive plural also has nostrum and vestrum, for one of us, one of you.",
        },
        {
          kind: "rule",
          body: "*Cum*, with, is fastened to the end of these words: *tecum*, *nobíscum*, *vobíscum*. *Dóminus tecum* is said to one person, Our Lady. *Dóminus vobíscum* is said to many.",
        },
        {
          kind: "text",
          heading: "My, thy, our",
          body: [
            "The possessives are ordinary adjectives: *meus, mea, meum*; *tuus, tua, tuum*; *noster, nostra, nostrum*; *vester, vestra, vestrum*. They agree with **the thing owned**, not the owner. A man and a woman both say *mea culpa*, because *culpa* is feminine.",
            "In *mea culpa* both words are ablative: **through** my fault. *Máxima* adds a superlative: through my greatest fault.",
          ],
        },
        {
          kind: "text",
          heading: "His own, or someone else's",
          body: [
            "Latin has two ways to say *his*. *Suus* points back to the subject of the sentence. *Eius* points to someone else. In *Suscípiat Dóminus sacrifícium… ad laudem et glóriam nóminis sui*, *sui* tells you it is the Lord's own name.",
          ],
        },
        {
          kind: "examples",
          heading: "From the Mass",
          items: [
            { la: "Mea culpa, mea culpa, mea máxima culpa.", en: "Through my fault, through my fault, through my most grievous fault." },
            { la: "Et salutáre tuum da nobis.", en: "And grant us Thy salvation.", note: "Nobis is dative: to us." },
            { la: "Oráte, fratres: ut meum ac vestrum sacrifícium acceptábile fiat.", en: "Pray, brethren, that my sacrifice and yours may be acceptable.", note: "Meum and vestrum both agree with sacrifícium." },
            { la: "Líbera nos a malo.", en: "Deliver us from evil.", note: "Nos is accusative here, the object." },
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          q: "Why does a man say mea culpa and not meus culpa?",
          la: "mea culpa",
          options: ["Culpa is feminine", "He is humble", "It is plural", "It is a set phrase with no rule"],
          answer: 0,
          why: "The possessive agrees with the thing owned.",
        },
        {
          kind: "choice",
          q: "Dóminus vobíscum: how many people is the priest addressing?",
          la: "Dóminus vobíscum",
          options: ["One", "More than one"],
          answer: 1,
          why: "Vobis is plural. To one person it is tecum.",
        },
        {
          kind: "type",
          q: "Fill in: Glory be to Thee, O Lord.",
          la: "Glória ___, Dómine",
          accept: ["tibi"],
          why: "The dative of tu: to thee.",
        },
        {
          kind: "tap",
          q: "Tap the word that means us.",
          la: "et ne nos indúcas in tentatiónem",
          answer: ["nos"],
          why: "Accusative plural: lead us not.",
        },
        {
          kind: "choice",
          q: "Whose name is meant?",
          la: "Suscípiat Dóminus sacrifícium ad laudem et glóriam nóminis sui",
          options: ["The priest's", "The Lord's own", "The people's"],
          answer: 1,
          why: "Suus always points back to the subject, here Dóminus.",
        },
      ],
    },
    {
      slug: "relative-pronoun",
      title: "Qui tollis: who, which, that",
      goal: "Follow the relative pronoun qui, quæ, quod through the Glória and Credo.",
      art: "entombment",
      minutes: 10,
      blocks: [
        {
          kind: "text",
          body: [
            "The prayers of the Mass seldom say one plain thing about God when they can go on to say what He has done. The hinge is a small word, *qui*: who.",
            "*Qui* takes its **gender and number** from the noun it refers to, and its **case** from its own job inside its own clause.",
          ],
        },
        {
          kind: "table",
          caption: "Qui, quæ, quod: who, which, that",
          latin: true,
          columns: ["Case", "Masc.", "Fem.", "Neut.", "Masc. pl.", "Fem. pl.", "Neut. pl."],
          rows: [
            ["Nominative", "qui", "quæ", "quod", "qui", "quæ", "quæ"],
            ["Genitive", "cuius", "cuius", "cuius", "quorum", "quarum", "quorum"],
            ["Dative", "cui", "cui", "cui", "quibus", "quibus", "quibus"],
            ["Accusative", "quem", "quam", "quod", "quos", "quas", "quæ"],
            ["Ablative", "quo", "qua", "quo", "quibus", "quibus", "quibus"],
          ],
        },
        {
          kind: "text",
          heading: "Who takest, or who takes?",
          body: [
            "When we speak **to** God, the verb after *qui* is second person: *Agnus Dei, qui **tollis***, Lamb of God, **thou** who takest away. When we speak **about** Him it is third person: *Ecce qui **tollit***, behold Him who takes away. The ending tells you whether the words are said to Him or about Him.",
          ],
        },
        {
          kind: "text",
          heading: "The Creed on one hinge",
          body: [
            "Watch the Creed change case as it goes. *Per **quem** ómnia facta sunt*: through **whom**, accusative after *per*. ***Qui** propter nos hómines*: **who** for us men, nominative, the subject of *descéndit*. ***Cuius** regni non erit finis*: **of whose** kingdom, genitive.",
          ],
        },
        {
          kind: "examples",
          heading: "From the Mass",
          items: [
            { la: "Agnus Dei, qui tollis peccáta mundi, miserére nobis.", en: "Lamb of God, who takest away the sins of the world, have mercy on us." },
            { la: "Ad Deum, qui lætíficat iuventútem meam.", en: "Unto God, who giveth joy to my youth." },
            { la: "Qui propter nos hómines et propter nostram salútem descéndit de cælis.", en: "Who for us men, and for our salvation, came down from heaven." },
            { la: "Quia quem meruísti portáre, allelúia.", en: "For He whom thou didst merit to bear, alleluia.", note: "From the Regína cæli. Quem is the object of portáre." },
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          q: "Is this line spoken to Our Lord or about Him?",
          la: "ecce qui tollit peccáta mundi",
          options: ["To Him", "About Him"],
          answer: 1,
          why: "Tollit is third person. To Him it is qui tollis.",
        },
        {
          kind: "tap",
          q: "Tap the word that means whose.",
          la: "cuius regni non erit finis",
          answer: ["cuius"],
          why: "Cuius is the genitive of qui for every gender.",
        },
        {
          kind: "choice",
          q: "Why quem and not qui?",
          la: "per quem ómnia facta sunt",
          options: ["Per needs the accusative", "It is plural", "It refers to a woman", "It is a question"],
          answer: 0,
          why: "The case comes from the pronoun's own clause, and per takes the accusative.",
        },
        {
          kind: "type",
          q: "Fill in: Our Father, who art in heaven.",
          la: "Pater noster, ___ es in cælis",
          accept: ["qui"],
          why: "Masculine singular, nominative: the subject of es.",
        },
        {
          kind: "tap",
          q: "Tap the noun that qui refers to.",
          la: "Et in Spíritum Sanctum, Dóminum et vivificántem, qui ex Patre Filióque procédit",
          answer: ["Spíritum", "Dóminum", "vivificántem"],
          why: "The Holy Ghost, the Lord and giver of life, who proceeds.",
        },
      ],
    },
  ],
};
