import { defineModule } from "./parse";

export const module12 = defineModule(
  {
    title: "Practicum: speaking, writing and reading",
    latin: "Exercitátio",
    summary: "Hold a conversation, tell a story, keep a journal, and read the saints in their own Latin.",
  },
  `
# roleplay-dialogues | Six conversations to act out | 28 | matthew
Goal: Take either part in six everyday conversations, and then change them to fit your own life.

Work with a partner if you can. If not, read one part aloud and play the other. **First** listen and repeat. **Then** cover the Latin and speak from the English. **Then** change the names, the times and the answers until the conversation is your own.

## 1. After Mass
@Andréas: Laudétur Iesus Christus! = Praised be Jesus Christ!
@María: In sǽcula! Quid agis, Andréa? = For ever! How are you, Andrew?
@Andréas: Bene, Deo grátias. Et tu? = Well, thanks be to God. And you?
@María: Óptime. Hæc est soror mea, Agnes. = Very well. This is my sister, Agnes.
@Andréas: Gáudeo te cognóscere, Agnes. Unde venis? = I am glad to meet you, Agnes. Where do you come from?
@Agnes: Ex Itália vénio. Hic pulchérrimam Missam audívi. = I come from Italy. I have heard a most beautiful Mass here.
@Andréas: Mane nobíscum! Caféa in aula paráta est. = Stay with us! Coffee is ready in the hall.
@Agnes: Libentíssime. Grátias tibi ago. = Most gladly. Thank you.

## 2. Talking with a priest
Address a priest as *Pater* or *Reverénde Pater*, and a bishop as *Excelléntia Reverendíssima*.
@Lucas: Salve, Pater. Licétne mihi áliquid rogáre? = Good day, Father. May I ask something?
@Pater Thomas: Ita vero, fili mi. Quid est? = Yes indeed, my son. What is it?
@Lucas: Vellem confitéri. Quando confessiónes audis? = I would like to go to confession. When do you hear confessions?
@Pater Thomas: Sábbato, hora quarta. Sed étiam nunc parátus sum. = On Saturday, at four o'clock. But I am ready now as well.
@Lucas: Grátias, Pater. Áliud étiam rogo: visne domum nostram benedícere? = Thank you, Father. I ask another thing too: would you bless our house?
@Pater Thomas: Libénter. Véniam féria quinta. = Gladly. I will come on Thursday.
@Lucas: Bénedic mihi, Pater. = Bless me, Father.
@Pater Thomas: Benedícat te omnípotens Deus, Pater, et Fílius, et Spíritus Sanctus. = May almighty God bless thee, the Father, and the Son, and the Holy Ghost.

*Vellem*, I should like, is an imperfect subjunctive of *volo*, and is more courteous than *volo*.

## 3. The Sunday Gospel and sermon
@Paulus: Quid tibi vidétur de concióne? = What did you think of the sermon?
@Clara: Valde mihi plácuit. Sacérdos de núptiis in Cana locútus est. = It pleased me very much. The priest spoke about the wedding at Cana.
@Paulus: Quid dixit de verbis Maríæ? = What did he say about Mary's words?
@Clara: Dixit Maríam nos semper ad Iesum dúcere: Quodcúmque díxerit vobis, fácite. = He said that Mary always leads us to Jesus: Whatsoever He shall say to you, do ye. // Accusative and infinitive.
@Paulus: Hoc mihi quoque plácuit. Quid ergo faciémus? = That pleased me too. So what shall we do?
@Clara: Cotídie Rosárium recitémus! = Let us say the Rosary every day!

## 4. Ordering food
@Miníster: Salvéte! Quid vultis? = Good day! What would you like?
@Marcus: Ego piscem volo, quæso. Hódie enim féria sexta est. = I would like fish, please. For today is Friday.
@Lúcia: Mihi da cáseum et panem. = Give me cheese and bread.
@Miníster: Quid bibétis? = What will you drink?
@Marcus: Póculum vini albi. = A glass of white wine.
@Lúcia: Et mihi aquam, sine glácie. = And water for me, without ice.
@Marcus: Quanti constat? = How much does it cost?
@Miníster: Vigínti dólares. = Twenty dollars.
@Marcus: Ecce. Cibus óptimus erat! = Here you are. The food was excellent!

## 5. Asking the way
@Viátor: Ignósce mihi. Ubi est ecclésia Sancti Petri? = Excuse me. Where is the church of St Peter?
@Civis: Non longe abest. I recta via usque ad pontem. = It is not far away. Go straight on as far as the bridge.
@Viátor: Et deínde? = And then?
@Civis: Deínde ad déxteram verte. Ecclésiam a sinístra vidébis. = Then turn right. You will see the church on the left.
@Viátor: Quot minútis perveníre possum? = In how many minutes can I get there?
@Civis: Decem minútis, si pédibus is. = In ten minutes, if you go on foot.
@Viátor: Grátias tibi ago. Dóminus tecum! = Thank you. The Lord be with you!

- recta via = straight ahead
- ad déxteram = to the right
- ad sinístram = to the left
- prope = near
- longe = far
- trans = across
- post = behind
- ante = in front of

## 6. How I came to the faith
@Therésia: Quómodo ad fidem cathólicam venísti? = How did you come to the Catholic faith?
@Gregórius: Olim Deum non quærébam. Sed amícus me ad Missam duxit. = Once I was not looking for God. But a friend took me to Mass.
@Therésia: Quid tibi accídit? = What happened to you?
@Gregórius: Siléntium audívi, et intelléxi Christum ibi esse. = I heard the silence, and I understood that Christ was there.
@Therésia: Quando baptizátus es? = When were you baptised?
@Gregórius: In Vigília Pascháli, abhinc tribus annis. Lácrimæ mihi erant præ gáudio. = At the Easter Vigil, three years ago. I had tears for joy.
@Therésia: Magnus est Dóminus! = Great is the Lord!

*Quærébam* paints the scene, and *duxit*, *audívi* and *intelléxi* tell the story. That is the rhythm of all good narrative.

% Introduce a friend to someone after Mass. => Hic est amícus meus, Ioánnes. Hæc est María.
% Ask your priest politely if he can bless a rosary. => Pater, potésne hoc rosárium benedícere, quæso?
% Tell in three sentences how you came to love the Latin Mass. => Olim Missam Latínam non nóveram. Amíca mea me invitávit. Statim Missam amávi.

===
? Which form is more courteous for I should like?
- volo
+ vellem
- velle
= The imperfect subjunctive softens the wish.
? How do you ask the price?
- Quot est?
+ Quanti constat?
- Quando constat?
= At how much does it stand?
?tap Tap the infinitive in the reported sentence. :: Dixit Maríam nos semper ad Iesum dúcere
+ dúcere
= That Mary leads: accusative Maríam and infinitive dúcere.
? Someone says: I recta via. What is he telling you?
- I am on the right road
+ Go straight ahead
- Come back
= I is the command of eo, to go.
? In a story, which tense sets the scene?
- Perfect
+ Imperfect
- Future
= Olim Deum non quærébam.
?type Fill in: Where is the church? :: ___ est ecclésia?
+ Ubi
= Quo asks where to, ubi asks where.
? How do you address a priest?
+ Pater
- Patrem
- Patri
= The vocative, the same as the nominative.

# retelling-stories | Retelling Scripture and the saints | 24 | prodigal
Goal: Tell a Bible story and a saint's life in short Latin sentences of your own.

You do not need long sentences to tell a story well. The Vulgate itself uses short ones. Work in three steps.

**1. List the verbs.** What happened, in order? Write each as a perfect: *venit*, *dixit*, *dedit*.
**2. Add who and what.** One subject, one object. Check the endings.
**3. Join them.** Use *olim* (once), *deínde* (then), *tum* (then), *statim* (at once), *postrídie* (the next day), *tandem* (at last), *autem*, *ergo* and *ítaque*.

! Imperfect for the scene, perfect for the events. *Pastor erat... leo venit... David leónem occídit.*

## The Prodigal Son, in simple Latin
> Homo quidam duos fílios habébat. = A certain man had two sons. // Imperfect: the scene.
> Iúnior fílius patri dixit: Da mihi partem meam. = The younger son said to his father: Give me my share.
> Pater ei pecúniam dedit. = His father gave him money.
> Fílius in regiónem longínquam ábiit, et ibi ómnia consúmpsit. = The son went away into a far country, and there he used up everything.
> Tum fames magna fuit, et ille esuriébat. = Then there was a great famine, and he was hungry.
> Porcos pascébat, et nemo ei cibum dabat. = He was feeding pigs, and no one would give him food. // Imperfects again.
> Tandem dixit: Surgam, et ibo ad patrem meum. = At last he said: I will arise, and will go to my father. // Two futures.
> Pater eum procul vidit, et misericórdia motus est, et cucúrrit. = His father saw him from afar, and was moved with mercy, and ran.
> Fílius dixit: Pater, peccávi in cælum et coram te. = The son said: Father, I have sinned against heaven and before thee.
> Sed pater servis suis dixit: Cito proférte stolam primam! = But the father said to his servants: Bring forth quickly the first robe!
> Hic fílius meus mórtuus erat, et revíxit: períerat, et invéntus est. = This my son was dead, and is come to life again: was lost, and is found. // Two pluperfects and two perfects. Luke 15.

- quidam = a certain
- ábeo, abíre, ábii = to go away
- consúmo, consúmere, consúmpsi = to use up
- fames, -is = hunger, famine
- pasco, páscere = to feed
- procul = from afar
- cito = quickly
- revivísco, revivíscere, revíxi = to come back to life

## St Lawrence
> Sanctus Lauréntius diáconus Románus erat. = St Lawrence was a deacon of Rome.
> Páuperes diligébat, et bona Ecclésiæ eis dabat. = He loved the poor, and used to give them the goods of the Church.
> Præféctus urbis ei dixit: Da mihi thesáuros Ecclésiæ! = The prefect of the city said to him: Give me the treasures of the Church!
> Lauréntius tres dies petívit. = Lawrence asked for three days.
> Post tres dies páuperes, cæcos et claudos addúxit. = After three days he brought in the poor, the blind and the lame.
> Hi, inquit, sunt thesáuri Ecclésiæ. = These, he said, are the treasures of the Church. // Inquit, he said, goes inside the words quoted.
> Præféctus irátus eum in cratícula ussit. = The prefect in anger burned him on a gridiron.
> Lauréntius autem usque ad mortem gáudium servávit. = But Lawrence kept his joy even unto death.

## St Thérèse
> Therésia in Gállia nata est. = Thérèse was born in France.
> Adhuc puélla, in Carmélum intráre volébat. = While still a girl, she wanted to enter Carmel.
> Romam cum patre ivit, et Papam rogávit. = She went to Rome with her father, and asked the Pope.
> Quíndecim annos nata, Carmélum intrávit. = At fifteen years of age she entered Carmel. // Literally: born fifteen years.
> Parvam viam amóris invénit. = She found the little way of love.
> Vigínti quáttuor annos nata, óbiit. = At twenty-four years of age she died. // Óbiit, he or she died, is the word on old graves.

## Now tell it yourself
% Retell the Annunciation in four or five short sentences. => Ángelus Gábriel ad Maríam venit. Dixit: Ave, grátia plena. María timébat. Ángelus dixit: Noli timére. María respóndit: Ecce ancílla Dómini.
% Tell the story of David and Goliath. (gigas, gigántis; funda, sling; lapis, lápidis) => David puer pastor erat. Góliath gigas magnus erat. David fundam et lápidem cepit. Gigántem in fronte percússit. Góliath cécidit.
% Write four sentences about your patron saint. Say where he or she was born, what he or she loved, what he or she did, and how he or she died. => Sanctus Francíscus Assísii natus est. Paupertátem amávit. Fratres multos collégit. Cantans óbiit.
% Tell what happened on Easter morning, from Mark 16. => Mulíeres ad monuméntum venérunt. Lápidem revolútum vidérunt. Ángelus dixit: Surréxit, non est hic.

===
? Which tense tells the events of a story, one after another?
- Imperfect
+ Perfect
- Pluperfect
= Venit, dixit, dedit.
? What does Homo quidam mean?
- That man
+ A certain man
- The same man
= The usual opening of a parable.
?tap Tap the word that means he had been lost. :: mórtuus erat, et revíxit: períerat, et invéntus est
+ períerat
= The pluperfect of péreo, to perish, be lost.
? Quíndecim annos nata means
- born in the year fifteen
+ fifteen years old
- fifteen years ago
= The accusative tells how long.
?type Fill in: The younger son said to his father. :: Iúnior fílius ___ dixit
+ patri
= Dative: to whom he spoke.
? Which word means at last?
- statim
+ tandem
- olim
= Statim is at once, olim is once upon a time.
? Where does inquit stand?
- At the very beginning of the speech
+ Inside the words quoted
- It is never used with a speech
= Hi, inquit, sunt thesáuri Ecclésiæ.

# writing-prompts | Writing: journal, examen, sermon notes and letters | 24 | jerome
Goal: Write a few honest lines of Latin every day.

Write **short, true sentences**. Do not translate English in your head. Think of what happened, and use the Latin you have. Your drafts are kept on this device as you write, and a model answer waits below each one.

## A daily journal
- hódie = today
- heri = yesterday
- cras = tomorrow
- mane = in the morning
- vésperi = in the evening
- deínde = then
- tandem = at last
- áliquid novi = something new

> Hódie sero surréxi. = Today I got up late.
> Mane plúvia erat, sed vésperi cælum serénum fuit. = In the morning there was rain, but in the evening the sky was clear.
> Cum amíco meo diu locútus sum. = I talked for a long time with my friend.
> Librum de Sancto Benedícto légere cœpi. = I began to read a book about St Benedict. // Cœpi, I began, has only perfect forms.

% Write three sentences about today: when you rose, whom you saw, what you did. => Hora sexta surréxi. Matrem meam vidi. Epístulam scripsi et hortum cólui.
% Write what you will do tomorrow. => Cras ad Missam ibo. Deínde amícum infírmum visitábo.

## An evening examen
Five short steps, each with a sentence to begin from.

|= The five steps
| Step | A way to begin |
| Give thanks | *Grátias tibi ago, Dómine, quia...* |
| Ask for light | *Illúmina cor meum.* |
| Look back over the day | *Hódie...* |
| Ask pardon | *Ignósce mihi, Dómine, quia...* |
| Resolve | *Cras, te adiuvánte, ...* |

> Grátias tibi ago, Dómine, quia hódie patiéntiam mihi dedísti. = I thank Thee, Lord, because today Thou gavest me patience.
> Ignósce mihi, quia contra fratrem meum locútus sum. = Forgive me, because I spoke against my brother.
> Cras, te adiuvánte, véniam ab eo petam. = Tomorrow, with Thy help, I will ask his pardon. // An ablative absolute in daily use.

% Write your own examen, with one sentence for each step. => Grátias tibi ago, Dómine, quia dies bonus fuit. Illúmina cor meum. Hódie irátus fui. Ignósce mihi. Cras, te adiuvánte, mansuétus ero.

## Notes on a sermon
Listen for three things and write one line for each.
- De quo locútus est? = What did he speak about?
- Quid dixit? = What did he say?
- Quid fáciam? = What am I to do?

> Sacérdos de caritáte locútus est. = The priest spoke about charity.
> Dixit Deum prius nos dilexísse. = He said that God first loved us. // Perfect infinitive: earlier than the saying.
> Dixit quod Deus prius diléxit nos. = He said that God first loved us. // The other way, with quod.
> Hac hebdómada infírmum visitábo. = This week I will visit a sick person.

% Sum up last Sunday's sermon in three sentences. => Sacérdos de oratióne locútus est. Dixit quod Deus semper nos audit. Cotídie Rosárium recitábo.

## A letter
Latin letters have a fixed and gracious shape. The writer names himself first, then the one he greets, in the dative. *S.D.* stands for *salútem dicit*, sends greetings.

|= The shape of a letter
| Part | Latin | English |
| Greeting | *Marcus Lúciæ salútem dicit.* | Mark sends greetings to Lucy. |
| Opening | *Si vales, bene est; ego váleo.* | If you are well, it is well; I am well. |
| News | *Lítteras tuas accépi et gavísus sum.* | I received your letter and was glad. |
| Request | *Rogo te ut pro me ores.* | I ask you to pray for me. |
| Close | *Vale in Dómino.* | Farewell in the Lord. |
| Date | *Datum Romæ, die prima mensis Maii.* | Given at Rome, the first day of May. |
|: Lítteræ, in the plural, is one letter.

> Anna Therésiæ salútem dicit. = Anna sends greetings to Theresa.
> Grátias tibi ago pro libéllo precum, quem mihi misísti. = Thank you for the little book of prayers which you sent me.
> Cotídie eo utor. = I use it every day. // Utor takes the ablative: eo.
> Spero te mox nos visitatúram esse. = I hope that you will visit us soon. // Future infinitive, feminine because Theresa is a woman.
> Ora pro nobis, sicut nos pro te orámus. Vale in Christo. = Pray for us, as we pray for you. Farewell in Christ.

% Write to a friend: greet him or her, give one piece of news, ask for a prayer, and close. => Petrus Paulo salútem dicit. Heri fílius nobis natus est. Rogo te ut pro eo ores. Vale in Dómino.
% Write to thank a priest for a Mass he offered for you. => Reveréndo Patri Ioánni Clara salútem dicit. Grátias tibi ago, Pater, quia Missam pro patre meo celebrásti. Vale in Dómino.

## Check your own work
**Verbs**: does each ending match its subject? **Nouns**: is the object in the accusative? **Adjectives**: same gender, number and case? **Prepositions**: the right case after each? Then read it aloud. The ear catches what the eye passes over.

===
? How does a Latin letter begin?
- With the name of the one greeted, in the vocative
+ With the writer's name, then the reader's in the dative
- With the date
= Marcus Lúciæ salútem dicit.
? S.D. at the head of a letter stands for
- Sanctus Dóminus
+ salútem dicit
- semper Deus
= Sends greetings.
?tap Tap either word of the ablative absolute. :: Cras, te adiuvánte, véniam ab eo petam
+ te
+ adiuvánte
= With Thee helping.
? Rogo te ut pro me ores. Why ores?
+ It is subjunctive, after a verb of asking
- It is a future
- It is plural
= An indirect command.
?type Fill in: I give Thee thanks. :: Grátias tibi ___, Dómine
+ ago
= First person singular of ago.
? Dixit Deum prius nos dilexísse. What kind of infinitive is dilexísse?
- Present
+ Perfect
- Future
= He had loved us before He was spoken of.
? Which check should you make first?
- Whether the letters are tidy
+ Whether each verb matches its subject
- Whether there are enough adjectives
= The verb holds the sentence together.

# reading-the-masters | Reading the masters: Kempis, Augustine, Leo and Thomas | 30 | disputa
Goal: Read four unadapted passages with notes, and hear four different voices.

These passages are as their authors wrote them. Nothing has been simplified. Read each aloud before you look at the English.

## Thomas à Kempis: the Imitation of Christ, I, 1
About 1420. Short sentences, near to the Vulgate, made to be remembered. This is the easiest of the four, and the best book for a first year of reading.

> Qui séquitur me, non ámbulat in ténebris, dicit Dóminus. = He that followeth Me walketh not in darkness, saith the Lord. // Séquitur is deponent. John 8.
> Hæc sunt verba Christi, quibus admonémur, quátenus vitam eius et mores imitémur, = These are the words of Christ, by which we are admonished that we should imitate His life and His ways, // Quátenus: that, how far. Imitémur is subjunctive.
> si vólumus veráciter illuminári, et ab omni cæcitáte cordis liberári. = if we wish to be truly enlightened, and to be freed from all blindness of heart. // Two passive infinitives after vólumus.
> Vánitas vanitátum, et ómnia vánitas, præter amáre Deum et illi soli servíre. = Vanity of vanities, and all is vanity, except to love God and to serve Him alone. // Infinitives used as nouns after præter. Soli: dative of solus.

- mos, moris = habit; in the plural, way of life
- cǽcitas, -átis = blindness
- veráciter = truly
- præter = except, besides

## St Augustine: Confessions I, 1 and X, 27
About 400. A trained orator speaking to God. He builds by contrast, and rhymes the endings of his verbs.

> Fecísti nos ad te, et inquiétum est cor nostrum, donec requiéscat in te. = Thou hast made us for Thyself, and our heart is restless until it rest in Thee. // Ad te: towards Thee. Donec with the subjunctive: until.
> Sero te amávi, pulchritúdo tam antíqua et tam nova! Sero te amávi! = Late have I loved Thee, O beauty so ancient and so new! Late have I loved Thee! // Pulchritúdo: vocative.
> Et ecce intus eras, et ego foris, et ibi te quærébam; = And behold, Thou wast within, and I was without, and there I was seeking Thee; // Three imperfects: how things were.
> et in ista formósa quæ fecísti, defórmis irruébam. = and unlovely as I was, I rushed upon those lovely things which Thou hast made. // Formósa and defórmis, both from forma: shapely and misshapen.
> Mecum eras, et tecum non eram. = Thou wast with me, and I was not with Thee.
> Vocásti, et clamásti, et rupísti surditátem meam. = Thou didst call, and cry out, and break through my deafness. // Now the perfects: God acts. Vocásti is short for vocavísti.
> Coruscásti, splenduísti, et fugásti cæcitátem meam. = Thou didst flash, and shine, and put my blindness to flight.
> Fragrásti, et duxi spíritum, et anhélo tibi. = Thou wast fragrant, and I drew in my breath, and I pant for Thee.
> Gustávi, et esúrio, et sítio. = I tasted, and I hunger and thirst. // One perfect, two presents: the taste was once, the hunger lasts.
> Tetigísti me, et exársi in pacem tuam. = Thou didst touch me, and I burned for Thy peace. // In with the accusative: towards.

Hearing, sight, smell, taste, touch. God comes to him by all five senses in turn.

- sero = late
- intus = within
- foris = outside
- írruo, irrúere = to rush upon
- súrditas, -átis = deafness
- corúsco, coruscáre = to flash
- anhélo, anheláre = to pant
- exardésco, exardéscere, exársi = to catch fire

## St Leo the Great: first sermon for Christmas
About 450. A Pope speaking to the city of Rome. His Latin is stately, balanced and made to be heard in a large church.

> Salvátor noster, dilectíssimi, hódie natus est: gaudeámus. = Our Saviour, dearly beloved, is born today: let us rejoice. // Natus est: deponent perfect. Gaudeámus: hortatory.
> Neque enim fas est locum esse tristítiæ, ubi natális est vitæ. = For it is not right that there should be a place for sadness, when it is the birthday of life. // Locum esse: accusative and infinitive after fas est.
> Agnósce, o Christiáne, dignitátem tuam: = Recognise, O Christian, thy dignity:
> et divínæ consors factus natúræ, noli in véterem vilitátem degéneri conversatióne redíre. = and having been made a partaker of the divine nature, do not return by an unworthy way of life to thy old baseness. // Factus: having been made. Noli redíre: a negative command. Conversátio: way of life.
> Meménto cuius cápitis et cuius córporis sis membrum. = Remember of what head and of what body thou art a member. // An indirect question: sis is subjunctive.
> Reminíscere quia érutus de potestáte tenebrárum, translátus es in Dei lumen et regnum. = Call to mind that thou hast been snatched from the power of darkness, and carried over into the light and kingdom of God. // Reminíscere: a deponent command. Quia: that.

- fas = what is right before God
- natális, -is = birthday
- consors, consórtis = partaker
- vetus, véteris = old
- degéner, degéneris = unworthy, fallen from its kind
- membrum, -i = member, limb

## St Thomas Aquinas: Summa Theologíæ I, q. 2, a. 3
About 1266. The Latin of the schools: plain words, one meaning each, and an order you can trust. Every article has the same plan.

|= The plan of an article
| Latin | What it does |
| *Vidétur quod non* | It would seem not: the objections |
| *Sed contra* | On the contrary: an authority for the other side |
| *Respóndeo dicéndum quod* | I answer that: his own teaching |
| *Ad primum ergo dicéndum* | To the first objection, then, one must say |

> Respóndeo dicéndum quod Deum esse quinque viis probári potest. = I answer that the existence of God can be proved in five ways. // Deum esse: that God is, the subject of probári potest.
> Prima autem et maniféstior via est, quæ súmitur ex parte motus. = The first and more manifest way is that which is taken from motion. // A comparative, and a passive.
> Certum est enim, et sensu constat, áliqua movéri in hoc mundo. = For it is certain, and evident to the senses, that some things are moved in this world. // Áliqua movéri: accusative and passive infinitive.
> Omne autem quod movétur, ab álio movétur. = Now whatever is moved is moved by another. // Ab álio: agent.

Read it again and mark every connector: *autem*, *enim*, *ergo*. The whole argument hangs on them.

## Four voices
|= How to tell them apart
| Author | Sentences | Listen for |
| Kempis | short, like proverbs | the Vulgate behind the words |
| Augustine | broken, rhyming, urgent | *te*, *tu*, *tibi* |
| Leo | long and balanced | the cursus at the close of a phrase |
| Thomas | exact and orderly | *enim, autem, ergo* |

## Where to go from here
**Read a little every day.** A chapter of St Mark. A page of the *Imitátio*. The collect of the week. Keep a notebook of words you have met three times. Then read the *Confessiónes*, book by book.
And pray what you read. That was the purpose of all of it.

% Write in Latin one sentence you wish to remember, and say why it matters to you. => Inquiétum est cor nostrum, donec requiéscat in te. Hoc verum est: sine Deo quiéscere non possum.
% Finish the course with a thanksgiving of your own. => Grátias tibi ago, Dómine, quia linguam Ecclésiæ tuæ me docuísti.

===
? Why does Augustine use imperfects first, then perfects? :: intus eras... vocásti, et clamásti
+ First how things stood, then what God did
- The perfects are older
- For the rhyme alone
= The scene, and then the event.
?tap Tap one of the two infinitives that depend on præter. :: præter amáre Deum et illi soli servíre
+ amáre
+ servíre
= Except to love, and to serve.
? What is sis in St Leo's sentence? :: Meménto cuius cápitis et cuius córporis sis membrum
- A command
+ A subjunctive in an indirect question
- A future
= Of what head thou art a member.
? Which phrase opens St Thomas's own answer?
- Vidétur quod non
- Sed contra
+ Respóndeo dicéndum quod
= I answer that it must be said that.
? Deum esse probári potest. What can be proved?
- God
+ That God exists
- That God proves
= Accusative and infinitive as the subject.
?type Fill in: our heart is restless. :: inquiétum est ___ nostrum
+ cor
= Neuter, so inquiétum and nostrum are neuter.
? Noli redíre means
- I will not return
+ do not return
- he does not return
= Noli with an infinitive.
? Gustávi, et esúrio, et sítio. Why the change of tense?
+ He tasted once, and the hunger goes on
- It is a mistake
- All three are perfect
= A perfect, then two presents.
`,
);
