import { defineModule } from "./parse";

export const module2 = defineModule(
  {
    title: "Core mechanics: nouns and adjectives",
    latin: "Nomen",
    summary: "See from a word's ending what it is doing in the sentence.",
  },
  `
# cases | Gender, number and the six cases | 15 | disputa
Goal: Name the gender, number and case of a noun, and say what each case does.

English shows who does what by the order of words. _The priest blesses the people_ and _the people bless the priest_ use the same words to say different things. Latin shows it by the **ending** of the noun.
Every noun form tells you three things: its **gender**, its **number** and its **case**.

## Gender
A Latin noun is **masculine**, **feminine** or **neuter**. For people the gender is what you would expect: *pater* is masculine, *mater* feminine. For things it is a matter of grammar and must be learned with the word: *panis*, bread, is masculine, *crux*, cross, is feminine, and *cælum*, heaven, is neuter.

## Number
A noun is **singular** (one) or **plural** (more than one): *peccátum*, sin, and *peccáta*, sins.

## Case
Each ending belongs to a **case**, and each case has a job. Watch one noun, *Dóminus*, change its ending through the Mass.

|= Dóminus, the Lord, in all six cases
| Case | Its job | Form | In the liturgy |
| Nominative | the subject | Dómin[us] | *Dóminus vobíscum*, the Lord be with you |
| Genitive | of, 's | Dómin[i] | *in nómine Dómini*, in the name of the Lord |
| Dative | to, for | Dómin[o] | *grátias agámus Dómino*, let us give thanks to the Lord |
| Accusative | the direct object, or after certain prepositions | Dómin[um] | *Habémus ad Dóminum*, we have them lifted to the Lord |
| Ablative | by, with, from, in | Dómin[o] | *gaudéte in Dómino*, rejoice in the Lord |
| Vocative | calling on someone | Dómin[e] | *Dómine, non sum dignus*, Lord, I am not worthy |
|: Dative and ablative often look alike. The words around them tell you which is meant.

> In nómine Patris, et Fílii, et Spíritus Sancti. = In the name of the Father, and of the Son, and of the Holy Ghost. // Three genitives, each answering: in whose name?
> Glória tibi, Dómine. = Glory be to Thee, O Lord. // Vocative.
> Suscípiat Dóminus sacrifícium. = May the Lord receive the sacrifice. // Dóminus is the subject, sacrifícium the object.

! When you meet a noun, ask three things: what is it, is it one or many, and what is its ending telling me it does?

===
? Which case is Dómine? :: Dómine, exáudi oratiónem meam
- Nominative
+ Vocative
- Genitive
- Ablative
= The priest is calling on the Lord. The -e ending marks the vocative.
?tap Tap the genitive: the word that means of the world. :: qui tollis peccáta mundi
+ mundi
= Mundus means world, mundi means of the world.
?tap Tap the subject of the sentence. :: Suscípiat Dóminus sacrifícium de mánibus tuis
+ Dóminus
= Dóminus is nominative: the Lord does the receiving.
?type Fill in the right form of Dóminus: in the name of the Lord. :: in nómine ___
+ Dómini
~ Of the Lord is genitive.
= The genitive of Dóminus is Dómini.
? Why is it Dóminum here and not Dóminus? :: Habémus ad Dóminum
- It is plural
+ The preposition ad needs the accusative
- It is the subject
- The Lord is being called on
= Ad, to or towards, always takes the accusative.
? Which case answers to whom? :: Deo grátias
+ Dative
- Accusative
- Genitive
- Nominative
= Deo is dative: thanks be to God.
? What gender is panis, bread?
+ Masculine
- Feminine
- Neuter
= Panis is masculine, so the Pater noster says panem nostrum quotidiánum. The gender of things has to be learned with the word.

# first-second-declension | First and second declension nouns and adjectives | 18 | annunciation
Goal: Read any noun or adjective that behaves like grátia, Dóminus or regnum.

Latin nouns fall into five families called **declensions**. A dictionary shows the family by giving the genitive: *grátia, -æ* or *Dóminus, -i*. Learn a noun with its genitive and you can work out every form it takes.

## The first declension
The genitive is *-æ*. Nearly all these nouns are feminine. A few, such as *prophéta* and *Baptísta*, are masculine because they name men.

|= First declension: grátia, grace
| Case | One | Many |
| Nominative | gráti[a] | gráti[æ] |
| Genitive | gráti[æ] | grati[árum] |
| Dative | gráti[æ] | gráti[is] |
| Accusative | gráti[am] | gráti[as] |
| Ablative | gráti[a] | gráti[is] |
| Vocative | gráti[a] | gráti[æ] |
|: Grátias, the accusative plural, is the usual word for thanks.

## The second declension
The genitive is *-i*. Nouns in *-us* are mostly masculine, and nouns in *-um* are neuter. A few masculines end in *-er*: *puer, púeri*, boy, and *ager, agri*, field.

|= Second declension: fílius, son, and regnum, kingdom
| Case | One | Many | One (neuter) | Many (neuter) |
| Nominative | fíli[us] | fíli[i] | regn[um] | regn[a] |
| Genitive | fíli[i] | fili[órum] | regn[i] | regn[órum] |
| Dative | fíli[o] | fíli[is] | regn[o] | regn[is] |
| Accusative | fíli[um] | fíli[os] | regn[um] | regn[a] |
| Ablative | fíli[o] | fíli[is] | regn[o] | regn[is] |
| Vocative | fil[i] | fíli[i] | regn[um] | regn[a] |

! **Neuter nouns have a rule of their own**, true in every declension: nominative, accusative and vocative are the same, and in the plural all three end in *-a*. So *peccáta*, *débita* and *sǽcula* are plurals, however much they look like *grátia*.

The vocative differs from the nominative in one place only: singular nouns in *-us* change to *-e* (*Dómine*, *Christe*), and those in *-ius* shorten to *-i* (*Fili*). *Deus* stays *Deus*, and in the liturgy so does *Agnus*.

## Adjectives use the same endings
Most adjectives come in three forms: *bonus, bona, bonum*. The masculine is declined like *Dóminus*, the feminine like *grátia*, and the neuter like *regnum*. You have nothing new to learn.

|= Bonus, good, in the singular
| Case | Masculine | Feminine | Neuter |
| Nominative | bon[us] | bon[a] | bon[um] |
| Genitive | bon[i] | bon[æ] | bon[i] |
| Dative | bon[o] | bon[æ] | bon[o] |
| Accusative | bon[um] | bon[am] | bon[um] |
| Ablative | bon[o] | bon[a] | bon[o] |
| Vocative | bon[e] | bon[a] | bon[um] |

> Ave María, grátia plena, Dóminus tecum. = Hail Mary, full of grace, the Lord is with thee. // Grátia is ablative here: full with grace.
> Dómine Fili unigénite, Iesu Christe. = O Lord Jesus Christ, the only-begotten Son. // Five vocatives. Iesus is irregular: its vocative is Iesu.
> O bone Iesu, exáudi me. = O good Jesus, hear me.

## Words to learn
- ecclésia, -æ = church
- ánima, -æ = soul
- vita, -æ = life
- servus, -i = servant
- ángelus, -i = angel
- verbum, -i = word
- donum, -i = gift
- magnus, -a, -um = great
- sanctus, -a, -um = holy
- ætérnus, -a, -um = eternal

===
? Peccáta ends in -a. Is it one sin or many? :: qui tollis peccáta mundi
- One, like grátia
+ Many: it is neuter plural
- It could be either
= The dictionary form is peccátum, neuter. Its plural is peccáta.
?type Call on Christ, using the vocative of Christus. :: ___, eléison
+ Christe
= Nouns in -us take -e in the vocative.
? What does the ending of terræ tell you here? :: factórem cæli et terræ
- Subject, plural
+ Genitive: of earth
- Object: earth
= Maker of heaven and of earth. Both words are genitive singular.
?tap Tap the accusative singular of the first declension. :: in glóriam Dei Patris
+ glóriam
= First declension nouns have -am in the accusative singular.
?type Fill in the genitive of regnum: of whose kingdom there shall be no end. :: cuius ___ non erit finis
+ regni
~ Of the kingdom.
= Second declension genitive singular is -i.
? Which form of bonus goes with voluntátis, a feminine genitive?
- boni
+ bonæ
- bonam
- bona
= Feminine adjectives follow grátia, and its genitive is -æ: bonæ voluntátis.

# third-declension | Third declension: consonant stems, i-stems and adjectives | 20 | coronationVelazquez
Goal: Find the stem of nouns such as pater, nomen and mons, and read their endings.

More of the Mass's nouns belong here than to any other family. The mark of the third declension is a genitive in *-is*.
The nominative can look like almost anything, and it often hides the stem. So look at the genitive and take off *-is*. *Nomen, nóminis* has the stem *nomin-*. *Lux, lucis* has the stem *luc-*. All the other endings are added to that.

## Consonant stems
|=L Third declension: pater, father, and nomen, name
| Case | One | Many | One (neuter) | Many (neuter) |
| Nominative | pater | patr[es] | nomen | nómin[a] |
| Genitive | patr[is] | patr[um] | nómin[is] | nómin[um] |
| Dative | patr[i] | pátr[ibus] | nómin[i] | nomín[ibus] |
| Accusative | patr[em] | patr[es] | nomen | nómin[a] |
| Ablative | patr[e] | pátr[ibus] | nómin[e] | nomín[ibus] |
| Vocative | pater | patr[es] | nomen | nómin[a] |

## I-stems
Some nouns keep an *i* that shows itself in the genitive plural: *-ium* where the others have *-um*. Three groups do this: nouns with the same number of syllables in nominative and genitive (*finis, finis*), nouns whose stem ends in two consonants (*mons, montis*; *gens, gentis*), and neuters in *-e*, *-al* and *-ar* (*altáre*, *mare*). The neuters also have *-i* in the ablative and *-ia* in the plural.

|=L I-stems: gens, nation, and altáre, altar
| Case | One | Many | One (neuter) | Many (neuter) |
| Nominative | gens | gent[es] | altár[e] | altár[ia] |
| Genitive | gent[is] | gént[ium] | altár[is] | altár[ium] |
| Dative | gent[i] | gént[ibus] | altár[i] | altár[ibus] |
| Accusative | gent[em] | gent[es] | altár[e] | altár[ia] |
| Ablative | gent[e] | gént[ibus] | altár[i] | altár[ibus] |

## Patterns that save you work
**Nouns in *-tio*** are feminine, with the stem *-tion-*. English took hundreds of them whole: *remíssio, remissiónis*; *resurréctio, resurrectiónis*.
**Nouns in *-tas*** have the stem *-tat-* and usually become English words in _-ty_: *véritas, veritátis*; *cáritas, caritátis*; *humílitas, humilitátis*.
**Nouns in *-tor*** name the one who does a thing: *peccátor*, sinner; *salvátor*, saviour; *creátor*, creator.

## Adjectives of the third declension
These are declined like i-stems, so the ablative ends in *-i* and the genitive plural in *-ium*. *Omnis* has one form for masculine and feminine and another for neuter.

|= Omnis, all, every
| Case | One (m, f) | One (n) | Many (m, f) | Many (n) |
| Nominative | omn[is] | omn[e] | omn[es] | ómn[ia] |
| Genitive | omn[is] | omn[is] | ómn[ium] | ómn[ium] |
| Dative | omn[i] | omn[i] | ómn[ibus] | ómn[ibus] |
| Accusative | omn[em] | omn[e] | omn[es] | ómn[ia] |
| Ablative | omn[i] | omn[i] | ómn[ibus] | ómn[ibus] |

> In nómine Patris. = In the name of the Father. // Genitive.
> Glória Patri. = Glory be to the Father. // Dative.
> Patrem omnipoténtem. = The Father almighty. // Accusative, noun and adjective together.
> Visibílium ómnium et invisibílium. = Of all things visible and invisible. // Three i-stem genitives in -ium.

! Take care with *-is*. In the third declension it is genitive singular (*Patris*, of the Father). In the first and second it is dative or ablative plural (*in cælis*, in the heavens).

## Words to learn
- pax, pacis = peace
- lux, lucis = light
- crux, crucis = cross
- corpus, córporis = body
- homo, hóminis = man, human being
- virgo, vírginis = virgin
- mors, mortis = death
- cor, cordis = heart
- fortis, forte = strong, brave
- dulcis, dulce = sweet

===
? The genitive is lucis. What is the stem? :: lux, lucis
- lux-
+ luc-
- luci-
- lu-
= Take -is off the genitive: luc-. That gives lucem and luce.
?tap Tap the dative: to the Father. :: Glória Patri et Fílio
+ Patri
= Third declension dative singular is -i. Fílio is dative too, but means to the Son.
? What case and number is homínibus? :: pax homínibus bonæ voluntátis
- Genitive singular
- Accusative plural
+ Dative plural
- Nominative plural
= Peace to men. The ending -ibus is dative or ablative plural.
?type Fill in the ablative of nomen: in the name. :: In ___ Patris
+ nómine
~ The stem is nomin-.
= Stem nomin- plus the ablative ending -e.
? Why is it géntium and not gentum?
- The word is neuter
+ It is an i-stem: its stem ends in two consonants
- It is second declension
= I-stems have -ium in the genitive plural.
? Which word means charity, from the pattern -tas, -tatis?
+ cáritas
- cárior
- carnis
= Cáritas, caritátis gives English charity.
?tap Tap the word that agrees with Patrem. :: Credo in unum Deum, Patrem omnipoténtem
+ omnipoténtem
= Both are accusative singular masculine.

# fourth-fifth-declension | Fourth and fifth declensions, and the whole map | 12 | transfiguration
Goal: Handle Spíritus, manus, dies and spes, and place any noun by its genitive.

The last two families are small, but some of their members are said at every Mass. The **fourth declension** has a genitive in *-us*, and its favourite vowel is *u*. The **fifth** has a genitive in *-ei*, and its favourite vowel is *e*.

|= Fourth declension: spíritus, spirit. Fifth declension: dies, day
| Case | One | Many | One (fifth) | Many (fifth) |
| Nominative | spírit[us] | spírit[us] | di[es] | di[es] |
| Genitive | spírit[us] | spirít[uum] | di[éi] | di[érum] |
| Dative | spirít[ui] | spirít[ibus] | di[éi] | di[ébus] |
| Accusative | spírit[um] | spírit[us] | di[em] | di[es] |
| Ablative | spírit[u] | spirít[ibus] | di[e] | di[ébus] |

## Do not be fooled by -us
In *Dóminus* the ending *-us* can only be the subject. In *Spíritus* it may also be genitive: *in nómine Spíritus Sancti*, in the name **of the Holy Ghost**. The adjective beside it gives the game away. *Sancti* is plainly genitive, so *Spíritus* is too.
Most fourth declension nouns are masculine: *spíritus*, *fructus*, *vultus*. *Manus*, hand, and *domus*, house, are feminine. Fifth declension nouns are feminine, except *dies*, which is usually masculine and becomes feminine for an appointed day, as in *tértia die*.

> Et cum spíritu tuo. = And with thy spirit. // Ablative after cum.
> Benedíctus fructus ventris tui. = Blessed is the fruit of thy womb. // Nominative.
> Et resurréxit tértia die. = And the third day He rose again. // The ablative alone can say when.
> Suscípiat Dóminus sacrifícium de mánibus tuis. = May the Lord receive the sacrifice from thy hands.

|= The map: five genitives, five families
| Declension | Genitive | Example | Mostly |
| First | -[æ] | *grátia, grátiæ* | feminine |
| Second | -[i] | *Dóminus, Dómini*; *verbum, verbi* | masculine in -us, neuter in -um |
| Third | -[is] | *pater, patris*; *nomen, nóminis* | all three genders |
| Fourth | -[us] | *spíritus, spíritus* | masculine |
| Fifth | -[ei] | *spes, spei* | feminine |

## Words to learn
- manus, -us = hand
- domus, -us = house
- advéntus, -us = coming, Advent
- exércitus, -us = army, host
- dies, diéi = day
- fides, fídei = faith
- spes, spei = hope
- res, rei = thing, matter

===
? What case is Spíritus here? :: In nómine Patris, et Fílii, et Spíritus Sancti
- Nominative
+ Genitive
- Accusative
- Vocative
= It stands in a row of genitives, and Sancti beside it is genitive.
?type Fill in the ablative of spíritus. :: Et cum ___ tuo
+ spíritu
= Fourth declension ablative singular is -u.
? The dictionary gives fructus, -us. Which declension?
- Second
- Third
+ Fourth
- Fifth
= Genitive in -us means fourth. Second declension nouns have -i.
?tap Tap a word that tells you when. :: Et resurréxit tértia die secúndum Scriptúras
+ die
+ tértia
= Tértia die is an ablative of time: on the third day.
? Which noun belongs to the fifth declension?
+ spes, spei
- vita, vitæ
- corpus, córporis
- manus, manus
= The genitive in -ei marks the fifth declension.
? Fídei is in mystérium fídei, the words over the chalice. What does it mean there?
- The faith, as subject
+ Of faith
- By faith
= Genitive singular: the mystery of faith.

# word-order | Word order, subjects and objects | 12 | emmaus
Goal: Find the subject and object of a Latin sentence whatever order its words come in.

Because endings do the work, Latin can put words where it likes. These four sentences all say that Christ loves the Church. Only the emphasis changes.

> Christus amat Ecclésiam. = Christ loves the Church. // Plain statement.
> Ecclésiam Christus amat. = It is the Church that Christ loves.
> Amat Christus Ecclésiam. = Christ truly loves the Church.
> Christus Ecclésiam amat. = Christ loves the Church. // The usual order in older writers: verb last.

Swap the endings, and the meaning turns round: *Christum amat Ecclésia* means the Church loves Christ.

## How to read a sentence
**First, find the verb.** Its ending tells you whether the subject is one or many, and who. **Then look for a nominative** that fits it. **Then look for an accusative**, if the verb needs an object. Everything else hangs from these three.

|= Taking a sentence apart
| Word | Ending says | So it is |
| *Panem* | accusative singular | the object, bread |
| *nostrum quotidiánum* | accusative, agreeing | our daily |
| *da* | a command to one person | give! |
| *nobis* | dative | to us |
| *hódie* | an adverb, no ending | today |
|: The prayer puts Panem first because bread is what is on the speaker's mind.

## When there is no subject
Often no nominative appears, because the verb already contains it. *Laudámus te* has only two words: _we praise_ and _thee_. In *Peccávi*, a whole confession fits in one word: I have sinned.

## What comes first, and what comes last
A Latin writer uses the two ends of a sentence for weight. *Dóminum* or *Deum* may open a line for reverence. Adjectives usually follow their noun in Church Latin (*Spíritus Sanctus*, *vitam ætérnam*), and a genitive usually follows the word it belongs to (*nomen Dómini*, *Agnus Dei*). Both can move for emphasis or for rhythm.

> Grátiam tuam, quǽsumus, Dómine, méntibus nostris infúnde. = Pour forth, we beseech Thee, O Lord, Thy grace into our hearts. // The object opens, the verb closes.
> Magníficat ánima mea Dóminum. = My soul doth magnify the Lord. // Verb, subject, object.
> Deum de Deo, lumen de lúmine. = God of God, light of light.

! Never translate a Latin sentence word by word from left to right. Find the verb, then its subject, then its object, and let the endings gather the rest.

===
? Who loves whom? :: Christum amat Ecclésia
- Christ loves the Church
+ The Church loves Christ
- It could mean either
= Ecclésia is nominative, the subject. Christum is accusative, the object.
?tap Tap the subject. :: Magníficat ánima mea Dóminum
+ ánima
= Ánima is nominative. Dóminum is the object, the one magnified.
?tap Tap the object. :: Panem nostrum quotidiánum da nobis hódie
+ Panem
= Panem is accusative: the thing asked for.
? Who is the subject of this sentence? :: Laudámus te
- Te
+ We, inside the verb
- Nobody
= The ending -mus means we. Te is the object.
? What should you look for first?
+ The verb
- The first word
- The longest word
- A preposition
= The verb tells you what kind of subject and object to look for.
?type Make the Church the subject: The Church praises God. :: ___ laudat Deum
+ Ecclésia
~ The subject takes the nominative.
= Ecclésiam would be the object.

# adjective-agreement | Agreement, and adjectives after to be | 14 | ghent
Goal: Match an adjective to its noun, and read sentences such as Dóminus bonus est.

An English adjective never changes: one _holy_ man, two _holy_ women. A Latin adjective takes the same **gender**, the same **number** and the same **case** as its noun.

## Agreement is not rhyme
Often the endings match by ear: *Spíritum Sanctum*, *Ecclésiam sanctam*. When noun and adjective come from different families, they do not. In *Spíritus Sancti* both words are genitive singular masculine, one fourth declension, one second. They agree perfectly and do not rhyme at all.

|= Agreement across declensions
| Phrase | Noun | Adjective | Both are |
| *Deo omnipoténti* | 2nd declension | 3rd declension | dative singular masculine |
| *bonæ voluntátis* | 3rd | 1st | genitive singular feminine |
| *vita ætérna* | 1st | 1st | nominative singular feminine |
| *sanctum nomen* | 3rd | 2nd | nominative singular neuter |
| *ómnia sǽcula* | 2nd | 3rd | accusative plural neuter |

## Predicate adjectives
When the adjective comes after a form of *esse*, to be, it still agrees with the subject, and it goes in the **nominative**. This is called a **predicate adjective**. A predicate noun works the same way.

> Dóminus bonus est. = The Lord is good.
> Dómine, non sum dignus. = Lord, I am not worthy. // A man says dignus, a woman dignus too at Mass, since the words are the centurion's.
> Pleni sunt cæli et terra glória tua. = Heaven and earth are full of Thy glory. // Pleni is plural, agreeing with cæli and terra together.
> Dignum et iustum est. = It is meet and just. // Neuter, because the subject is an idea and not a person.
> Et Deus erat Verbum. = And the Word was God. // Two nominatives joined by erat.

## Adjectives standing alone
With no noun beside it, an adjective becomes one. *Sancti* are holy ones, saints. *Vivos et mórtuos* are the living and the dead. *Ómnia*, neuter plural, is all things. *Bonum* is a good thing.

> Iudicáre vivos et mórtuos. = To judge the living and the dead.
> Per quem ómnia facta sunt. = By whom all things were made.
> Et unam, sanctam, cathólicam et apostólicam Ecclésiam. = And one, holy, catholic and apostolic Church. // Four adjectives, all waiting for Ecclésiam.

===
? Why sanctam and not sanctum? :: sanctam Ecclésiam
+ Ecclésia is feminine
- Ecclésia is plural
- It is genitive
- It comes first
= The adjective takes the gender of its noun.
?tap Tap the word that omnipoténtem describes. :: Patrem omnipoténtem, factórem cæli et terræ
+ Patrem
= Both are accusative singular masculine.
?type Fill in the form of sanctus: and in the Holy Ghost. :: Et in Spíritum ___
+ Sanctum
~ Spíritum is accusative singular masculine.
= Masculine accusative singular is sanctum.
? Which case does an adjective take after est?
- Accusative
+ Nominative
- Ablative
= A predicate adjective matches the subject.
?tap Bonæ describes which word? :: pax homínibus bonæ voluntátis
+ voluntátis
= Both are genitive singular feminine. Homínibus is dative plural.
?type Say of Mary, using the feminine: Mary is holy. :: María ___ est
+ sancta
~ The masculine is sanctus.
= Predicate adjectives agree with the subject in gender too.

# cases-in-prayer | Reading the cases in the Pater noster and Ave María | 15 | mercy
Goal: Explain the case of every noun in the two prayers you know best.

You have said these prayers in Latin many times. Now read them as a grammarian. Say each line, then name the case of every noun before you look at the table.

## Pater noster
> Pater noster, qui es in cælis, = Our Father, who art in heaven,
> sanctificétur nomen tuum. = hallowed be Thy name.
> Advéniat regnum tuum. = Thy kingdom come.
> Fiat volúntas tua, sicut in cælo et in terra. = Thy will be done on earth as it is in heaven.
> Panem nostrum quotidiánum da nobis hódie, = Give us this day our daily bread,
> et dimítte nobis débita nostra, = and forgive us our trespasses,
> sicut et nos dimíttimus debitóribus nostris. = as we forgive those who trespass against us.
> Et ne nos indúcas in tentatiónem: = And lead us not into temptation:
> sed líbera nos a malo. Amen. = but deliver us from evil. Amen.

|= Every noun explained
| Word | Case | Why |
| *Pater* | vocative | We are calling on Him |
| *cælis* | ablative plural | after *in*, telling where |
| *nomen*, *regnum*, *volúntas* | nominative | each is the subject of its verb |
| *cælo*, *terra* | ablative | after *in*, telling where |
| *Panem* | accusative | the object of *da* |
| *débita* | accusative plural | the object of *dimítte* |
| *debitóribus* | dative plural | the ones to whom we forgive |
| *tentatiónem* | accusative | after *in*, telling where to |
| *malo* | ablative | after *a*, from |

## Ave María
> Ave María, grátia plena, Dóminus tecum. = Hail Mary, full of grace, the Lord is with thee.
> Benedícta tu in muliéribus, = Blessed art thou among women,
> et benedíctus fructus ventris tui, Iesus. = and blessed is the fruit of thy womb, Jesus.
> Sancta María, Mater Dei, = Holy Mary, Mother of God,
> ora pro nobis peccatóribus, = pray for us sinners,
> nunc et in hora mortis nostræ. Amen. = now and at the hour of our death. Amen.

|= Every noun explained
| Word | Case | Why |
| *María*, *Mater* | vocative | We are calling on her |
| *grátia* | ablative | *plenus* takes the ablative: full with grace |
| *Dóminus*, *fructus*, *Iesus* | nominative | subjects, and a name set beside one |
| *muliéribus* | ablative plural | after *in*, among |
| *ventris* | genitive | of the womb |
| *Dei* | genitive | of God |
| *peccatóribus* | ablative plural | set beside *nobis*, after *pro* |
| *hora* | ablative | after *in*, telling when |
| *mortis* | genitive | of death |

! Notice how rarely you needed the English. The ending told you the job, and the job told you the sense.

===
? Why is Pater vocative?
- It comes first
+ God is being addressed
- It has no ending
= The prayer calls on the Father. The form is the same as the nominative.
? Three petitions have a nominative subject. Which verb goes with regnum?
- sanctificétur
+ advéniat
- da
- líbera
= Advéniat regnum tuum: may Thy kingdom come.
?tap Tap the dative that means to those who owe us. :: sicut et nos dimíttimus debitóribus nostris
+ debitóribus
= The ending -ibus is dative here: we forgive to them.
? In cælo and in tentatiónem use two different cases. Why?
- One is singular, one plural
+ One tells where, the other where to
- One is a mistake
= In with the ablative means in. In with the accusative means into.
? What case is grátia in grátia plena?
- Nominative
- Genitive
+ Ablative
= Full with grace. Compare pleni sunt cæli et terra glória tua.
?tap Tap the genitive that means of God. :: Sancta María, Mater Dei, ora pro nobis
+ Dei
= Mother of God.
`,
);
