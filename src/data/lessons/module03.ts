import { defineModule } from "./parse";

export const module3 = defineModule(
  {
    title: "Core verbs and tenses: active voice",
    latin: "Verbum",
    summary: "Tell from a verb's ending who is acting and when, in all six tenses, and give a command.",
  },
  `
# four-conjugations | The four conjugations and principal parts | 14 | ghent
Goal: Place any verb in its conjugation and pull its three stems from a dictionary entry.

Verbs come in four families called **conjugations**. You tell them apart by the vowel before *-re* in the **infinitive**, the _to_ form: *laudáre*, to praise.

|= The four conjugations
| Family | Infinitive | Example | Meaning |
| 1st | -[áre] | *laudáre* | to praise |
| 2nd | -[ére], stressed | *habére* | to have |
| 3rd | -[ere], unstressed | *crédere* | to believe |
| 4th | -[íre] | *audíre* | to hear |
|: The 2nd and 3rd look alike on the page. The accent tells them apart: habére, but crédere.

## Principal parts
A dictionary gives four forms of each verb. Learn them together, like a short chant, because every other form is built from them.

|= Four forms, four uses
| Part | Example | Meaning | What it gives you |
| First | *laudo* | I praise | the dictionary headword |
| Second | *laudáre* | to praise | the conjugation, and the **present stem** *laudá-* |
| Third | *laudávi* | I praised | the **perfect stem** *laudáv-* |
| Fourth | *laudátum* | praised | the **participle stem** *laudát-* |

! Present, imperfect and future are built on the present stem. Perfect, pluperfect and future perfect are built on the perfect stem.

## One verb from each family
|=L Principal parts to learn by heart
| Family | First | Second | Third | Fourth |
| 1st | oro | oráre | orávi | orátum |
| 1st | do | dare | dedi | datum |
| 2nd | hábeo | habére | hábui | hábitum |
| 2nd | sédeo | sedére | sedi | sessum |
| 3rd | credo | crédere | crédidi | créditum |
| 3rd | dico | dícere | dixi | dictum |
| 3rd (-io) | fácio | fácere | feci | factum |
| 4th | vénio | veníre | veni | ventum |
| 4th | áudio | audíre | audívi | audítum |

## The third conjugation in -io
A few verbs belong to the third conjugation by their infinitive but keep an *i* in some forms, like the fourth: *fácio, fácere*, to make; *cápio, cápere*, to take; *suscípio, suscípere*, to receive. That is why the server says *Suscípiat*, with an *i*.

> Suscípiat Dóminus sacrifícium. = May the Lord receive the sacrifice.
> Audémus dícere. = We make bold to say. // Dícere is the infinitive of dico.
> Et veníre ad te. = And to come unto Thee.

===
? Which conjugation is this verb? :: hábeo, habére
- First
+ Second
- Third
- Fourth
= A stressed -ére marks the second conjugation.
? Which conjugation is this verb? :: dico, dícere
- Second
+ Third
- Fourth
= The -ere is unstressed: DEE-cheh-reh.
? What does the third principal part give you?
- The present stem
+ The perfect stem
- The infinitive
= Laudávi, I praised, gives laudáv-.
?type Give the infinitive of laudo: to praise. :: laudo, ___
+ laudáre
= First conjugation infinitives end in -áre.
?tap Tap the infinitive. :: Præcéptis salutáribus móniti, audémus dícere
+ dícere
= To say. It depends on audémus, we dare.
? Fácio, fácere belongs to which group?
- Fourth conjugation
+ Third conjugation in -io
- It is irregular in every form
= The infinitive -ere is unstressed, so it is third, but some forms keep the i.

# persons-and-esse | Sum, esse and its compounds | 15 | crucified
Goal: Know to be in its main tenses, and read possum, adsum and absum.

A Latin verb carries its subject inside it. *Credo* is a complete sentence: **I believe**. The last letters tell you who is acting.

|= The person endings
| Ending | Who | Example |
| -[o] or -[m] | I | *credo*, I believe. *sum*, I am |
| -[s] | thou, you (one person) | *tollis*, thou takest away |
| -[t] | he, she, it | *venit*, he comes |
| -[mus] | we | *adorámus*, we adore |
| -[tis] | you (all) | *orátis*, you pray |
| -[nt] | they | *sunt*, they are |

## Sum, esse, fui: to be
The commonest verb is irregular, but its endings are the ones above.

|=L Sum in three tenses
| Person | Present | Imperfect | Future |
| I | su[m] | era[m] | er[o] |
| thou | e[s] | era[s] | eri[s] |
| he, she, it | es[t] | era[t] | eri[t] |
| we | su[mus] | erá[mus] | éri[mus] |
| you (all) | es[tis] | erá[tis] | éri[tis] |
| they | su[nt] | era[nt] | eru[nt] |
|: Erat means was. Erit means will be. One vowel makes the difference.

> Dómine, non sum dignus. = Lord, I am not worthy.
> Quia tu es, Deus, fortitúdo mea. = For Thou, O God, art my strength. // Tu is added for emphasis.
> Sicut erat in princípio. = As it was in the beginning.
> Cuius regni non erit finis. = Of whose kingdom there shall be no end.

## Est can mean there is
At the head of a sentence *est* and *erat* often mean _there is_ and _there was_: *Erat lux vera*, there was the true light. With a dative, they show possession: *cui nomen erat Ioánnes*, whose name was John, literally to whom the name was.

## The compounds
Put a preposition in front of *sum* and you have a new verb with the same endings.

- adsum, adésse = to be present, be here
- absum, abésse = to be away, be absent
- possum, posse = to be able, can
- desum, deésse = to be lacking
- prosum, prodésse = to be of use, to benefit

*Adsum* is what a man answers when he is called forward for ordination: I am here.
*Possum* is made of *pot-* (able) and *sum*. The *t* becomes *s* before another *s* and stays *t* before a vowel.

|=L Possum: I can
| Person | Present | Imperfect | Future |
| I | pos[sum] | pót[eram] | pót[ero] |
| thou | pot[es] | pót[eras] | pót[eris] |
| he, she, it | pot[est] | pót[erat] | pót[erit] |
| we | pós[sumus] | pot[erámus] | pot[érimus] |
| you (all) | pot[éstis] | pot[erátis] | pot[éritis] |
| they | pos[sunt] | pót[erant] | pót[erunt] |

> Fecit mihi magna qui potens est. = He that is mighty hath done great things to me. // Potens, able, comes from possum. From the Magníficat.
> Dóminus regit me, et nihil mihi déerit. = The Lord ruleth me, and I shall want nothing. // Déerit, will be lacking, from desum. Psalm 22.

===
? Who is acting? :: Glorificámus te
- I
- He
+ We
- They
= The ending -mus always means we.
?tap Tap the verb in the future tense. :: cuius regni non erit finis
+ erit
= Erit, there will be. Erat would be there was.
?type Fill in the verb: Lord, I am not worthy. :: Dómine, non ___ dignus
+ sum
= First person singular present of esse.
? What does adsum mean?
+ I am here
- I am able
- I am away
= Ad, at, plus sum.
? What does possunt mean?
- they were able
+ they can
- they will be able
= Present tense: poss- plus sunt.
? How would you say we were?
- sumus
+ erámus
- érimus
= Era- is the imperfect. Érimus is we shall be.

# present-active | The present tense | 12 | matthew
Goal: Form and read the present tense in all four conjugations.

The **present indicative** states what is happening or what is true. One Latin form covers three English ones: *laudo* is I praise, I am praising and I do praise.
Take the present stem and add the person endings.

|=L Present tense: I praise, I have, I believe, I hear
| Person | 1st | 2nd | 3rd | 4th |
| I | laud[o] | hábe[o] | cred[o] | áudi[o] |
| thou | lauda[s] | habe[s] | credi[s] | audi[s] |
| he, she, it | lauda[t] | habe[t] | credi[t] | audi[t] |
| we | laudá[mus] | habé[mus] | crédi[mus] | audí[mus] |
| you (all) | laudá[tis] | habé[tis] | crédi[tis] | audí[tis] |
| they | lauda[nt] | habe[nt] | cred[unt] | áudi[unt] |

## Points to watch
In the **third conjugation** the vowel is a short *i*, so the stress falls back: *crédimus*, *dimíttimus*, *benedícimus*. In the **fourth** the *i* is long and takes the stress: *audímus*, *venímus*.
The _they_ form ends in *-ant* and *-ent* in the first two, and in *-unt* and *-iunt* in the last two.
Third conjugation verbs in *-io* follow *áudio* where the ending begins with *o* or *u*: *fácio*, *fáciunt*, but *facis*, *facit*, *fácimus*.

> Laudámus te. Benedícimus te. Adorámus te. Glorificámus te. = We praise Thee. We bless Thee. We adore Thee. We glorify Thee.
> Credo in unum Deum. = I believe in one God.
> Benedíctus qui venit in nómine Dómini. = Blessed is He that cometh in the name of the Lord.
> Sicut et nos dimíttimus debitóribus nostris. = As we forgive those who trespass against us.
> Ad te clamámus, éxsules fílii Hevæ. = To thee do we cry, poor banished children of Eve.

## Saying what you do
These verbs will carry most of a conversation.
- amo, amáre = to love
- rogo, rogáre = to ask
- dóceo, docére = to teach
- vídeo, vidére = to see
- lego, légere = to read
- scribo, scríbere = to write
- scio, scire = to know
- dórmio, dormíre = to sleep

% Say that you believe, that you pray, and that you hear the Mass. => Credo. Oro. Missam áudio.
% Say: We read, they write, you (one person) teach. => Légimus, scribunt, doces.

===
?type Fill in: we adore Thee. :: ___ te
+ Adorámus
~ From adóro, adoráre.
= Stem adorá- plus -mus.
? Which form means they hear?
- áudient
+ áudiunt
- audiéntes
= Fourth conjugation verbs have -iunt in the present.
? Why is this word stressed on dí and not on ci? :: benedícimus
+ The i before -mus is short, so the stress falls back
- It has five syllables
- The word is a command
= Third conjugation: a short penult sends the stress to the syllable before it.
?tap Tap the verb that means we forgive. :: sicut et nos dimíttimus debitóribus nostris
+ dimíttimus
= The -mus ending gives we. Nos is there for emphasis.
? Laudat can mean all of these but one. Which one does not fit?
- he praises
- she is praising
+ he praised
- he does praise
= The present covers what is happening now or is always true.
? Which conjugation has the present forms -is, -it, -imus with a short i?
- First
- Second
+ Third
= As in credis, credit, crédimus.

# imperfect-active | The imperfect: what was going on | 10 | sistine
Goal: Recognise -ba- and read it as was doing or used to do.

The **imperfect** describes an action in the past while it was still going on, or one that happened again and again: he **was teaching**, he **used to teach**, he **kept teaching**. Its sign is **-ba-**, set between the present stem and the person endings.

|=L Imperfect tense
| Person | 1st | 2nd | 3rd | 4th |
| I | laudá[bam] | habé[bam] | credé[bam] | audié[bam] |
| thou | laudá[bas] | habé[bas] | credé[bas] | audié[bas] |
| he, she, it | laudá[bat] | habé[bat] | credé[bat] | audié[bat] |
| we | lauda[bámus] | habe[bámus] | crede[bámus] | audie[bámus] |
| you (all) | lauda[bátis] | habe[bátis] | crede[bátis] | audie[bátis] |
| they | laudá[bant] | habé[bant] | credé[bant] | audié[bant] |
|: The third and fourth conjugations have -éba- and -iéba-.

The only verb with a different pattern is *esse*: *eram, eras, erat*.

## The tense that paints the scene
The Gospels use the imperfect to set a scene and the perfect to say what happened in it. *Dicébat* is one of the commonest words in St Mark: he was saying, he went on to say.

> Et dicébant ad ínvicem: Quis revólvet nobis lápidem? = And they said one to another: Who shall roll us back the stone? // They kept asking as they walked. Mark 16.
> In princípio erat Verbum. = In the beginning was the Word. // Not became, but already was. John 1.
> Et quanto eis præcipiébat, tanto magis plus prædicábant. = And the more He charged them, so much the more a great deal did they publish it. // Two imperfects: each time He forbade it, they did it again. Mark 7.
> Et loquebátur recte. = And he spoke right. // A deponent verb, with -bátur.

## Choosing between was and did
Ask whether the action is seen from inside, still going on, or from outside, finished. *Orábat*: he was at prayer. *Orávit*: he prayed, and that was done.

% Say: I was reading. We used to sing. (cantáre, to sing) => Legébam. Cantabámus.
% Say: The priest was teaching the boys. (sacérdos, dóceo, puer) => Sacérdos púeros docébat.

===
? What is the sign of the imperfect?
- -bi-
+ -ba-
- -vi-
= Laudá-ba-t, he was praising.
? Which is the best translation? :: dicébat eis
- he will say to them
+ he was saying to them
- he says to them
= -ba- marks an action going on in the past.
?tap Tap the verb in the imperfect. :: María orábat et ángelus intrávit
+ orábat
= Mary was praying, and the angel came in. Intrávit is perfect.
?type Give the imperfect of credo for they: they were believing. :: ___
+ credébant
~ Stem credé-, sign -ba-, ending -nt.
= Third conjugation: -ébant.
? Why does St John say erat and not factum est of the Word?
+ Erat describes what already was, with no beginning
- Erat is easier to say
- Factum est is feminine
= In the beginning the Word already was. Factum est is kept for things that came to be.
? Audiébam means
- I will hear
- I heard once
+ I was hearing
= Fourth conjugation imperfect: -iébam.

# future-active | The future: two patterns | 12 | transfiguration
Goal: Read the future in every conjugation, and not mistake credet for the present.

Latin makes its future in two ways, and the conjugation decides which. The **first and second** use **-bo, -bis, -bit**. The **third and fourth** use **-am, -es, -et**.

|=L Future tense
| Person | 1st | 2nd | 3rd | 4th |
| I | laudá[bo] | habé[bo] | cred[am] | áudi[am] |
| thou | laudá[bis] | habé[bis] | cred[es] | áudi[es] |
| he, she, it | laudá[bit] | habé[bit] | cred[et] | áudi[et] |
| we | laudá[bimus] | habé[bimus] | cred[émus] | audi[émus] |
| you (all) | laudá[bitis] | habé[bitis] | cred[étis] | audi[étis] |
| they | laudá[bunt] | habé[bunt] | cred[ent] | áudi[ent] |

## The trap
In the second conjugation *habet* is **present**: he has. In the third *credet* is **future**: he will believe. The ending is the same, so you must know the family. This is why the infinitive is worth learning with every verb.

|= Same ending, different time
| Form | From | Means |
| *habet* | *habére*, 2nd | he has |
| *docet* | *docére*, 2nd | he teaches |
| *credet* | *crédere*, 3rd | he will believe |
| *dicet* | *dícere*, 3rd | he will say |

## Verbs with ire
*Ire*, to go, takes the *-bo* pattern, and so do its compounds: *ibo*, I will go; *introíbo*, I will go in; *transíbunt*, they will pass away.

> Introíbo ad altáre Dei. = I will go in unto the altar of God.
> Deus, tu convérsus vivificábis nos. = Thou wilt turn, O God, and bring us to life.
> Ibi eum vidébitis, sicut dixit vobis. = There you shall see Him, as He told you. // The angel at the tomb. Second conjugation, -bitis.
> Dicet Dómino: Suscéptor meus es tu. = He shall say to the Lord: Thou art my protector. // Third conjugation future. Psalm 90.
> Cælum et terra transíbunt: verba autem mea non transíbunt. = Heaven and earth shall pass away, but My words shall not pass away.

% Say: I will pray, you (all) will see, he will read. => Orábo, vidébitis, leget.
% Say: Tomorrow we will go to church. (cras, tomorrow) => Cras ad ecclésiam íbimus.

===
? When does the action happen? :: Introíbo ad altáre Dei
- In the past
- Now
+ In the future
= The ending -bo marks the future: I will go in.
? What does dicet mean?
- he says
+ he will say
- he was saying
= Dícere is third conjugation, so -et is future.
? What does docet mean?
+ he teaches
- he will teach
- he taught
= Docére is second conjugation, so -et is present.
?type Give the future of laudo for they: they will praise. :: ___
+ laudábunt
= Stem laudá- plus -bunt.
?tap Tap the verb in the future. :: Ángelis suis mandávit de te, ut custódiant te, et ego exáudiam eum
+ exáudiam
= I will hear him. Fourth conjugation: -iam.
? Which form means we shall believe?
- crédimus
- credidímus
+ credémus
= Third conjugation future: -émus.

# perfect-active | The perfect: what is done | 14 | sistine
Goal: Read the perfect tense, and follow the chain of perfects in the Creed.

The **perfect** says that a thing is done. English translates it in two ways: *peccávi* is **I sinned** or **I have sinned**.
It is built on the perfect stem, the third principal part without its *-i*, and it has its own set of endings. They are the same for every verb in the language.

|=L Perfect tense
| Person | Ending | laudo | habeo | credo | sum |
| I | -[i] | laudáv[i] | hábu[i] | crédid[i] | fu[i] |
| thou | -[ísti] | laudav[ísti] | habu[ísti] | credid[ísti] | fu[ísti] |
| he, she, it | -[it] | laudáv[it] | hábu[it] | crédid[it] | fu[it] |
| we | -[imus] | laudáv[imus] | habú[imus] | credíd[imus] | fú[imus] |
| you (all) | -[ístis] | laudav[ístis] | habu[ístis] | credid[ístis] | fu[ístis] |
| they | -[érunt] | laudav[érunt] | habu[érunt] | credid[érunt] | fu[érunt] |

## Where the stem comes from
There is no single rule, but most verbs fall into a few patterns.

|= Five ways to make a perfect stem
| Pattern | Example | |
| add *v* | *oro, orávi* | most of the 1st and 4th conjugations |
| add *u* | *hábeo, hábui* | most of the 2nd |
| add *s* | *dico, dixi* (dic + si) | many of the 3rd |
| lengthen or change the vowel | *fácio, feci*; *vénio, veni* | common verbs |
| double the beginning | *do, dedi*; *credo, crédidi* | a small group |

## The perfects of our salvation
> Qui fecit cælum et terram. = Who made heaven and earth.
> Descéndit de cælis. = He came down from heaven.
> Et resurréxit tértia die. = And the third day He rose again.
> Et ascéndit in cælum: sedet ad déxteram Patris. = And ascended into heaven, and sitteth at the right hand of the Father. // Ascéndit is done. Sedet is present: He is seated there now.
> Peccávi nimis cogitatióne, verbo et ópere. = I have sinned exceedingly in thought, word and deed.
> Quia quem meruísti portáre. = For He whom thou didst merit to bear. // -ísti, thou.

! When a verb ends in *-it*, look at the stem. *Venit* can be he comes or he came. *Credit* is he believes, *crédidit* he believed.

% Say: I have sinned. You (one person) have loved. They prayed. => Peccávi. Amavísti. Oravérunt.
% Say: Christ came and gave us life. => Christus venit et vitam nobis dedit.

===
?type Fill in: because I have sinned exceedingly. :: quia ___ nimis
+ peccávi
~ The third form of pecco, peccáre.
= The perfect stem peccáv- plus -i, I.
? Who is acting? :: meruísti
- I
+ Thou
- He
= The perfect ending -ísti is second person singular.
?tap Tap the one verb in the present tense. :: Et ascéndit in cælum: sedet ad déxteram Patris
+ sedet
= He ascended, once. He sits, now.
? Which form means they made?
- fáciunt
- faciébant
+ fecérunt
= Perfect stem fec- plus -érunt.
? The third principal part of dico is dixi. What does dixit mean?
- he says
+ he said
- he will say
= Perfect stem dix- plus -it.
? Which pattern does hábeo, hábui follow?
- add s
+ add u
- double the beginning
= Most second conjugation verbs do the same.

# pluperfect-future-perfect | The pluperfect and future perfect | 12 | prodigal
Goal: Read the two tenses that mean had done and will have done.

Two tenses remain, and both stand on the perfect stem. Add forms you already know from *esse*.
The **pluperfect** is the past before the past: he **had** gone. Take the perfect stem and add *eram, eras, erat*.
The **future perfect** looks back from a point in the future: he **will have** gone. Take the perfect stem and add *ero, eris, erit*, with *-erint* for they.

|=L Laudo in both tenses
| Person | Pluperfect | Future perfect |
| I | laudáv[eram] | laudáv[ero] |
| thou | laudáv[eras] | laudáv[eris] |
| he, she, it | laudáv[erat] | laudáv[erit] |
| we | laudav[erámus] | laudav[érimus] |
| you (all) | laudav[erátis] | laudav[éritis] |
| they | laudáv[erant] | laudáv[erint] |

## The pluperfect in Scripture
> Minístri autem sciébant, qui háuserant aquam. = But the waiters knew, who had drawn the water. // They had drawn it before they knew. John 2.
> Ibi posúerant eum. = There they had laid Him. // Compare the angel's words, posuérunt eum, they laid Him.

## The future perfect in promises
English is content with a present: _when you see_. Latin is stricter. If one future event must be over before another begins, it takes the future perfect.

> Cum vidéritis hæc fíeri, scitóte quóniam prope est regnum Dei. = When you shall see these things come to pass, know that the kingdom of God is at hand. // When you will have seen. Luke 21.
> Dóminus exáudiet me cum clamávero ad eum. = The Lord will hear me when I shall cry unto Him. // Psalm 4.
> Nam, et si ambulávero in médio umbræ mortis, non timébo mala. = For though I should walk in the midst of the shadow of death, I will fear no evils. // Psalm 22.

## The six tenses together
|=L Oro in the I form, all six
| Tense | Form | Meaning |
| Present | oro | I pray |
| Imperfect | orábam | I was praying |
| Future | orábo | I will pray |
| Perfect | orávi | I prayed, have prayed |
| Pluperfect | oráveram | I had prayed |
| Future perfect | orávero | I will have prayed |

! First three: present stem. Last three: perfect stem. If you hear a *v* or a changed stem, you are among the last three.

% Say: I had prayed. We had seen. They will have come. => Oráveram. Viderámus. Vénerint.

===
? What does fécerat mean?
- he made
+ he had made
- he will have made
= Perfect stem fec- plus erat: pluperfect.
? What does fécerit mean here? :: Si quis hoc fécerit, vivet
- he had done
+ he will have done
- he was doing
= Whoever will have done this shall live. In English we say does.
?tap Tap the verb in the pluperfect. :: Minístri sciébant, qui háuserant aquam
+ háuserant
= They had drawn. Sciébant is imperfect.
? Why does the psalm say clamávero and not clamo? :: Dóminus exáudiet me cum clamávero ad eum
+ The crying comes first, then the hearing, and both are in the future
- The crying was long ago
- It is a command
= Latin marks the earlier of two future events.
?type Give the pluperfect of oro for he: he had prayed. :: ___
+ oráverat
~ Perfect stem oráv- plus erat.
= Oráverat.
? Which stem do both of these tenses use?
- The present stem
+ The perfect stem
- The infinitive
= The third principal part without its -i.

# imperatives | Commands: ora, oráte, noli timére | 13 | jerome
Goal: Give and understand commands, to one person and to many, to do and not to do.

The **imperative** speaks straight to someone: do this. Prayer is full of it.

|= The imperative
| Conjugation | To one | To many | In the liturgy |
| 1st | or[a] | orá[te] | *Ora pro nobis*. *Oráte, fratres* |
| 2nd | gaud[e] | gaudé[te] | *Gaude, Virgo gloriósa* |
| 3rd | osténd[e] | osténdi[te] | *Osténde nobis misericórdiam* |
| 3rd (-io) | súscip[e] | suscípi[te] | *Súscipe deprecatiónem nostram* |
| 4th | exáud[i] | exaudí[te] | *Exáudi oratiónem meam* |
| *esse* | es, est[o] | es[te], estó[te] | *Esto præsídium* |
| *ire* | i | i[te] | *Ite, Missa est* |
|: For one person, use the bare present stem. For many, add -te.

Four common verbs drop the final *-e*: **dic** (say), **duc** (lead), **fac** (do), **fer** (bring). Hence *sed tantum dic verbo*.
*Miserére* and *lætáre* look like infinitives but are commands. They come from deponent verbs, which you will study in Module 6.

> Oráte, fratres. = Pray, brethren. // To many.
> Sed tantum dic verbo. = But only say the word.
> Emítte lucem tuam et veritátem tuam. = Send forth Thy light and Thy truth.
> Accípite, et manducáte ex hoc omnes. = Take ye, and eat ye all of this. // Two plural commands, at the Consecration.

## Saying do not
The ordinary way is ***noli*** (to one) or ***nolíte*** (to many) with an infinitive. It means literally _be unwilling to_.

> Noli timére, María. = Fear not, Mary. // The angel Gabriel.
> Nolíte expavéscere. = Be not affrighted. // The angel at the tomb.
> Irascímini, et nolíte peccáre. = Be ye angry, and sin not. // Psalm 4.

The second way is ***ne*** with a subjunctive, which sounds more like a prayer than an order: *ne nos indúcas in tentatiónem*, lead us not into temptation; *ne despícias*, despise not.

## Useful commands
- veni, veníte = come
- audi, audíte = listen
- sede, sedéte = sit down
- surge, súrgite = stand up
- vide, vidéte = look
- da mihi = give me
- noli timére = do not be afraid

% Tell one friend to come and see. Then tell several. => Veni et vide. Veníte et vidéte.
% Tell one person: Do not weep. (flere, to weep) => Noli flere.

===
? Why Oráte and not Ora? :: Oráte, fratres
+ The priest speaks to many
- The verb is past
- It is a question
= -te is the plural imperative.
?tap Tap the command. :: Sancta María, Mater Dei, ora pro nobis peccatóribus
+ ora
= Ora, pray, said to one person.
? How would you tell one person: do not fear?
- Ne times
+ Noli timére
- Nolíte timére
= Noli for one, nolíte for many, then the infinitive.
?type Fill in: only say the word. :: sed tantum ___ verbo
+ dic
~ One of the four that lose their final -e.
= Dic, duc, fac, fer.
? Which command is given to many?
- Exáudi
- Suscipe
+ Accípite
- Osténde
= The -te ending marks the plural.
? In ne nos indúcas, what tells you this is a request not to?
- nos
+ ne
- in
= Ne with the subjunctive asks that something not happen.

# verbs-in-creed | Finding the verbs in the Credo and Glória | 15 | disputa
Goal: Identify the tense and person of every main verb in two great texts.

Now read two texts for their verbs alone. In the Glória almost everything is present or imperative: praise, and petition. The Creed is a history, and its verbs move from present to past to future.

## The Glória
> Laudámus te. Benedícimus te. Adorámus te. Glorificámus te. = We praise Thee. We bless Thee. We adore Thee. We glorify Thee.
> Grátias ágimus tibi propter magnam glóriam tuam. = We give Thee thanks for Thy great glory.
> Qui tollis peccáta mundi, miserére nobis. = Thou who takest away the sins of the world, have mercy on us.
> Qui tollis peccáta mundi, súscipe deprecatiónem nostram. = Thou who takest away the sins of the world, receive our prayer.
> Qui sedes ad déxteram Patris, miserére nobis. = Thou who sittest at the right hand of the Father, have mercy on us.

|= Verbs of the Glória
| Verb | Person | Form |
| *laudámus, adorámus, glorificámus* | we | present, 1st conjugation |
| *benedícimus, ágimus* | we | present, 3rd |
| *tollis* | thou | present, 3rd |
| *sedes* | thou | present, 2nd |
| *miserére* | to one | imperative |
| *súscipe* | to one | imperative, 3rd in -io |

## The Creed as a timeline
> Credo in unum Deum. = I believe in one God. // Present.
> Descéndit de cælis. = He came down from heaven. // Perfect.
> Et resurréxit tértia die, et ascéndit in cælum. = And the third day He rose again, and ascended into heaven. // Perfect.
> Sedet ad déxteram Patris. = He sitteth at the right hand of the Father. // Present.
> Cuius regni non erit finis. = Of whose kingdom there shall be no end. // Future.
> Et exspécto resurrectiónem mortuórum. = And I look for the resurrection of the dead. // Present, looking forward.

|= From past to future
| Time | Verbs |
| Now, the believer | *credo, confíteor, exspécto* |
| Then, once for all | *descéndit, resurréxit, ascéndit, locútus est* |
| Now, in heaven | *sedet, procédit, adorátur* |
| To come | *ventúrus est, non erit* |

## Verbs of two words
Four times the Creed uses a pair with *est*: *incarnátus est*, was made flesh; *homo factus est*, was made man; *sepúltus est*, was buried; *locútus est*, has spoken. These are perfects too. Module 6 explains them.

! When you hear the Creed on Sunday, listen for the change from *ascéndit* to *sedet*. Everything before it is history. He is seated **now**.

===
? Which verb is second person?
- laudámus
+ tollis
- descéndit
- credo
= Thou takest away: the ending -s.
?tap Tap the future verb. :: et íterum ventúrus est cum glória, cuius regni non erit finis
+ erit
= There shall be no end.
? Why does the tense change here? :: ascéndit in cælum: sedet ad déxteram Patris
+ He ascended once, and He is seated now
- The second verb is older
- It is a printing error
= Perfect for the event, present for what lasts.
? Who is the subject of exspécto?
+ I
- He
- We
= The Creed is said in the first person singular: I believe, I confess, I look for.
?tap Tap the imperative. :: Qui tollis peccáta mundi, súscipe deprecatiónem nostram
+ súscipe
= Receive! From suscípio, suscípere.
? Which of these is a perfect made of two words?
- non erit
- sedet ad
+ sepúltus est
= He was buried: a participle with est.
`,
);
