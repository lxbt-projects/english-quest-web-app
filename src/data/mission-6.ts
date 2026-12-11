import type { ExerciseItem, Mission } from '../types/mission'

const fb = (correct: string, wrong: string) => ({ correct, wrong })

function sumPoints(items: ExerciseItem[]): number {
  return items
    .filter(item => !item.isBonus)
    .reduce((sum, item) => sum + item.points, 0)
}

// ─── Pack A — Music and the Band ─────────────────────────────────────────────

const packAFlashcards: ExerciseItem[] = [
  {
    id: 'ex-1-1-1',
    prompt: 'to play music',
    acceptedAnswers: ['Musik machen', 'Musik spielen', 'musizieren'],
    feedback: fb('Yes. "To play music" means Musik machen.', '"To play music" means Musik machen or musizieren.'),
    points: 1,
  },
  {
    id: 'ex-1-1-2',
    prompt: 'to join a band',
    acceptedAnswers: ['einer Band beitreten', 'in eine Band eintreten', 'bei einer Band mitmachen', 'einer Band beitreten'],
    feedback: fb('Correct. "To join a band" means einer Band beitreten.', '"To join a band" means einer Band beitreten — or simply: bei einer Band mitmachen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-3',
    prompt: 'member',
    acceptedAnswers: ['Mitglied', 'das Mitglied', 'Bandmitglied'],
    feedback: fb('Yes. "Member" means Mitglied.', '"Member" means Mitglied.'),
    points: 1,
  },
  {
    id: 'ex-1-1-4',
    prompt: 'guitar',
    acceptedAnswers: ['Gitarre', 'die Gitarre'],
    feedback: fb('Right. "Guitar" means Gitarre.', '"Guitar" means Gitarre — one t in English.'),
    points: 1,
  },
  {
    id: 'ex-1-1-5',
    prompt: 'instrument',
    acceptedAnswers: ['Instrument', 'das Instrument', 'Musikinstrument'],
    feedback: fb('Yes. Almost the same word: Instrument.', '"Instrument" means Instrument.'),
    points: 1,
  },
  {
    id: 'ex-1-1-6',
    prompt: 'drums',
    acceptedAnswers: ['Schlagzeug', 'das Schlagzeug', 'Trommeln'],
    feedback: fb('Correct. "Drums" means Schlagzeug.', '"Drums" means Schlagzeug — always plural in English.'),
    points: 1,
  },
  {
    id: 'ex-1-1-7',
    prompt: 'song',
    acceptedAnswers: ['Lied', 'das Lied', 'Song', 'Stück'],
    feedback: fb('Yes. "Song" means Lied.', '"Song" means Lied.'),
    points: 1,
  },
  {
    id: 'ex-1-1-8',
    prompt: 'to sing',
    acceptedAnswers: ['singen'],
    feedback: fb('Right. "To sing" means singen.', '"To sing" means singen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-9',
    prompt: 'to rehearse',
    acceptedAnswers: ['proben', 'üben', 'ueben', 'einstudieren'],
    feedback: fb('Yes. A band rehearses: proben.', '"To rehearse" means proben — practising together before the show.'),
    points: 1,
  },
  {
    id: 'ex-1-1-10',
    prompt: 'poster',
    acceptedAnswers: ['Plakat', 'das Plakat', 'Poster', 'Aushang'],
    feedback: fb('Correct. "Poster" means Plakat.', '"Poster" means Plakat.'),
    points: 1,
  },
]

const packAFillGap: ExerciseItem[] = [
  {
    id: 'ex-1-2-1',
    prompt: 'There is a new ____ on the music room door: the party is on Friday.',
    promptDe: 'An der Tür des Musikraums hängt ein neues ____: Die Party ist am Freitag.',
    acceptedAnswers: ['poster'],
    feedback: fb('Yes. A poster on the door, with the band on it.', 'The missing word is "poster".'),
    points: 3,
  },
  {
    id: 'ex-1-2-2',
    prompt: 'The band has four names on the list. One ____ is crossed out.',
    promptDe: 'Auf der Liste der Band stehen vier Namen. Ein ____ ist durchgestrichen.',
    acceptedAnswers: ['member'],
    feedback: fb('Right. One member is gone, and the poster does not know it yet.', 'The missing word is "member".'),
    points: 3,
  },
  {
    id: 'ex-1-2-3',
    prompt: 'They ____ in the music room every afternoon this week.',
    promptDe: 'Sie ____ diese Woche jeden Nachmittag im Musikraum.',
    acceptedAnswers: ['rehearse'],
    feedback: fb('Yes. Rehearsing is practising together.', 'The missing word is "rehearse".'),
    points: 3,
  },
  {
    id: 'ex-1-2-4',
    prompt: 'Wesley cannot ____, but that has never stopped him.',
    promptDe: 'Wesley kann nicht ____, aber das hat ihn noch nie aufgehalten.',
    acceptedAnswers: ['sing'],
    feedback: fb('Correct. He cannot sing. Loudly.', 'The missing word is "sing".'),
    points: 3,
  },
  {
    id: 'ex-1-2-5',
    prompt: 'Nobody in the band plays the ____ now, and the party is in three days.',
    promptDe: 'Niemand in der Band spielt jetzt ____, und die Party ist in drei Tagen.',
    acceptedAnswers: ['guitar'],
    feedback: fb('Yes. No guitar, three days left.', 'The missing word is "guitar".'),
    points: 3,
  },
]

// ─── The Try-Outs scene ──────────────────────────────────────────────────────

const sceneQuestions: ExerciseItem[] = [
  {
    id: 'ex-2-1-1',
    prompt: 'Which try-out is the loudest?',
    options: ['the twins with two drums', 'the girl who sings', 'Adrian with three chords', 'the music teacher'],
    acceptedAnswers: ['the twins with two drums'],
    feedback: fb('Yes. Thirty seconds, two drums, and Wren says so himself.', 'The twins with two drums are the loudest.'),
    points: 4,
  },
  {
    id: 'ex-2-1-2',
    prompt: 'What does the band still need after all the try-outs?',
    options: ['somebody who plays the guitar', 'more chairs', 'a drummer', 'a bigger room'],
    acceptedAnswers: ['somebody who plays the guitar'],
    feedback: fb('Right. Two days left, and still nobody who plays the guitar.', 'The band still needs somebody who plays the guitar.'),
    points: 4,
  },
  {
    id: 'ex-2-1-3',
    prompt: 'What does Zara do during the try-outs?',
    options: [
      'she sits at the back and says nothing',
      'she sings with the others',
      'she writes down the names',
      'she leaves after the twins',
    ],
    acceptedAnswers: ['she sits at the back and says nothing'],
    feedback: fb('Exactly. She sits at the back the whole afternoon — and her fingers move.', 'She sits at the back and says nothing.'),
    points: 4,
  },
  {
    id: 'ex-2-1-bonus',
    prompt: 'Bonus: What is Zara sitting on?',
    options: ['a guitar case', 'a drum', 'the window sill', 'a pile of chairs'],
    acceptedAnswers: ['a guitar case'],
    feedback: fb('Yes. A guitar case. Adrian only notices it at the end.', 'She is sitting on a guitar case.'),
    points: 3,
    isBonus: true,
  },
]

// ─── Pack B — On Stage ───────────────────────────────────────────────────────

const packBFlashcards: ExerciseItem[] = [
  {
    id: 'ex-3-1-1',
    prompt: 'to play a gig',
    sentence: 'On Friday the band **plays a gig** in the hall.',
    acceptedAnswers: ['einen Auftritt haben', 'ein Konzert spielen', 'auftreten', 'einen Gig spielen'],
    feedback: fb('Yes. "To play a gig" means einen Auftritt haben.', '"To play a gig" means auftreten — one evening, one show.'),
    points: 1,
  },
  {
    id: 'ex-3-1-2',
    prompt: 'live on stage',
    sentence: 'Nobody has heard them **live on stage** before.',
    acceptedAnswers: ['live auf der Bühne', 'live auf der Buehne', 'live', 'live auftreten'],
    feedback: fb('Correct. "Live on stage" means live auf der Bühne — and "live" rhymes with "five" here.', '"Live on stage" means live auf der Bühne. Careful: "live" (rhymes with five), not "life".'),
    points: 1,
  },
  {
    id: 'ex-3-1-3',
    prompt: 'stage',
    sentence: 'On Thursday the **stage** in the hall is still empty.',
    acceptedAnswers: ['Bühne', 'Buehne', 'die Bühne', 'die Buehne'],
    feedback: fb('Yes. "Stage" means Bühne.', '"Stage" means Bühne.'),
    points: 1,
  },
  {
    id: 'ex-3-1-4',
    prompt: 'backstage',
    sentence: 'They wait **backstage** behind a grey curtain.',
    acceptedAnswers: ['hinter der Bühne', 'hinter der Buehne', 'Backstage', 'hinter den Kulissen'],
    feedback: fb('Right. "Backstage" means hinter der Bühne.', '"Backstage" means hinter der Bühne.'),
    points: 1,
  },
  {
    id: 'ex-3-1-5',
    prompt: 'audience',
    sentence: 'The **audience** liked the show.',
    acceptedAnswers: ['Publikum', 'das Publikum', 'Zuschauer', 'die Zuschauer'],
    feedback: fb('Yes. "Audience" means Publikum.', '"Audience" means Publikum — everybody who is watching.'),
    points: 1,
  },
  {
    id: 'ex-3-1-6',
    prompt: 'to clap',
    sentence: 'After the last song two hundred people **clap** their hands.',
    acceptedAnswers: ['klatschen', 'applaudieren', 'Beifall klatschen'],
    feedback: fb('Correct. "To clap" means klatschen.', '"To clap" means klatschen.'),
    points: 1,
  },
  {
    id: 'ex-3-1-7',
    prompt: 'eye contact',
    sentence: 'Zara needs **eye contact** with somebody she knows.',
    acceptedAnswers: ['Blickkontakt', 'der Blickkontakt', 'Augenkontakt'],
    feedback: fb('Yes. "Eye contact" means Blickkontakt.', '"Eye contact" means Blickkontakt — looking at somebody who is looking back.'),
    points: 1,
  },
  {
    id: 'ex-3-1-8',
    prompt: 'style of clothes',
    sentence: 'The twins turn up in the same **style of clothes**, twice.',
    acceptedAnswers: ['Kleidungsstil', 'der Kleidungsstil', 'Klamottenstil', 'Stil der Kleidung'],
    feedback: fb('Right. "Style of clothes" means Kleidungsstil.', '"Style of clothes" means Kleidungsstil.'),
    points: 1,
  },
  {
    id: 'ex-3-1-9',
    prompt: 'at first',
    sentence: '**At first** nobody wants to go on.',
    acceptedAnswers: ['zuerst', 'anfangs', 'am Anfang', 'zunächst', 'zunaechst'],
    feedback: fb('Yes. "At first" means zuerst or anfangs.', '"At first" means zuerst — and it says that things change later.'),
    points: 1,
  },
  {
    id: 'ex-3-1-10',
    prompt: 'only a few',
    sentence: '**Only a few** people know that Zara plays.',
    acceptedAnswers: ['nur ein paar', 'nur wenige', 'bloß ein paar', 'bloss ein paar'],
    feedback: fb('Correct. "Only a few" means nur ein paar.', '"Only a few" means nur ein paar or nur wenige.'),
    points: 1,
  },
]

const packBQuestions: ExerciseItem[] = [
  {
    id: 'ex-3-2-1',
    prompt: 'Everybody in the hall is watching the band. They are the …',
    options: ['audience', 'members', 'instruments', 'posters'],
    acceptedAnswers: ['audience'],
    feedback: fb('Yes. The people watching are the audience.', 'Everybody watching is the "audience".'),
    points: 3,
  },
  {
    id: 'ex-3-2-2',
    prompt: 'The song is over and two hundred people do it with their hands. They …',
    options: ['clap', 'sing', 'rehearse', 'join'],
    acceptedAnswers: ['clap'],
    feedback: fb('Correct. They clap.', 'With their hands, after a song: they "clap".'),
    points: 3,
  },
  {
    id: 'ex-3-2-3',
    prompt: 'Zara looks at Adrian, and Adrian looks back. That is …',
    options: ['eye contact', 'a style of clothes', 'an audience', 'a gig'],
    acceptedAnswers: ['eye contact'],
    feedback: fb('Yes. And it is the thing that keeps her standing there.', 'Looking at somebody who looks back is "eye contact".'),
    points: 3,
  },
  {
    id: 'ex-3-2-4',
    prompt: 'The curtain is grey and the floor is full of cables. You are …',
    options: ['backstage', 'on stage', 'at first', 'famous'],
    acceptedAnswers: ['backstage'],
    feedback: fb('Right. Behind the stage: backstage.', 'Behind the stage is "backstage".'),
    points: 3,
  },
  {
    id: 'ex-3-2-5',
    prompt: 'Six people in a hall of two hundred know her name. That is …',
    options: ['only a few', 'the audience', 'at first', 'a member'],
    acceptedAnswers: ['only a few'],
    feedback: fb('Yes. Six out of two hundred is only a few.', 'Six out of two hundred is "only a few".'),
    points: 3,
  },
  {
    id: 'ex-3-2-6',
    prompt: 'Nobody wants to start. Later, everybody wants to. ____ it was quiet.',
    options: ['At first', 'Backstage', 'Live on stage', 'Only a few'],
    acceptedAnswers: ['At first'],
    feedback: fb('Correct. At first — and then it changed.', 'The missing words are "at first".'),
    points: 3,
  },
]

// ─── Grammar — comparing things ──────────────────────────────────────────────

const grammarComparing: ExerciseItem[] = [
  {
    id: 'ex-4-1-1',
    prompt: 'Wesley’s drum is ___ than Wren’s drum.',
    promptDe: 'Wesleys Trommel ist lauter als Wrens Trommel.',
    options: ['louder', 'loudest', 'more loud'],
    acceptedAnswers: ['louder'],
    feedback: fb('Yes. Two things, so: louder than.', 'Two things are compared, so it is "louder than".'),
    points: 3,
  },
  {
    id: 'ex-4-1-2',
    prompt: 'The twins are louder ___ a train.',
    promptDe: 'Die Zwillinge sind lauter als ein Zug.',
    options: ['than', 'as', 'that'],
    acceptedAnswers: ['than'],
    feedback: fb('Correct. German says als, English says than. Never "louder as".', 'English compares with "than": louder than a train.'),
    points: 3,
  },
  {
    id: 'ex-4-1-3',
    prompt: 'Of all four try-outs, hers is ___ .',
    promptDe: 'Von allen vier Vorspielen ist ihres das beste.',
    options: ['the best', 'the goodest', 'the most good'],
    acceptedAnswers: ['the best'],
    feedback: fb('Yes. good → better → the best. You learn this one as a pair.', 'It is "the best" — good → better → the best.'),
    points: 3,
  },
  {
    id: 'ex-4-1-4',
    prompt: 'This song is ___ than their old one.',
    promptDe: 'Dieses Lied ist berühmter als ihr altes.',
    options: ['more famous', 'famouser', 'most famous'],
    acceptedAnswers: ['more famous'],
    feedback: fb('Right. Long adjectives take "more", not -er.', '"Famous" is long, so: more famous than.'),
    points: 3,
  },
  {
    id: 'ex-4-1-5',
    prompt: 'Zara looks ___ than she feels.',
    promptDe: 'Zara sieht ruhiger aus, als sie sich fühlt.',
    options: ['calmer', 'more calmer', 'calmest'],
    acceptedAnswers: ['calmer'],
    feedback: fb('Yes. One -er is enough. Never "more calmer".', 'It is "calmer than" — you never use "more" and -er together.'),
    points: 3,
  },
  {
    id: 'ex-4-1-6',
    prompt: 'Friday is ___ evening of the whole year at the Academy.',
    promptDe: 'Freitag ist der glücklichste Abend des ganzen Jahres an der Akademie.',
    options: ['the happiest', 'the happyest', 'the most happiest'],
    acceptedAnswers: ['the happiest'],
    feedback: fb('Correct. happy → happier → the happiest: the y becomes i.', 'It is "the happiest" — the y turns into an i.'),
    points: 3,
  },
]

const grammarSentences: ExerciseItem[] = [
  {
    id: 'ex-4-2-1',
    prompt: 'Wren / is / louder / than / Wesley',
    promptDe: 'Wren ist lauter als Wesley.',
    tiles: ['louder', 'Wren', 'Wesley', 'is', 'than', 'loudest', 'as'],
    correctOrder: ['Wren', 'is', 'louder', 'than', 'Wesley'],
    acceptedAnswers: ['Wren is louder than Wesley'],
    feedback: fb('"Wren is louder than Wesley." Both of them disagree.', 'Comparing two people takes "louder" and "than".'),
    points: 3,
  },
  {
    id: 'ex-4-2-2',
    prompt: 'She / is / the / best / guitar player',
    promptDe: 'Sie ist die beste Gitarristin.',
    tiles: ['best', 'She', 'guitar player', 'is', 'the', 'better', 'most'],
    correctOrder: ['She', 'is', 'the', 'best', 'guitar player'],
    acceptedAnswers: ['She is the best guitar player'],
    feedback: fb('Yes. One of many, so: the best.', 'One above all the others takes "the best", not "better".'),
    points: 3,
  },
  {
    id: 'ex-4-2-3',
    prompt: 'This / hall / is / bigger / than / our room',
    promptDe: 'Diese Halle ist größer als unser Zimmer.',
    tiles: ['bigger', 'This', 'our room', 'hall', 'than', 'is', 'biggest', 'as'],
    correctOrder: ['This', 'hall', 'is', 'bigger', 'than', 'our room'],
    acceptedAnswers: ['This hall is bigger than our room'],
    feedback: fb('Exactly. big → bigger: the g doubles.', 'Two things, so "bigger" and "than".'),
    points: 3,
  },
  {
    id: 'ex-4-2-4',
    prompt: 'Tonight / is / the / happiest / evening',
    promptDe: 'Heute Abend ist der glücklichste Abend.',
    tiles: ['happiest', 'Tonight', 'evening', 'the', 'is', 'happier', 'more'],
    correctOrder: ['Tonight', 'is', 'the', 'happiest', 'evening'],
    acceptedAnswers: ['Tonight is the happiest evening'],
    feedback: fb('Right. happy → the happiest.', 'One evening above all the others takes "the happiest".'),
    points: 3,
  },
]

// ─── Pack C — Noticing and Comparing ─────────────────────────────────────────

const packCFlashcards: ExerciseItem[] = [
  {
    id: 'ex-5-1-1',
    prompt: 'famous',
    sentence: '**Famous** bands play in big halls.',
    acceptedAnswers: ['berühmt', 'beruehmt', 'bekannt'],
    feedback: fb('Yes. "Famous" means berühmt.', '"Famous" means berühmt or bekannt.'),
    points: 1,
  },
  {
    id: 'ex-5-1-2',
    prompt: 'missing',
    sentence: 'The band is **missing** one member.',
    acceptedAnswers: ['fehlend', 'fehlt', 'vermisst', 'abwesend'],
    feedback: fb('Correct. "To be missing" means fehlen.', '"Missing" means fehlend — the band is missing a member: der Band fehlt ein Mitglied.'),
    points: 1,
  },
  {
    id: 'ex-5-1-3',
    prompt: 'to take a look at',
    sentence: 'Adrian **takes a look at** Vale by the door.',
    acceptedAnswers: ['sich ansehen', 'ansehen', 'anschauen', 'einen Blick werfen auf'],
    feedback: fb('Yes. "To take a look at" means sich etwas ansehen.', '"To take a look at" means sich etwas ansehen.'),
    points: 1,
  },
  {
    id: 'ex-5-1-4',
    prompt: 'to be connected to',
    sentence: 'This topic **is connected to** the discussion from last week.',
    acceptedAnswers: ['verbunden sein mit', 'angeschlossen sein an', 'verbunden werden mit', 'angeschlossen werden an'],
    feedback: fb('Right. "To be connected to" means verbunden sein mit.', '"To be connected to" means verbunden sein mit — a cable, or two people.'),
    points: 1,
  },
  {
    id: 'ex-5-1-5',
    prompt: 'to go to a concert',
    sentence: 'At home Zara liked **to go to a concert** every summer.',
    acceptedAnswers: ['auf ein Konzert gehen', 'zu einem Konzert gehen', 'ins Konzert gehen'],
    feedback: fb('Yes. "To go to a concert" means auf ein Konzert gehen.', '"To go to a concert" means auf ein Konzert gehen.'),
    points: 1,
  },
  {
    id: 'ex-5-1-6',
    prompt: 'at school',
    sentence: 'Nobody **at school** knew that she plays.',
    acceptedAnswers: ['in der Schule', 'an der Schule'],
    feedback: fb('Correct. "At school" means in der Schule.', '"At school" means in der Schule.'),
    points: 1,
  },
  {
    id: 'ex-5-1-7',
    prompt: 'to borrow',
    sentence: 'Adrian has **to borrow** a guitar for his try-out.',
    acceptedAnswers: ['sich ausleihen', 'ausleihen', 'leihen', 'borgen'],
    feedback: fb('Yes. "To borrow" means sich etwas ausleihen.', '"To borrow" means sich etwas ausleihen — and give it back.'),
    points: 1,
  },
  {
    id: 'ex-5-1-8',
    prompt: 'to be allowed',
    sentence: 'First-years are **allowed** to stay up until ten tonight.',
    acceptedAnswers: ['dürfen', 'duerfen', 'erlaubt sein'],
    feedback: fb('Right. "To be allowed" means dürfen.', '"To be allowed" means dürfen. English needs three words where German has one.'),
    points: 1,
  },
  {
    id: 'ex-5-1-9',
    prompt: 'at the same time',
    sentence: 'Both twins start **at the same time**, which is the problem.',
    acceptedAnswers: ['gleichzeitig', 'zur gleichen Zeit', 'zur selben Zeit'],
    feedback: fb('Yes. "At the same time" means gleichzeitig.', '"At the same time" means gleichzeitig.'),
    points: 1,
  },
  {
    id: 'ex-5-1-10',
    prompt: 'in the end',
    sentence: '**In the end**, she walks on without saying anything.',
    acceptedAnswers: ['am Ende', 'schließlich', 'schliesslich', 'zum Schluss'],
    feedback: fb('Correct. "In the end" means am Ende.', '"In the end" means am Ende or schließlich.'),
    points: 1,
  },
]

const packCSpeedRound: ExerciseItem[] = [
  {
    id: 'ex-5-2-1',
    prompt: 'famous',
    promptDe: 'berühmt',
    acceptedAnswers: ['famous'],
    feedback: fb('Fast and right. "Berühmt" = famous.', '"Berühmt" means "famous".'),
    points: 1,
  },
  {
    id: 'ex-5-2-2',
    prompt: 'missing',
    promptDe: 'fehlend',
    acceptedAnswers: ['missing'],
    feedback: fb('Yes. "Fehlend" = missing.', '"Fehlend" means "missing".'),
    points: 1,
  },
  {
    id: 'ex-5-2-3',
    prompt: 'to borrow',
    promptDe: 'sich ausleihen',
    acceptedAnswers: ['to borrow', 'borrow'],
    feedback: fb('Correct. "Sich ausleihen" = to borrow.', '"Sich ausleihen" means "to borrow".'),
    points: 1,
  },
  {
    id: 'ex-5-2-4',
    prompt: 'at the same time',
    promptDe: 'gleichzeitig',
    acceptedAnswers: ['at the same time'],
    feedback: fb('Good. "Gleichzeitig" = at the same time.', '"Gleichzeitig" means "at the same time".'),
    points: 1,
  },
  {
    id: 'ex-5-2-5',
    prompt: 'in the end',
    promptDe: 'am Ende',
    acceptedAnswers: ['in the end'],
    feedback: fb('Yes. "Am Ende" = in the end.', '"Am Ende" means "in the end".'),
    points: 1,
  },
  {
    id: 'ex-5-2-6',
    prompt: 'to be allowed',
    promptDe: 'dürfen',
    acceptedAnswers: ['to be allowed', 'be allowed', 'allowed'],
    feedback: fb('Fast. "Dürfen" = to be allowed.', '"Dürfen" means "to be allowed".'),
    points: 1,
  },
]

// ─── Final Challenge ─────────────────────────────────────────────────────────

const finalGrammar: ExerciseItem[] = [
  {
    id: 'ex-6-1-1',
    prompt: 'The hall is ___ than the music room.',
    promptDe: 'Die Halle ist größer als der Musikraum.',
    options: ['bigger', 'more big', 'biggest'],
    acceptedAnswers: ['bigger'],
    feedback: fb('Yes. big → bigger, and the g doubles.', 'Two rooms compared: "bigger than".'),
    points: 3,
  },
  {
    id: 'ex-6-1-2',
    prompt: 'That was ___ evening of the whole year.',
    promptDe: 'Das war der beste Abend des ganzen Jahres.',
    options: ['the best', 'the better', 'the most good'],
    acceptedAnswers: ['the best'],
    feedback: fb('Correct. Of the whole year, so: the best.', 'One out of all of them: "the best".'),
    points: 3,
  },
  {
    id: 'ex-6-1-3',
    prompt: 'Her hands are ___ than they were backstage.',
    promptDe: 'Ihre Hände sind ruhiger als hinter der Bühne.',
    options: ['steadier', 'more steadier', 'steadiest'],
    acceptedAnswers: ['steadier'],
    feedback: fb('Yes. steady → steadier: the y turns into an i.', 'It is "steadier than" — one comparative, never "more steadier".'),
    points: 3,
  },
  {
    id: 'ex-6-1-4',
    prompt: 'This song is ___ than the one before.',
    promptDe: 'Dieses Lied ist schwieriger als das davor.',
    options: ['more difficult', 'difficulter', 'most difficult'],
    acceptedAnswers: ['more difficult'],
    feedback: fb('Right. Long adjective, so "more".', '"Difficult" is long: more difficult than.'),
    points: 3,
  },
  {
    id: 'ex-6-1-5',
    prompt: 'The audience claps ___ for the last song than for the first.',
    promptDe: 'Das Publikum klatscht beim letzten Lied lauter als beim ersten.',
    options: ['louder', 'loudest', 'as loud'],
    acceptedAnswers: ['louder'],
    feedback: fb('Yes — and it is not close.', 'Two songs compared: "louder than".'),
    points: 3,
  },
]

const finalVocabulary: ExerciseItem[] = [
  {
    id: 'ex-6-2-1',
    prompt: 'stage',
    promptDe: 'Bühne',
    acceptedAnswers: ['stage', 'the stage'],
    feedback: fb('Yes. "Bühne" = stage.', '"Bühne" means "stage".'),
    points: 1,
  },
  {
    id: 'ex-6-2-2',
    prompt: 'audience',
    promptDe: 'Publikum',
    acceptedAnswers: ['audience', 'the audience'],
    feedback: fb('Correct. "Publikum" = audience.', '"Publikum" means "audience".'),
    points: 1,
  },
  {
    id: 'ex-6-2-3',
    prompt: 'guitar',
    promptDe: 'Gitarre',
    acceptedAnswers: ['guitar', 'a guitar'],
    feedback: fb('Good. "Gitarre" = guitar.', '"Gitarre" means "guitar".'),
    points: 1,
  },
  {
    id: 'ex-6-2-4',
    prompt: 'member',
    promptDe: 'Mitglied',
    acceptedAnswers: ['member', 'a member'],
    feedback: fb('Yes. "Mitglied" = member.', '"Mitglied" means "member".'),
    points: 1,
  },
  {
    id: 'ex-6-2-5',
    prompt: 'eye contact',
    promptDe: 'Blickkontakt',
    acceptedAnswers: ['eye contact'],
    feedback: fb('Exactly. "Blickkontakt" = eye contact.', '"Blickkontakt" means "eye contact".'),
    points: 1,
  },
]

const finalSentence: ExerciseItem[] = [
  {
    id: 'ex-6-3-1',
    prompt: 'It / is / easier / if / you / look at us',
    promptDe: 'Es ist leichter, wenn du uns ansiehst.',
    tiles: ['easier', 'It', 'look at us', 'if', 'you', 'is', 'easiest', 'easy'],
    correctOrder: ['It', 'is', 'easier', 'if', 'you', 'look at us'],
    acceptedAnswers: ['It is easier if you look at us'],
    feedback: fb('"It is easier if you look at us." That is the whole trick, and it works.', '"Easier" compares tonight with before, and "if" opens the second half.'),
    points: 3,
  },
]

// ─── Mission ─────────────────────────────────────────────────────────────────

const mission6: Mission = {
  id: 'mission-6',
  title: 'Mission 6: The Missing Member',
  titleDe: 'Mission 6: Das fehlende Mitglied',

  // Vivienne speaks the phase cards because she is the one who hands Mission 6
  // over on the Hub (`guideLines.afterDone['mission-5']`), which is the rule
  // every mission before this one follows. Her Mission 3 lines are the set to
  // read against: these must not repeat them, so they lean on the band, the
  // poster and Friday. Every card a child sees falls before the party — the
  // last phase ends the mission, so no card ever looks back at Friday.
  beatLines: {
    speaker: 'Vivienne',
    perfect: 'Not one wrong. Keep that up until Friday.',
    good: 'Most of it right. The band has had worse.',
    weak: 'That phase went off key. Nobody on Friday will hear it.',
    nothing: 'No points in this part. Read it properly.',
  },

  complete: {
    stamp: 'The Missing Member',
    stampDe: 'Das fehlende Mitglied',
    maxPoints: 134,
    bonusPoints: 3,
    learningSummary: [
      { en: '30 new English words: music and the band, on stage, noticing and comparing', de: '30 neue englische Wörter: Musik und Band, auf der Bühne, bemerken und vergleichen' },
      { en: 'Comparing two things: louder than, bigger than, more famous than — than, never as', de: 'Zwei Dinge vergleichen: louder than, bigger than, more famous than — than, nie as' },
      { en: 'The best of all of them: the biggest, the happiest, the best', de: 'Das Beste von allen: the biggest, the happiest, the best' },
      { en: 'You found the band a guitar player, and stood in the front row for her', de: 'Du hast der Band eine Gitarristin besorgt und bist für sie in der ersten Reihe gestanden' },
    ],
    nextMissionTeaser: {
      en: 'Backstage, after everybody has gone, there is one guitar case left. It is not hers.',
      de: 'Hinter der Bühne steht, als alle weg sind, noch ein Gitarrenkoffer. Es ist nicht ihrer.',
    },
    scoreTableRows: [
      { label: 'Pack A — Flashcards', maxPoints: 10 },
      { label: 'Pack A — Fill the gap', maxPoints: 15 },
      { label: 'The Try-Outs — Comprehension', maxPoints: 12 },
      { label: 'The Try-Outs — Bonus question', maxPoints: 3, isBonus: true },
      { label: 'Pack B — Flashcards', maxPoints: 10 },
      { label: 'Pack B — What does it mean?', maxPoints: 18 },
      { label: 'Grammar — Compare them', maxPoints: 18 },
      { label: 'Grammar — Build the sentence', maxPoints: 12 },
      { label: 'Pack C — Flashcards', maxPoints: 10 },
      { label: 'Pack C — Speed round', maxPoints: 6 },
      { label: 'Final Challenge', maxPoints: 23 },
    ],
  },
  phases: [
    {
      id: 'phase-0',
      title: 'Cold Open',
      segments: [
        {
          kind: 'story',
          text:
            'After Halloween the Academy goes quiet. Lessons. Homework. Rain outside for two days.\n' +
            'Nobody joins competitions or explores the village, and nobody wants to.\n\n' +
            'On Tuesday there is a new poster on the music room door. The school party is on Friday, with a band ' +
            'live on stage, and underneath, in smaller letters: anybody can perform.\n\n' +
            'Under that there is a list of four names. One of them is crossed out.\n\n' +
            '"Why is that name crossed out?" Adrian asks.\n\n' +
            'Vivienne does not stop walking. "She went home at half-term. Nobody told the poster."\n\n' +
            'Wren reads the list twice. "They are missing a member."\n' +
            'Wesley is already looking for a pen. "They are missing two. They just do not know it yet."',
          textDe:
            'Nach Halloween wird es still an der Akademie. Unterricht. Hausaufgaben. Zwei Tage lang Regen draußen.\n' +
            'Niemand macht bei Wettbewerben mit, niemand erkundet das Dorf, und niemand will das.\n\n' +
            'Am Dienstag hängt ein neues Plakat an der Tür des Musikraums. Die Schulparty ist am Freitag, mit einer Band ' +
            'live auf der Bühne, und darunter, in kleineren Buchstaben: Auftreten darf jeder.\n\n' +
            'Darunter steht eine Liste mit vier Namen. Einer davon ist durchgestrichen.\n\n' +
            '"Warum ist der Name durchgestrichen?", fragt Adrian.\n\n' +
            'Vivienne bleibt nicht stehen. "Sie ist in den Herbstferien nach Hause gefahren. Dem Plakat hat es keiner gesagt."\n\n' +
            'Wren liest die Liste zweimal. "Der Band fehlt ein Mitglied."\n' +
            'Wesley sucht schon einen Stift. "Ihr fehlen zwei. Sie wissen es nur noch nicht."',
          character: 'Adrian',
          isSpeech: true,
          proceedLabel: 'Read the poster again',
          proceedLabelDe: 'Plakat noch einmal lesen',
        },
      ],
    },
    {
      id: 'phase-1',
      title: 'Vocabulary Pack A: Music and the Band',
      segments: [
        {
          kind: 'story',
          text:
            '"Three days," says Vivienne. "A band with no guitar player, and a hall with two hundred fans coming."\n' +
            'She looks at Adrian. "If you are going there, learn the words first."\n\n' +
            'Vocabulary Pack A: Music and the Band.',
          textDe:
            '"Drei Tage", sagt Vivienne. "Eine Band ohne Gitarristin und eine Halle, in die zweihundert Fans kommen."\n' +
            'Sie sieht Adrian an. "Wenn du da hingehst, lern zuerst die Wörter."\n\n' +
            'Vokabel-Pack A: Musik und Band.',
          character: 'Vivienne',
          isSpeech: true,
          proceedLabel: 'Start Pack A',
          proceedLabelDe: 'Pack A starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-1-1',
            label: 'Pack A — Flashcards',
            type: 'flashcard',
            category: 'vocab',
            theme: 'Music and the Band',
            instruction: 'I show you the English word. Type the German meaning.',
            instructionDe: 'Ich zeige dir das englische Wort. Tippe die deutsche Bedeutung.',
            items: packAFlashcards,
            maxPoints: sumPoints(packAFlashcards),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-1-2',
            label: 'Pack A — Fill the gap',
            type: 'fill-gap',
            category: 'vocab',
            theme: 'Music and the Band',
            instruction: 'Type the missing word.',
            instructionDe: 'Tippe das fehlende Wort.',
            items: packAFillGap,
            maxPoints: sumPoints(packAFillGap),
          },
        },
      ],
    },
    {
      id: 'phase-2',
      title: 'The Try-Outs',
      segments: [
        {
          kind: 'story',
          text:
            'Wednesday afternoon, music room. Read what happens — or press Listen and hear it.\n\n' +
            'THE TRY-OUTS\n\n' +
            'Four people want to join the band, and the band wants a guitar player.\n\n' +
            'Wren and Wesley go first, with two drums and one song. It lasts thirty seconds. "We were the loudest,"\n' +
            'says Wren proudly, which is true, but not what the band was looking for.\n\n' +
            'A girl from the first floor sings next. When she finishes, Wesley says, "She is better than us," and Wren ' +
            'agrees without arguing, which happens about once a term.\n\n' +
            'Adrian plays three chords on a borrowed guitar before a string breaks. He laughs first, ' +
            'so that nobody has to decide whether to laugh.\n\n' +
            'So: the band still has no guitar player, and the party is in two days.\n\n' +
            'Zara sits at the back the whole afternoon and says nothing. Adrian only notices two things on the way out:\n' +
            'that her fingers have been moving the whole time, and that she is sitting on a guitar case.',
          textDe:
            'Mittwochnachmittag, Musikraum. Lies, was passiert — oder drücke auf Listen und hör zu.\n\n' +
            'DIE VORSPIELE\n\n' +
            'Vier Leute wollen der Band beitreten, und die Band will eine Gitarristin.\n\n' +
            'Wren und Wesley fangen an, mit zwei Trommeln und einem Lied. Es dauert dreißig Sekunden. "Wir waren die ' +
            'Lautesten", sagt Wren stolz, was stimmt, aber nicht das, was die Band gesucht hat.\n\n' +
            'Danach singt ein Mädchen aus dem ersten Stock. Als sie fertig ist, sagt Wesley: "Sie ist besser als wir", ' +
            'und Wren stimmt zu, ohne zu streiten, was etwa einmal pro Halbjahr vorkommt.\n\n' +
            'Adrian spielt drei Akkorde auf einer geliehenen Gitarre, dann reißt eine Saite. Er lacht zuerst, ' +
            'damit niemand entscheiden muss, ob er lachen soll.\n\n' +
            'Also: Die Band hat immer noch keine Gitarristin, und die Party ist in zwei Tagen.\n\n' +
            'Zara sitzt den ganzen Nachmittag hinten und sagt nichts. Adrian bemerkt erst auf dem Weg hinaus zwei Dinge:\n' +
            'dass ihre Finger die ganze Zeit in Bewegung waren, und dass sie auf einem Gitarrenkoffer sitzt.',
          proceedLabel: 'Answer the questions',
          proceedLabelDe: 'Fragen beantworten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-2-1',
            label: 'The Try-Outs — Comprehension',
            type: 'multiple-choice',
            category: 'reading',
            theme: 'Reading comprehension',
            instruction: 'Choose the correct answer.',
            instructionDe: 'Wähle die richtige Antwort.',
            items: sceneQuestions,
            maxPoints: sumPoints(sceneQuestions),
          },
        },
      ],
    },
    {
      id: 'phase-3',
      title: 'Vocabulary Pack B: On Stage',
      segments: [
        {
          kind: 'story',
          text:
            '"She plays," Adrian says at breakfast. "Zara. She plays, she should join the band!"\n\n' +
            '"Then ask her," says Wren.\n' +
            '"We asked her," says Wesley. "Twice."\n' +
            '"She said no twice," says Wren. "That is two more noes than most people get."\n\n' +
            'Thursday is for the hall and the last rehearsals. The band tries to play their songs without a guitar, ' +
            'and it is not the same.\n\n' +
            'Vocabulary Pack B: On Stage.',
          textDe:
            '"Sie spielt", sagt Adrian beim Frühstück. "Zara. Sie spielt, sie sollte in die Band!"\n\n' +
            '"Dann frag sie", sagt Wren.\n' +
            '"Wir haben sie gefragt", sagt Wesley. "Zweimal."\n' +
            '"Sie hat zweimal Nein gesagt", sagt Wren. "Das sind zwei Neins mehr, als die meisten bekommen."\n\n' +
            'Der Donnerstag gehört der Halle und den letzten Proben. Die Band versucht, ihre Lieder ohne Gitarre zu ' +
            'spielen, und es ist nicht dasselbe.\n\n' +
            'Vokabel-Pack B: Auf der Bühne.',
          character: 'Wren & Wesley',
          isSpeech: true,
          proceedLabel: 'Start Pack B',
          proceedLabelDe: 'Pack B starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-3-1',
            label: 'Pack B — Flashcards',
            type: 'flashcard',
            category: 'vocab',
            theme: 'On Stage',
            instruction: 'Read the sentence. Type the German for the highlighted word.',
            instructionDe: 'Lies den Satz. Tippe die deutsche Bedeutung des hervorgehobenen Wortes.',
            items: packBFlashcards,
            maxPoints: sumPoints(packBFlashcards),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-3-2',
            label: 'Pack B — What does it mean?',
            type: 'multiple-choice',
            category: 'vocab',
            theme: 'On Stage',
            instruction: 'Choose the word that fits.',
            instructionDe: 'Wähle das passende Wort.',
            items: packBQuestions,
            maxPoints: sumPoints(packBQuestions),
          },
        },
      ],
    },
    {
      id: 'phase-4',
      title: 'Grammar: Comparing Things',
      segments: [
        {
          kind: 'story',
          text:
            'Adrian carries two chairs past Vivienne and keeps the argument going on his own.\n' +
            '"The twins are louder as a train. And that girl is more better than all of us."\n\n' +
            '"Than." Vivienne puts a cable down. "Louder than a train. German says als. English says than, always."\n' +
            '"And nobody is more better. Better is already better."\n\n' +
            'Adrian tries it again, slowly. "The twins are louder than a train. She is better than all of us."\n' +
            '"Yes." Vivienne picks the cable back up. "We are getting there. Listen."',
          textDe:
            'Adrian trägt zwei Stühle an Vivienne vorbei und führt den Streit allein weiter.\n' +
            '"Die Zwillinge sind lauter as ein Zug. Und das Mädchen ist more better als wir alle."\n\n' +
            '"Than." Vivienne legt ein Kabel hin. "Louder than a train. Deutsch sagt als. Englisch sagt than, immer."\n' +
            '"Und niemand ist more better. Better ist schon better."\n\n' +
            'Adrian versucht es noch einmal, langsam. "The twins are louder than a train. She is better than all of us."\n' +
            '"Ja." Vivienne nimmt das Kabel wieder auf. "Wir kommen der Sache näher. Hör zu."',
          character: 'Vivienne',
          isSpeech: true,
          proceedLabel: 'Grammar time',
          proceedLabelDe: 'Zeit für Grammatik',
        },
        {
          kind: 'grammar',
          introText: 'Comparing two things, and then picking the one at the top: English has a short way and a long way, and it never uses both at once.',
          introTextDe: 'Zwei Dinge vergleichen und dann das oberste auswählen: Englisch hat dafür einen kurzen und einen langen Weg — und benutzt nie beide gleichzeitig.',
          explain: {
            ruleSummary:
              'SHORT WORDS — add -er and -est:\n' +
              'loud → louder → the loudest   small → smaller → the smallest\n' +
              'big → bigger → the biggest (short word, one vowel: the last letter doubles)\n' +
              'happy → happier → the happiest (the y turns into an i)\n\n' +
              'LONG WORDS — more and the most:\n' +
              'famous → more famous → the most famous\n' +
              'difficult → more difficult → the most difficult\n\n' +
              'THREE PAIRS YOU LEARN:\n' +
              'good → better → the best   bad → worse → the worst   much → more → the most\n\n' +
              'TWO TRAPS:\n' +
              '1. German says "lauter ALS", English says "louder THAN". Never "louder as".\n' +
              '2. One way per word: "more louder" and "the most best" do not exist.',
            ruleSummaryDe:
              'KURZE WÖRTER — -er und -est anhängen:\n' +
              'loud → louder → the loudest   small → smaller → the smallest\n' +
              'big → bigger → the biggest (kurzes Wort, ein Vokal: der letzte Buchstabe verdoppelt sich)\n' +
              'happy → happier → the happiest (das y wird zu i)\n\n' +
              'LANGE WÖRTER — more und the most:\n' +
              'famous → more famous → the most famous\n' +
              'difficult → more difficult → the most difficult\n\n' +
              'DREI PAARE, DIE MAN LERNT:\n' +
              'good → better → the best   bad → worse → the worst   much → more → the most\n\n' +
              'ZWEI FALLEN:\n' +
              '1. Deutsch sagt "lauter ALS", Englisch sagt "louder THAN". Nie "louder as".\n' +
              '2. Nur ein Weg pro Wort: "more louder" und "the most best" gibt es nicht.',
            examples: [
              { en: 'Wren is louder than Wesley.', de: 'Wren ist lauter als Wesley.' },
              { en: 'The hall is bigger than the music room.', de: 'Die Halle ist größer als der Musikraum.' },
              { en: 'She is the best guitar player at school.', de: 'Sie ist die beste Gitarristin der Schule.' },
              { en: 'This song is more famous than their old one.', de: 'Dieses Lied ist berühmter als ihr altes.' },
              { en: 'Friday is the happiest evening of the year.', de: 'Freitag ist der glücklichste Abend des Jahres.' },
              { en: 'Two drums are worse than one drum.', de: 'Zwei Trommeln sind schlimmer als eine Trommel.' },
            ],
          },
          proceedLabel: 'Start grammar',
          proceedLabelDe: 'Grammatik starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-1',
            label: 'Grammar — Compare them',
            type: 'grammar-choice',
            category: 'grammar',
            theme: 'Comparing things',
            instruction: 'Choose the correct form.',
            instructionDe: 'Wähle die richtige Form.',
            items: grammarComparing,
            maxPoints: sumPoints(grammarComparing),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-2',
            label: 'Grammar — Build the sentence',
            type: 'sentence-builder',
            category: 'grammar',
            theme: 'Word order',
            instruction: 'Put the words in the correct order.',
            instructionDe: 'Bringe die Wörter in die richtige Reihenfolge.',
            items: grammarSentences,
            maxPoints: sumPoints(grammarSentences),
          },
        },
      ],
    },
    {
      id: 'phase-5',
      title: 'Vocabulary Pack C: Noticing and Comparing',
      segments: [
        {
          kind: 'story',
          text:
            'Friday, half an hour before the hall opens. Zara is backstage with the case open in front of her.\n' +
            'She has not said yes. She has not said no either, which for Zara is almost a yes.\n\n' +
            '"Two hundred people," she says. "At home I went to concerts. I never stood on the stage."\n\n' +
            'Adrian sits down next to the case. "Then look at us. Front row. Four of us, in the same place all evening."\n\n' +
            'Vocabulary Pack C: Noticing and Comparing.',
          textDe:
            'Freitag, eine halbe Stunde bevor die Halle öffnet. Zara ist hinter der Bühne, den Koffer offen vor sich.\n' +
            'Sie hat nicht Ja gesagt. Sie hat auch nicht Nein gesagt, was bei Zara fast ein Ja ist.\n\n' +
            '"Zweihundert Leute", sagt sie. "Zu Hause bin ich auf Konzerte gegangen. Ich stand nie auf der Bühne."\n\n' +
            'Adrian setzt sich neben den Koffer. "Dann sieh uns an. Erste Reihe. Wir vier, den ganzen Abend am selben Platz."\n\n' +
            'Vokabel-Pack C: Bemerken und Vergleichen.',
          character: 'Zara',
          isSpeech: true,
          proceedLabel: 'Start Pack C',
          proceedLabelDe: 'Pack C starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-5-1',
            label: 'Pack C — Flashcards',
            type: 'flashcard',
            category: 'vocab',
            theme: 'Noticing and Comparing',
            instruction: 'Read the sentence. Type the German for the highlighted word.',
            instructionDe: 'Lies den Satz. Tippe die deutsche Bedeutung des hervorgehobenen Wortes.',
            items: packCFlashcards,
            maxPoints: sumPoints(packCFlashcards),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-5-2',
            label: 'Pack C — Speed round',
            type: 'speed-round',
            category: 'vocab',
            theme: 'Noticing and Comparing',
            instruction: 'German to English. Go.',
            instructionDe: 'Deutsch zu Englisch. Los.',
            items: packCSpeedRound,
            maxPoints: sumPoints(packCSpeedRound),
          },
        },
      ],
    },
    {
      id: 'phase-6',
      title: 'Final Challenge',
      segments: [
        {
          kind: 'story',
          text:
            'The hall is full. The lights above the stage are two desk lamps.\n' +
            'The band plays two songs without a guitar. They are fine, but everybody can hear what is missing.\n\n' +
            'Backstage, Zara stands behind the curtain with her guitar in her hand and peeks out at the audience.\n' +
            'And there they are, in the front row: Adrian, Wren, Wesley, and Vivienne, who will deny all evening ' +
            'that she was there.\n\n' +
            'Her thoughts are racing and her eyes are closed. How is she supposed to find the courage to walk on stage?\n\n' +
            'Final Challenge: Get her on stage.',
          textDe:
            'Die Halle ist voll. Das Licht über der Bühne sind zwei Schreibtischlampen.\n' +
            'Die Band spielt zwei Lieder ohne Gitarre. Sie sind in Ordnung, aber jeder hört, was fehlt.\n\n' +
            'Hinter der Bühne steht Zara am Vorhang, die Gitarre in der Hand, und schaut hinaus ins Publikum.\n' +
            'Und da sind sie, in der ersten Reihe: Adrian, Wren, Wesley und Vivienne, die den ganzen Abend ' +
            'abstreiten wird, dass sie da war.\n\n' +
            'Ihre Gedanken rasen und ihre Augen sind zu. Wie soll sie den Mut finden, auf die Bühne zu gehen?\n\n' +
            'Abschlussaufgabe: Bring sie auf die Bühne.',
          proceedLabel: 'Final challenge',
          proceedLabelDe: 'Abschlussaufgabe',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-1',
            label: 'Final Challenge — Compare them',
            type: 'grammar-choice',
            category: 'grammar',
            theme: 'Comparing things',
            instruction: 'Choose the correct form.',
            instructionDe: 'Wähle die richtige Form.',
            items: finalGrammar,
            maxPoints: sumPoints(finalGrammar),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-2',
            label: 'Final Challenge — Vocab under pressure',
            type: 'speed-round',
            category: 'vocab',
            theme: 'Mixed vocabulary revision',
            instruction: 'German to English. Go.',
            instructionDe: 'Deutsch zu Englisch. Los.',
            items: finalVocabulary,
            maxPoints: sumPoints(finalVocabulary),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-3',
            label: 'Final Challenge — The last sentence',
            type: 'sentence-builder',
            category: 'grammar',
            theme: 'Word order',
            instruction: 'Build the sentence Adrian says backstage.',
            instructionDe: 'Baue den Satz, den Adrian hinter der Bühne sagt.',
            items: finalSentence,
            maxPoints: sumPoints(finalSentence),
          },
        },
        {
          kind: 'story',
          text:
            'And then the third song starts — her first song. She walks on stage, plugs the guitar in, and does not ' +
            'look at the audience. She only looks at the front row. The front row looks back.\n\n' +
            'The audience liked the show. That is the short way of saying it.\n' +
            'The long way is that two hundred people dance all night, four of them in particular, and that after the ' +
            'last song they all clap their hands. It is the loudest thing that has happened in this hall all year, ' +
            'and the band is four again.\n\n' +
            'Afterwards the twins argue about who clapped loudest. Wesley says he did. Wren says Wesley was still ' +
            'holding a drum, so it does not count. And Zara is the happiest of them all.\n\n' +
            'Director Magnus Vale is at the back of the hall, by the door, with his hands behind his back.\n' +
            'When Adrian takes a second look at him, he is already leaving.\n\n' +
            '"We have a school band again," he says, to nobody. "Good."',
          textDe:
            'Und dann beginnt das dritte Lied — ihr erstes Lied. Sie kommt auf die Bühne, schließt die Gitarre an und ' +
            'sieht nicht ins Publikum. Sie sieht nur die erste Reihe an. Die erste Reihe sieht zurück.\n\n' +
            'Dem Publikum hat die Show gefallen. Das ist die kurze Art, es zu sagen.\n' +
            'Die lange Art ist: Zweihundert Leute tanzen den ganzen Abend, vier davon besonders, und nach dem letzten ' +
            'Lied klatschen alle in die Hände. Es ist das Lauteste, was dieses Jahr in dieser Halle passiert ist, ' +
            'und die Band ist wieder zu viert.\n\n' +
            'Danach streiten die Zwillinge darüber, wer am lautesten geklatscht hat. Wesley sagt, er. Wren sagt, Wesley ' +
            'hatte noch eine Trommel in der Hand, also zählt es nicht. Und Zara ist die Glücklichste von allen.\n\n' +
            'Direktor Magnus Vale steht hinten in der Halle an der Tür, die Hände auf dem Rücken.\n' +
            'Als Adrian ein zweites Mal zu ihm hinsieht, geht er schon.\n\n' +
            '"Wir haben wieder eine Schulband", sagt er, zu niemandem. "Gut."',
          proceedLabel: 'Mission complete',
          proceedLabelDe: 'Mission abgeschlossen',
        },
      ],
    },
  ],
}

export default mission6
