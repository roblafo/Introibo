import type { Unit } from "./types";

export const unit5: Unit = {
  title: "Prepositions and liturgical syntax",
  latin: "Orátio",
  summary: "Put the pieces together and read a whole collect.",
  lessons: [
    {
      slug: "prepositions",
      title: "Prepositions and the cases they take",
      goal: "Know which case follows each common preposition, and why in can take two.",
      art: "emmaus",
      minutes: 10,
      blocks: [
        {
          kind: "text",
          body: [
            "Every Latin preposition is followed by a noun in the accusative or the ablative. Most take only one of the two, so the preposition tells you what ending to expect.",
          ],
        },
        {
          kind: "table",
          caption: "With the accusative",
          columns: ["Preposition", "Meaning", "In the liturgy"],
          rows: [
            ["*ad*", "to, towards, at", "*ad altáre Dei*, unto the altar of God"],
            ["*per*", "through, by", "*per Christum Dóminum nostrum*, through Christ our Lord"],
            ["*propter*", "for the sake of", "*propter nostram salútem*, for our salvation"],
            ["*secúndum*", "according to", "*secúndum Scriptúras*, according to the Scriptures"],
            ["*ante*", "before", "*ante ómnia sǽcula*, before all ages"],
            ["*apud*", "with, before", "*apud Deum*, with God"],
            ["*contra*", "against", "*contra nequítiam*, against the wickedness"],
          ],
        },
        {
          kind: "table",
          caption: "With the ablative",
          columns: ["Preposition", "Meaning", "In the liturgy"],
          rows: [
            ["*a, ab*", "from, by", "*a malo*, from evil. *ab hómine iníquo*, from the unjust man"],
            ["*cum*", "with", "*cum Sancto Spíritu*, with the Holy Ghost"],
            ["*de*", "from, of", "*de cælis*, from heaven"],
            ["*e, ex*", "out of, from", "*ex María Vírgine*, of the Virgin Mary"],
            ["*pro*", "for, on behalf of", "*ora pro nobis*, pray for us"],
          ],
        },
        {
          kind: "text",
          heading: "In: where, or where to?",
          body: [
            "*In* takes both cases, and the case changes the meaning. With the **ablative** it answers *where?*: *in terra*, on earth; *in excélsis*, in the highest. With the **accusative** it answers *where to?*: *in cælum*, into heaven; *in tentatiónem*, into temptation.",
            "So *ascéndit in cælum*, he ascended **into** heaven, but *sicut in cælo*, as it is **in** heaven. *Sub* works the same way: *ut intres sub tectum meum* has the accusative because the Lord is coming in.",
          ],
        },
        {
          kind: "examples",
          heading: "Two cases, one word",
          items: [
            { la: "Et ascéndit in cælum.", en: "And ascended into heaven.", note: "Accusative: movement." },
            { la: "Sicut in cælo et in terra.", en: "On earth as it is in heaven.", note: "Ablative: place." },
            { la: "Et in sǽcula sæculórum.", en: "Unto ages of ages.", note: "Accusative: time stretching onward." },
            { la: "Ut intres sub tectum meum.", en: "That Thou shouldst enter under my roof." },
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          q: "Which case follows cum?",
          la: "Et cum spíritu tuo",
          options: ["Accusative", "Ablative", "Genitive", "Dative"],
          answer: 1,
          why: "Cum always takes the ablative.",
        },
        {
          kind: "choice",
          q: "What does the ending of cælum tell you?",
          la: "Et ascéndit in cælum",
          options: ["He is in heaven", "He went into heaven", "He came from heaven"],
          answer: 1,
          why: "In with the accusative means movement into.",
        },
        {
          kind: "type",
          q: "Fill in the preposition: pray for us.",
          la: "ora ___ nobis",
          accept: ["pro"],
          why: "Pro, on behalf of, with the ablative.",
        },
        {
          kind: "tap",
          q: "Tap the preposition that means according to.",
          la: "Et resurréxit tértia die, secúndum Scriptúras",
          answer: ["secúndum"],
          why: "It takes the accusative: Scriptúras.",
        },
        {
          kind: "choice",
          q: "Which is right for from heaven?",
          options: ["de cælos", "de cælis", "de cælum", "de cæli"],
          answer: 1,
          why: "De takes the ablative, and the ablative plural is cælis.",
        },
        {
          kind: "choice",
          q: "Why tectum and not tecto?",
          la: "ut intres sub tectum meum",
          options: ["The verb shows movement in under", "Tectum never changes", "Sub always takes the accusative"],
          answer: 0,
          why: "Like in, sub takes the accusative when there is movement.",
        },
      ],
    },
    {
      slug: "participles-ablative-absolute",
      title: "Participles and the ablative absolute",
      goal: "Unfold compact phrases such as dimíssis peccátis and Ángelo nuntiánte.",
      art: "mercy",
      minutes: 12,
      blocks: [
        {
          kind: "text",
          body: [
            "A **participle** is a verb turned into an adjective. Like any adjective it agrees with a noun, and like any verb it can have an object. Latin loves participles because they say in one word what English needs a clause for.",
          ],
        },
        {
          kind: "table",
          caption: "Three participles",
          columns: ["Participle", "Look for", "Meaning", "In the liturgy"],
          rows: [
            ["Present", "-[ns], -[ntis]", "doing", "*geméntes et flentes*, mourning and weeping"],
            ["Perfect", "-[tus], -[sus]", "done, having been done", "*Crucifíxus*, crucified. *génitum*, begotten"],
            ["Future", "-[úrus]", "going to do", "*ventúrus est*, he is going to come"],
          ],
          note: "The perfect participles of deponent verbs are active: locútus, having spoken; passus, having suffered.",
        },
        {
          kind: "text",
          heading: "The ablative absolute",
          body: [
            "Now put a noun and a participle together, both in the ablative, and let them stand apart from the rest of the sentence. That is an **ablative absolute**. It sets the scene: *with this done*, *with this person doing that*.",
            "Translate it word by word first, starting with *with*. Then smooth it into *when*, *since* or *by*.",
          ],
        },
        {
          kind: "table",
          caption: "Unfolding an ablative absolute",
          columns: ["Latin", "Word by word", "In good English"],
          rows: [
            ["*dimíssis peccátis vestris*", "with your sins forgiven", "having forgiven your sins"],
            ["*Ángelo nuntiánte*", "with an Angel announcing", "by the message of an Angel"],
            ["*adiuvánte grátia tua*", "with Thy grace helping", "with the help of Thy grace"],
          ],
        },
        {
          kind: "rule",
          body: "Signs of an ablative absolute: a noun and a participle in the ablative, usually fenced by commas, with no preposition in front.",
        },
        {
          kind: "examples",
          heading: "From the Mass and the Angelus",
          items: [
            { la: "Misereátur vestri omnípotens Deus, et, dimíssis peccátis vestris, perdúcat vos ad vitam ætérnam.", en: "May almighty God have mercy on you, forgive you your sins, and bring you to life everlasting." },
            { la: "Ut qui, Ángelo nuntiánte, Christi Fílii tui incarnatiónem cognóvimus.", en: "That we, to whom the Incarnation of Christ Thy Son was made known by the message of an Angel." },
            { la: "Et íterum ventúrus est cum glória.", en: "And He shall come again with glory.", note: "A future participle with est." },
            { la: "Præcéptis salutáribus móniti, et divína institutióne formáti.", en: "Taught by saving precepts, and formed by divine instruction.", note: "Not absolute: móniti and formáti agree with we, inside audémus." },
          ],
        },
      ],
      exercises: [
        {
          kind: "tap",
          q: "Tap the participle in the ablative absolute.",
          la: "et, dimíssis peccátis vestris, perdúcat vos",
          answer: ["dimíssis"],
          why: "Dimíssis, forgiven, agrees with peccátis. Both are ablative plural.",
        },
        {
          kind: "choice",
          q: "What is the closest word-by-word sense?",
          la: "Ángelo nuntiánte",
          options: ["to the announcing Angel", "with an Angel announcing", "the Angel announced", "O Angel, announce"],
          answer: 1,
          why: "Noun and participle in the ablative: with an Angel announcing.",
        },
        {
          kind: "choice",
          q: "What does ventúrus est mean?",
          la: "Et íterum ventúrus est",
          options: ["He has come", "He was coming", "He is going to come"],
          answer: 2,
          why: "-úrus marks the future participle.",
        },
        {
          kind: "tap",
          q: "Tap the two words that mean mourning and weeping.",
          la: "Ad te suspirámus, geméntes et flentes in hac lacrimárum valle",
          answer: ["geméntes", "flentes"],
          why: "Present participles, plural, agreeing with we. Either one is right here.",
        },
        {
          kind: "choice",
          q: "Which of these is an ablative absolute?",
          options: ["cum Sancto Spíritu", "adiuvánte grátia tua", "in nómine Patris", "de mánibus tuis"],
          answer: 1,
          why: "A noun and participle in the ablative with no preposition. The others hang on a preposition.",
        },
      ],
    },
    {
      slug: "reading-a-collect",
      title: "Clauses, and reading a whole collect",
      goal: "Take apart the collect of the Angelus and put it back together.",
      art: "annunciation",
      minutes: 15,
      blocks: [
        {
          kind: "text",
          body: [
            "You now have every tool you need. This last lesson adds one small word, *ut*, and then uses everything at once.",
            "***Ut*** with a subjunctive tells you the purpose or the thing asked: **that**, **so that**. *Oráte, ut… acceptábile fiat*: pray **that** it may be acceptable. *Ora pro nobis, ut digni efficiámur*: pray for us, **that** we may be made worthy.",
            "*Quia* and *quóniam* give a reason and take the plain indicative: *quia peccávi nimis*, because I have sinned exceedingly.",
          ],
        },
        {
          kind: "text",
          heading: "How a collect is built",
          body: [
            "Roman collects follow a pattern so regular that you can listen for its joints:",
            "**1. The address.** *Deus*, or *Dómine*. **2. What God has done**, with *qui*. **3. The request**, an imperative, often with *quǽsumus*, we beseech Thee. **4. The purpose**, with *ut* and a subjunctive. **5. The ending**, *Per Dóminum nostrum*.",
            "Some leave out a part. The collect of the Angelus goes straight to the request.",
          ],
        },
        {
          kind: "table",
          caption: "Grátiam tuam, taken apart",
          columns: ["Part", "Latin", "What is happening"],
          rows: [
            ["Request", "*Grátiam tuam, quǽsumus, Dómine, méntibus nostris infúnde*", "The object comes first, *Thy grace*, and the command last, *pour into*. *Méntibus nostris* is dative: into our hearts."],
            ["Purpose opens", "*ut qui*", "*Ut* waits for its verb, which will be *perducámur*. *Qui* is we who."],
            ["Setting", "*Ángelo nuntiánte*", "Ablative absolute: with an Angel announcing."],
            ["Relative clause", "*Christi Fílii tui incarnatiónem cognóvimus*", "Perfect tense: we have come to know the Incarnation of Christ Thy Son."],
            ["The means", "*per passiónem eius et crucem*", "*Per* with two accusatives. *Eius*, His."],
            ["Purpose closes", "*ad resurrectiónis glóriam perducámur*", "Passive subjunctive: we may be brought to the glory of the Resurrection."],
            ["Ending", "*Per eúndem Christum Dóminum nostrum*", "Through the same Christ our Lord."],
          ],
        },
        {
          kind: "text",
          heading: "Three habits for reading",
          body: [
            "**Find the verb first.** In the request it is often the last word. **Let the endings group the words** before you translate any of them: *grátiam tuam*, *méntibus nostris*. **Hold an open word** such as *ut* or *qui* in mind until its verb arrives.",
          ],
        },
        {
          kind: "examples",
          heading: "The collect, in full",
          items: [
            { la: "Grátiam tuam, quǽsumus, Dómine, méntibus nostris infúnde:", en: "Pour forth, we beseech Thee, O Lord, Thy grace into our hearts:" },
            { la: "ut qui, Ángelo nuntiánte, Christi Fílii tui incarnatiónem cognóvimus,", en: "that we, to whom the Incarnation of Christ Thy Son was made known by the message of an Angel," },
            { la: "per passiónem eius et crucem ad resurrectiónis glóriam perducámur.", en: "may by His Passion and Cross be brought to the glory of His Resurrection." },
            { la: "Per eúndem Christum Dóminum nostrum. Amen.", en: "Through the same Christ our Lord. Amen." },
          ],
        },
        {
          kind: "rule",
          body: "From here, open your missal at next Sunday's collect. Find the imperative, then the *ut*, then the subjunctive. You will be surprised how much of it you can already read.",
        },
      ],
      exercises: [
        {
          kind: "tap",
          q: "Tap the main command of this request.",
          la: "Grátiam tuam, quǽsumus, Dómine, méntibus nostris infúnde",
          answer: ["infúnde"],
          why: "Infúnde, pour in, is the imperative. Quǽsumus is an aside: we beseech Thee.",
        },
        {
          kind: "choice",
          q: "What does ut introduce here?",
          la: "Ora pro nobis, ut digni efficiámur promissiónibus Christi",
          options: ["A reason: because", "A purpose: so that", "A time: when", "A comparison: as"],
          answer: 1,
          why: "Ut with the subjunctive efficiámur: that we may be made worthy.",
        },
        {
          kind: "tap",
          q: "Tap the verb that ut is waiting for.",
          la: "ut per passiónem eius et crucem ad resurrectiónis glóriam perducámur",
          answer: ["perducámur"],
          why: "The subjunctive closes the purpose clause: we may be brought.",
        },
        {
          kind: "choice",
          q: "Why does peccávi not change to a subjunctive here?",
          la: "quia peccávi nimis",
          options: ["Quia states a fact", "Quia is a preposition", "Peccávi is already subjunctive"],
          answer: 0,
          why: "Quia gives a real reason, so the verb stays indicative.",
        },
        {
          kind: "type",
          q: "Fill in the word that closes the address: we beseech Thee.",
          la: "præsta, ___, ut per eius Genetrícem Vírginem Maríam",
          accept: ["quaesumus", "quǽsumus"],
          hint: "It appears in nearly every collect.",
          why: "Quǽsumus, we beseech Thee. This line is from the collect of the Regína cæli.",
        },
        {
          kind: "choice",
          q: "In what order do the parts of a full Roman collect usually come?",
          options: [
            "Request, address, purpose, what God has done",
            "Address, what God has done, request, purpose, ending",
            "Purpose, request, address, ending",
          ],
          answer: 1,
          why: "O God, who has done this, grant that, so that, through our Lord.",
        },
      ],
    },
  ],
};
