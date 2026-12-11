import type { ExerciseItem, Mission } from '../types/mission'

const fb = (correct: string, wrong: string) => ({ correct, wrong })

function sumPoints(items: ExerciseItem[]): number {
  return items
    .filter(item => !item.isBonus)
    .reduce((sum, item) => sum + item.points, 0)
}

// ─── Pack A — An Old Story ───────────────────────────────────────────────────

const packAFlashcards: ExerciseItem[] = [
  {
    id: 'ex-1-1-1',
    prompt: 'actually',
    acceptedAnswers: ['eigentlich', 'tatsächlich', 'tatsaechlich', 'in Wirklichkeit'],
    feedback: fb('Yes. "Actually" means eigentlich or tatsächlich.', '"Actually" means eigentlich or tatsächlich.'),
    points: 1,
  },
  {
    id: 'ex-1-1-2',
    prompt: 'to tease',
    acceptedAnswers: ['ärgern', 'aergern', 'hänseln', 'haenseln', 'aufziehen', 'necken'],
    feedback: fb('Correct. "To tease" means ärgern or hänseln.', '"To tease" means ärgern, hänseln or aufziehen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-3',
    prompt: 'pumpkin',
    acceptedAnswers: ['Kürbis', 'Kuerbis', 'der Kürbis', 'der Kuerbis'],
    feedback: fb('Yes. "Pumpkin" means Kürbis.', '"Pumpkin" means Kürbis.'),
    points: 1,
  },
  {
    id: 'ex-1-1-4',
    prompt: 'worried',
    acceptedAnswers: ['besorgt', 'beunruhigt', 'bedrückt', 'bedrueckt'],
    feedback: fb('Good. "Worried" means besorgt.', '"Worried" means besorgt or beunruhigt.'),
    points: 1,
  },
  {
    id: 'ex-1-1-5',
    prompt: 'to grow up',
    acceptedAnswers: ['aufwachsen', 'groß werden', 'gross werden', 'erwachsen werden'],
    feedback: fb('Yes. "To grow up" means aufwachsen.', '"To grow up" means aufwachsen or groß werden.'),
    points: 1,
  },
  {
    id: 'ex-1-1-6',
    prompt: 'ghost',
    acceptedAnswers: ['Geist', 'Gespenst', 'der Geist', 'das Gespenst'],
    feedback: fb('Correct. "Ghost" means Geist or Gespenst.', '"Ghost" means Geist or Gespenst.'),
    points: 1,
  },
  {
    id: 'ex-1-1-7',
    prompt: 'to share',
    acceptedAnswers: ['teilen', 'sich teilen', 'mitteilen'],
    feedback: fb('Yes. "To share" means teilen.', '"To share" means teilen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-8',
    prompt: 'long ago',
    acceptedAnswers: ['vor langer Zeit', 'lange her', 'vor langem', 'einst'],
    feedback: fb('Exactly. "Long ago" means vor langer Zeit.', '"Long ago" means vor langer Zeit.'),
    points: 1,
  },
  {
    id: 'ex-1-1-9',
    prompt: 'to hate',
    acceptedAnswers: ['hassen', 'nicht mögen', 'nicht moegen', 'verabscheuen'],
    feedback: fb('Yes. "To hate" means hassen.', '"To hate" means hassen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-10',
    prompt: 'to invent',
    acceptedAnswers: ['erfinden', 'ausdenken', 'sich ausdenken'],
    feedback: fb('Correct. "To invent" means erfinden.', '"To invent" means erfinden — and "invented" is its past form.'),
    points: 1,
  },
]

const packAFillGap: ExerciseItem[] = [
  {
    id: 'ex-1-2-1',
    prompt: 'There is an orange ____ with a face cut into it on every doorstep.',
    promptDe: 'Auf jeder Türschwelle steht ein oranger ____ mit einem eingeschnittenen Gesicht.',
    acceptedAnswers: ['pumpkin'],
    feedback: fb('Right. A pumpkin with a face in it.', 'The missing word is "pumpkin".'),
    points: 3,
  },
  {
    id: 'ex-1-2-2',
    prompt: 'Adrian can see that Zara is ____ about something.',
    promptDe: 'Adrian sieht, dass Zara wegen etwas ____ ist.',
    acceptedAnswers: ['worried'],
    feedback: fb('Yes. She is worried, not angry.', 'The missing word is "worried".'),
    points: 3,
  },
  {
    id: 'ex-1-2-3',
    prompt: '____, a man called Jack played a trick on the devil.',
    promptDe: '____ spielte ein Mann namens Jack dem Teufel einen Streich.',
    acceptedAnswers: ['long ago'],
    feedback: fb('Correct. Every legend starts long ago.', 'The missing words are "long ago".'),
    points: 3,
  },
  {
    id: 'ex-1-2-4',
    prompt: 'The twins ____ Zara until she stops talking.',
    promptDe: 'Die Zwillinge ____ Zara, bis sie nichts mehr sagt.',
    acceptedAnswers: ['tease'],
    feedback: fb('Yes. To tease somebody is to make fun of them.', 'The missing word is "tease".'),
    points: 3,
  },
  {
    id: 'ex-1-2-5',
    prompt: 'Nobody knows whether the ____ is still walking out there tonight.',
    promptDe: 'Niemand weiß, ob der ____ heute Nacht noch draußen umhergeht.',
    acceptedAnswers: ['ghost'],
    feedback: fb('Right. Jack walks as a ghost with a light.', 'The missing word is "ghost".'),
    points: 3,
  },
]

// ─── The Legend of Jack scene ────────────────────────────────────────────────

const sceneQuestions: ExerciseItem[] = [
  {
    id: 'ex-2-1-1',
    prompt: 'Who did Jack play a trick on?',
    options: ['the devil', 'Director Vale', 'the twins', 'another ghost'],
    acceptedAnswers: ['the devil'],
    feedback: fb('Exactly. He tricked the devil into a promise.', 'Jack played a trick on the devil.'),
    points: 4,
  },
  {
    id: 'ex-2-1-2',
    prompt: 'Why can Jack not go to heaven either?',
    options: [
      'because he stayed a bad man',
      'because the devil locked the door',
      'because he lost his light',
      'because he never grew up',
    ],
    acceptedAnswers: ['because he stayed a bad man'],
    feedback: fb('Right. Hell cannot take him, and heaven will not.', 'He stayed a bad man, so heaven will not take him.'),
    points: 4,
  },
  {
    id: 'ex-2-1-3',
    prompt: 'What does Adrian suggest the group does tonight?',
    options: [
      'go to the village for trick or treat, if Director Vale allows it',
      'stay inside and lock the door',
      'look for Jack in the mountains',
      'carve pumpkins in the kitchen',
    ],
    acceptedAnswers: ['go to the village for trick or treat, if Director Vale allows it'],
    feedback: fb('Yes. And all of them together, so nobody is alone.', 'Adrian suggests going to the village for trick or treat, if Director Vale allows it.'),
    points: 4,
  },
  {
    id: 'ex-2-1-bonus',
    prompt: 'Bonus: What does Jack carry with him when he walks around that night?',
    options: ['a light', 'a map', 'a pumpkin seed', 'a promise in writing'],
    acceptedAnswers: ['a light'],
    feedback: fb('Yes. He cannot die, so he walks with a light.', 'Jack walks around with a light.'),
    points: 3,
    isBonus: true,
  },
]

// ─── Pack B — Making a Plan ──────────────────────────────────────────────────

const packBFlashcards: ExerciseItem[] = [
  {
    id: 'ex-3-1-1',
    prompt: 'there is nothing more exciting than',
    sentence: '**There is nothing more exciting than** a night at the Academy.',
    acceptedAnswers: [
      'es gibt nichts Aufregenderes als',
      'es gibt nichts aufregenderes als',
      'nichts ist aufregender als',
      'es gibt nichts Spannenderes als',
      'es gibt nichts spannenderes als',
    ],
    feedback: fb('Yes. "There is nothing more exciting than …" = Es gibt nichts Aufregenderes als …', 'It means: Es gibt nichts Aufregenderes als …'),
    points: 1,
  },
  {
    id: 'ex-3-1-2',
    prompt: 'to have a plan',
    sentence: 'Vivienne likes **to have a plan** for every evening.',
    acceptedAnswers: ['einen Plan haben', 'Plan haben', 'einen Plan machen'],
    feedback: fb('Correct. "To have a plan" means einen Plan haben.', '"To have a plan" means einen Plan haben.'),
    points: 1,
  },
  {
    id: 'ex-3-1-3',
    prompt: 'by the way',
    sentence: '**By the way**, the party starts at eight.',
    acceptedAnswers: ['übrigens', 'uebrigens', 'apropos', 'nebenbei'],
    feedback: fb('Yes. "By the way" means übrigens.', '"By the way" means übrigens.'),
    points: 1,
  },
  {
    id: 'ex-3-1-4',
    prompt: 'on time',
    sentence: 'Adrian wants to be at the gate **on time**.',
    acceptedAnswers: ['pünktlich', 'puenktlich', 'rechtzeitig'],
    feedback: fb('Good. "On time" means pünktlich.', '"On time" means pünktlich or rechtzeitig.'),
    points: 1,
  },
  {
    id: 'ex-3-1-5',
    prompt: 'to put on',
    sentence: 'Zara helps the twins **to put on** their masks.',
    acceptedAnswers: ['anziehen', 'aufsetzen', 'sich anziehen', 'überziehen', 'ueberziehen'],
    feedback: fb('Yes. You put on clothes: anziehen.', '"To put on" means anziehen or aufsetzen.'),
    points: 1,
  },
  {
    id: 'ex-3-1-6',
    prompt: 'legend',
    sentence: 'An old **legend** tells of a ghost in the tower.',
    acceptedAnswers: ['Legende', 'Sage', 'die Legende', 'die Sage'],
    feedback: fb('Correct. "Legend" means Legende or Sage.', '"Legend" means Legende or Sage.'),
    points: 1,
  },
  {
    id: 'ex-3-1-7',
    prompt: 'to dress up',
    sentence: 'Tonight everybody wants **to dress up**.',
    acceptedAnswers: ['sich verkleiden', 'verkleiden', 'kostümieren', 'kostuemieren'],
    feedback: fb('Yes. "To dress up" means sich verkleiden.', '"To dress up" means sich verkleiden.'),
    points: 1,
  },
  {
    id: 'ex-3-1-8',
    prompt: 'later',
    sentence: 'Wesley wants his treat **later**, not now.',
    acceptedAnswers: ['später', 'spaeter', 'nachher'],
    feedback: fb('Exactly. "Later" means später.', '"Later" means später — not now, but after.'),
    points: 1,
  },
  {
    id: 'ex-3-1-9',
    prompt: 'clothes',
    sentence: 'Their **clothes** are black and silver.',
    acceptedAnswers: ['Kleidung', 'Kleider', 'Sachen', 'die Kleidung'],
    feedback: fb('Yes. "Clothes" means Kleidung.', '"Clothes" means Kleidung — always plural in English.'),
    points: 1,
  },
  {
    id: 'ex-3-1-10',
    prompt: 'real',
    sentence: 'Is the ghost **real** or only a story?',
    acceptedAnswers: ['echt', 'wirklich', 'real', 'richtig'],
    feedback: fb('Correct. "Real" means echt or wirklich.', '"Real" means echt or wirklich.'),
    points: 1,
  },
]

const packBQuestions: ExerciseItem[] = [
  {
    id: 'ex-3-2-1',
    prompt: 'Wren has an idea for the whole evening. He …',
    options: ['has a plan', 'is on time', 'puts it on', 'dresses up'],
    acceptedAnswers: ['has a plan'],
    feedback: fb('Yes. An idea for the evening is a plan.', 'Somebody with an idea for the evening "has a plan".'),
    points: 3,
  },
  {
    id: 'ex-3-2-2',
    prompt: 'Adrian takes his vampire cape and …',
    options: ['puts it on', 'shares it', 'teases it', 'invents it'],
    acceptedAnswers: ['puts it on'],
    feedback: fb('Correct. You put clothes on.', 'You "put on" a cape.'),
    points: 3,
  },
  {
    id: 'ex-3-2-3',
    prompt: 'Everybody arrives at exactly seven. They are …',
    options: ['on time', 'later', 'real', 'worried'],
    acceptedAnswers: ['on time'],
    feedback: fb('Right. Seven o’clock, not a minute late.', 'Arriving at exactly the right moment is being "on time".'),
    points: 3,
  },
  {
    id: 'ex-3-2-4',
    prompt: 'An old story that people still tell, and nobody can prove, is a …',
    options: ['legend', 'plan', 'treat', 'village'],
    acceptedAnswers: ['legend'],
    feedback: fb('Yes. Exactly what Zara told at lunch.', 'An old story people still tell is a "legend".'),
    points: 3,
  },
  {
    id: 'ex-3-2-5',
    prompt: 'Wesley does not want his treat now. He wants it …',
    options: ['later', 'on time', 'real', 'long ago'],
    acceptedAnswers: ['later'],
    feedback: fb('Exactly. Not now — später.', 'Something you want after the moment you are in, you want it "later".'),
    points: 3,
  },
  {
    id: 'ex-3-2-6',
    prompt: 'Wesley asks whether Jack is a story or a … ghost.',
    options: ['real', 'later', 'worried', 'on time'],
    acceptedAnswers: ['real'],
    feedback: fb('Yes. A real ghost, not an invented one.', 'The word is "real" — echt.'),
    points: 3,
  },
]

// ─── Grammar — regular and irregular verbs in the simple past ────────────────

const grammarPast: ExerciseItem[] = [
  {
    id: 'ex-4-1-1',
    prompt: 'Zara ___ us about Halloween at lunch.',
    promptDe: 'Zara erzählte uns beim Mittagessen von Halloween.',
    options: ['told', 'telled', 'tolded'],
    acceptedAnswers: ['told'],
    feedback: fb('Yes. "Tell" is irregular: tell → told.', '"Tell" is irregular. The past is "told", never "telled".'),
    points: 3,
  },
  {
    id: 'ex-4-1-2',
    prompt: 'Long ago a bad man ___ a trick on the devil.',
    promptDe: 'Vor langer Zeit spielte ein böser Mann dem Teufel einen Streich.',
    options: ['played', 'plaied', 'playd'],
    acceptedAnswers: ['played'],
    feedback: fb('Correct. "Play" is regular, so you simply add -ed.', '"Play" is regular: play → played.'),
    points: 3,
  },
  {
    id: 'ex-4-1-3',
    prompt: 'Zara ___ why she does not like that night.',
    promptDe: 'Zara erklärte, warum sie diese Nacht nicht mag.',
    options: ['explained', 'explaint', 'explanned'],
    acceptedAnswers: ['explained'],
    feedback: fb('Yes. Regular verb, plain -ed.', '"Explain" is regular: explain → explained.'),
    points: 3,
  },
  {
    id: 'ex-4-1-4',
    prompt: 'The twins ___ at her, and she went quiet.',
    promptDe: 'Die Zwillinge lachten über sie, und sie wurde still.',
    options: ['laughed', 'laughted', 'laugh'],
    acceptedAnswers: ['laughed'],
    feedback: fb('Right. "Laugh" is regular: laugh → laughed.', '"Laugh" is regular. Add -ed: laughed.'),
    points: 3,
  },
  {
    id: 'ex-4-1-5',
    prompt: 'Nobody ___ what was out there that night.',
    promptDe: 'Niemand wusste, was in dieser Nacht draußen war.',
    options: ['knew', 'knowed', 'knewed'],
    acceptedAnswers: ['knew'],
    feedback: fb('Yes. "Know" is irregular: know → knew.', '"Know" is irregular. The past is "knew".'),
    points: 3,
  },
  {
    id: 'ex-4-1-6',
    prompt: 'In the end they ___ to the village together.',
    promptDe: 'Am Ende gingen sie zusammen ins Dorf.',
    options: ['went', 'goed', 'wented'],
    acceptedAnswers: ['went'],
    feedback: fb('Correct. "Go" is irregular: go → went.', '"Go" is irregular. The past is "went".'),
    points: 3,
  },
]

const grammarSentences: ExerciseItem[] = [
  {
    id: 'ex-4-2-1',
    prompt: 'Zara / told / us / the / legend',
    promptDe: 'Zara erzählte uns die Legende.',
    tiles: ['legend', 'Zara', 'the', 'told', 'us', 'tells', 'them'],
    correctOrder: ['Zara', 'told', 'us', 'the', 'legend'],
    acceptedAnswers: ['Zara told us the legend'],
    feedback: fb('"Zara told us the legend." Irregular past: told.', 'This happened yesterday, so "tell" becomes "told".'),
    points: 3,
  },
  {
    id: 'ex-4-2-2',
    prompt: 'The / twins / laughed / at / her',
    promptDe: 'Die Zwillinge lachten über sie.',
    tiles: ['laughed', 'The', 'her', 'twins', 'at', 'laugh', 'on'],
    correctOrder: ['The', 'twins', 'laughed', 'at', 'her'],
    acceptedAnswers: ['The twins laughed at her'],
    feedback: fb('Exactly. Regular past: laugh → laughed.', 'You laugh "at" somebody, and the past of "laugh" is "laughed".'),
    points: 3,
  },
  {
    id: 'ex-4-2-3',
    prompt: 'Adrian / made / a / good / plan',
    promptDe: 'Adrian machte einen guten Plan.',
    tiles: ['plan', 'made', 'Adrian', 'good', 'a', 'makes', 'well'],
    correctOrder: ['Adrian', 'made', 'a', 'good', 'plan'],
    acceptedAnswers: ['Adrian made a good plan'],
    feedback: fb('Yes. "Make" is irregular: make → made.', 'The past of "make" is "made", and "good" goes in front of "plan".'),
    points: 3,
  },
  {
    id: 'ex-4-2-4',
    prompt: 'We / went / out / together / yesterday',
    promptDe: 'Wir gingen gestern zusammen raus.',
    tiles: ['together', 'We', 'yesterday', 'went', 'out', 'go', 'tomorrow'],
    correctOrder: ['We', 'went', 'out', 'together', 'yesterday'],
    acceptedAnswers: ['We went out together yesterday'],
    feedback: fb('Right. "Yesterday" is the signal for the simple past.', 'The past of "go" is "went", and "yesterday" goes at the end.'),
    points: 3,
  },
]

// ─── Pack C — Out in the Village ─────────────────────────────────────────────

const packCFlashcards: ExerciseItem[] = [
  {
    id: 'ex-5-1-1',
    prompt: 'village',
    sentence: 'The old **village** is quiet at night.',
    acceptedAnswers: ['Dorf', 'das Dorf', 'Ortschaft'],
    feedback: fb('Yes. "Village" means Dorf.', '"Village" means Dorf.'),
    points: 1,
  },
  {
    id: 'ex-5-1-2',
    prompt: "that's why",
    sentence: "It is raining, **that's why** they take the bus.",
    acceptedAnswers: ['deshalb', 'darum', 'deswegen', 'daher'],
    feedback: fb('Correct. "That’s why" means deshalb.', '"That’s why" means deshalb or darum.'),
    points: 1,
  },
  {
    id: 'ex-5-1-3',
    prompt: 'to exist',
    sentence: 'Many people believe that ghosts do not **exist**.',
    acceptedAnswers: ['existieren', 'geben', 'es gibt', 'vorhanden sein'],
    feedback: fb('Yes. "To exist" means existieren.', '"To exist" means existieren — or German says simply "es gibt".'),
    points: 1,
  },
  {
    id: 'ex-5-1-4',
    prompt: 'trick or treat',
    sentence: 'The children shout "**trick or treat**" at every door.',
    acceptedAnswers: ['Süßes oder Saures', 'Suesses oder Saures', 'Süßes sonst gibts Saures', 'Suesses sonst gibts Saures'],
    feedback: fb('Exactly. "Trick or treat!" = Süßes oder Saures!', '"Trick or treat" is Süßes oder Saures.'),
    points: 1,
  },
  {
    id: 'ex-5-1-5',
    prompt: 'jumpsuit',
    sentence: 'Zara wears a black **jumpsuit** with silver stars.',
    acceptedAnswers: ['Overall', 'Jumpsuit', 'Einteiler', 'der Overall'],
    feedback: fb('Yes. A jumpsuit is an Overall.', '"Jumpsuit" means Overall or Einteiler.'),
    points: 1,
  },
  {
    id: 'ex-5-1-6',
    prompt: 'bat',
    sentence: 'A small **bat** flies over the garden wall.',
    acceptedAnswers: ['Fledermaus', 'die Fledermaus'],
    feedback: fb('Correct. "Bat" means Fledermaus.', '"Bat" means Fledermaus — the animal, not the one for sport.'),
    points: 1,
  },
  {
    id: 'ex-5-1-7',
    prompt: 'to knock',
    sentence: 'They **knock** three times and wait.',
    acceptedAnswers: ['klopfen', 'anklopfen', 'an die Tür klopfen', 'an die Tuer klopfen'],
    feedback: fb('Yes. "To knock" means klopfen.', '"To knock" means klopfen — what you do at every door tonight.'),
    points: 1,
  },
  {
    id: 'ex-5-1-8',
    prompt: 'to exaggerate',
    sentence: 'Wesley likes **to exaggerate** his ghost stories.',
    acceptedAnswers: ['übertreiben', 'uebertreiben', 'aufblasen'],
    feedback: fb('Exactly. "To exaggerate" means übertreiben.', '"To exaggerate" means übertreiben.'),
    points: 1,
  },
  {
    id: 'ex-5-1-9',
    prompt: 'scary',
    sentence: 'The mask is really **scary** in the dark.',
    acceptedAnswers: ['gruselig', 'unheimlich', 'furchterregend', 'angsteinflößend', 'angsteinfloessend'],
    feedback: fb('Yes. "Scary" means gruselig.', '"Scary" means gruselig or unheimlich.'),
    points: 1,
  },
  {
    id: 'ex-5-1-10',
    prompt: 'road',
    sentence: 'The **road** to the village has no lights.',
    acceptedAnswers: ['Straße', 'Strasse', 'Weg', 'die Straße', 'die Strasse'],
    feedback: fb('Good. "Road" means Straße.', '"Road" means Straße or Weg.'),
    points: 1,
  },
]

const packCSpeedRound: ExerciseItem[] = [
  {
    id: 'ex-5-2-1',
    prompt: 'village',
    promptDe: 'Dorf',
    acceptedAnswers: ['village'],
    feedback: fb('Fast and right. "Dorf" = village.', '"Dorf" means "village".'),
    points: 1,
  },
  {
    id: 'ex-5-2-2',
    prompt: 'bat',
    promptDe: 'Fledermaus',
    acceptedAnswers: ['bat'],
    feedback: fb('Yes. "Fledermaus" = bat.', '"Fledermaus" means "bat".'),
    points: 1,
  },
  {
    id: 'ex-5-2-3',
    prompt: 'scary',
    promptDe: 'gruselig',
    acceptedAnswers: ['scary', 'creepy'],
    feedback: fb('Correct. "Gruselig" = scary.', '"Gruselig" means "scary".'),
    points: 1,
  },
  {
    id: 'ex-5-2-4',
    prompt: 'to knock',
    promptDe: 'klopfen',
    acceptedAnswers: ['to knock', 'knock'],
    feedback: fb('Good. "Klopfen" = to knock.', '"Klopfen" means "to knock".'),
    points: 1,
  },
  {
    id: 'ex-5-2-5',
    prompt: 'to exaggerate',
    promptDe: 'übertreiben',
    acceptedAnswers: ['to exaggerate', 'exaggerate'],
    feedback: fb('Yes. "Übertreiben" = to exaggerate.', '"Übertreiben" means "to exaggerate".'),
    points: 1,
  },
  {
    id: 'ex-5-2-6',
    prompt: "that's why",
    promptDe: 'deshalb',
    acceptedAnswers: ["that's why", 'thats why', 'that is why'],
    feedback: fb('Fast. "Deshalb" = that’s why.', '"Deshalb" means "that’s why".'),
    points: 1,
  },
]

// ─── Final Challenge ─────────────────────────────────────────────────────────

const finalGrammar: ExerciseItem[] = [
  {
    id: 'ex-6-1-1',
    prompt: 'Vivienne ___ a black jumpsuit with a skeleton on it.',
    promptDe: 'Vivienne trug einen schwarzen Overall mit einem Skelett darauf.',
    options: ['wore', 'weared', 'worn'],
    acceptedAnswers: ['wore'],
    feedback: fb('Yes. "Wear" is irregular: wear → wore.', '"Wear" is irregular. The past is "wore".'),
    points: 3,
  },
  {
    id: 'ex-6-1-2',
    prompt: "Everybody ___ at seven in Adrian's room.",
    promptDe: 'Alle trafen sich um sieben in Adrians Zimmer.',
    options: ['met', 'meeted', 'metted'],
    acceptedAnswers: ['met'],
    feedback: fb('Correct. "Meet" is irregular: meet → met.', '"Meet" is irregular. The past is "met".'),
    points: 3,
  },
  {
    id: 'ex-6-1-3',
    prompt: 'They ___ at every house on the road.',
    promptDe: 'Sie hielten an jedem Haus an der Straße.',
    options: ['stopped', 'stoped', 'stopt'],
    acceptedAnswers: ['stopped'],
    feedback: fb('Yes. Regular — and the p doubles: stop → stopped.', '"Stop" is regular, but the p doubles: stopped.'),
    points: 3,
  },
  {
    id: 'ex-6-1-4',
    prompt: 'Zara ___ a lot of fun with her new friends.',
    promptDe: 'Zara hatte viel Spaß mit ihren neuen Freunden.',
    options: ['had', 'haved', 'hadded'],
    acceptedAnswers: ['had'],
    feedback: fb('Right. "Have" is irregular: have → had.', '"Have" is irregular. The past is "had".'),
    points: 3,
  },
  {
    id: 'ex-6-1-5',
    prompt: 'She ___ the whole scary evening.',
    promptDe: 'Sie genoss den ganzen gruseligen Abend.',
    options: ['enjoyed', 'enjoied', 'enjoyd'],
    acceptedAnswers: ['enjoyed'],
    feedback: fb('Yes. Regular: enjoy → enjoyed.', '"Enjoy" is regular: enjoyed. The y stays, because a vowel comes before it.'),
    points: 3,
  },
]

const finalVocabulary: ExerciseItem[] = [
  {
    id: 'ex-6-2-1',
    prompt: 'pumpkin',
    promptDe: 'Kürbis',
    acceptedAnswers: ['pumpkin', 'a pumpkin'],
    feedback: fb('Yes. "Kürbis" = pumpkin.', '"Kürbis" means "pumpkin".'),
    points: 1,
  },
  {
    id: 'ex-6-2-2',
    prompt: 'ghost',
    promptDe: 'Gespenst',
    acceptedAnswers: ['ghost', 'a ghost'],
    feedback: fb('Correct. "Gespenst" = ghost.', '"Gespenst" means "ghost".'),
    points: 1,
  },
  {
    id: 'ex-6-2-3',
    prompt: 'legend',
    promptDe: 'Legende',
    acceptedAnswers: ['legend', 'a legend'],
    feedback: fb('Good. "Legende" = legend.', '"Legende" means "legend".'),
    points: 1,
  },
  {
    id: 'ex-6-2-4',
    prompt: 'to dress up',
    promptDe: 'sich verkleiden',
    acceptedAnswers: ['to dress up', 'dress up'],
    feedback: fb('Yes. "Sich verkleiden" = to dress up.', '"Sich verkleiden" means "to dress up".'),
    points: 1,
  },
  {
    id: 'ex-6-2-5',
    prompt: 'worried',
    promptDe: 'besorgt',
    acceptedAnswers: ['worried'],
    feedback: fb('Exactly. "Besorgt" = worried.', '"Besorgt" means "worried".'),
    points: 1,
  },
]

const finalSentence: ExerciseItem[] = [
  {
    id: 'ex-6-3-1',
    prompt: 'I / had / fun / with / you',
    promptDe: 'Ich hatte Spaß mit euch.',
    tiles: ['fun', 'I', 'you', 'had', 'with', 'have', 'for'],
    correctOrder: ['I', 'had', 'fun', 'with', 'you'],
    acceptedAnswers: ['I had fun with you'],
    feedback: fb('"I had fun with you." That is the sentence Zara says out loud.', 'The past of "have" is "had", and you have fun "with" somebody.'),
    points: 3,
  },
]

// ─── Mission ─────────────────────────────────────────────────────────────────

const mission5: Mission = {
  id: 'mission-5',
  title: 'Mission 5: A Special Night',
  titleDe: 'Mission 5: Eine besondere Nacht',

  // ─── Phase beat lines ──────────────────────────────────────────────────────
  // Spoken on the card between two phases, in this mission's guide's voice.
  // English only, speaker named.
  beatLines: {
    speaker: 'Zara',
    perfect: 'All correct. Nice.',
    good: 'Most of them. That works.',
    weak: 'That one was hard. You can do this. Next.',
    nothing: 'No points here. Just the story.',
  },
  complete: {
    stamp: 'A Special Night',
    stampDe: 'Eine besondere Nacht',
    maxPoints: 134,
    bonusPoints: 3,
    learningSummary: [
      { en: '30 new English words: an old story, making a plan, out in the village', de: '30 neue englische Wörter: eine alte Geschichte, einen Plan machen, draußen im Dorf' },
      { en: 'Regular verbs in the simple past: play → played, laugh → laughed', de: 'Regelmäßige Verben im Simple Past: play → played, laugh → laughed' },
      { en: 'Irregular verbs you have to learn as pairs: tell → told, go → went, have → had', de: 'Unregelmäßige Verben, die man als Paar lernt: tell → told, go → went, have → had' },
      { en: 'You went out on the scariest night of the year — and nobody went alone', de: 'Du bist in der gruseligsten Nacht des Jahres rausgegangen — und niemand ging allein' },
    ],
    nextMissionTeaser: {
      en: "Good job so far. You acted like a real team. Let's see what comes next.",
      de: 'Gut gemacht bis hierhin. Ihr habt wie ein echtes Team gehandelt. Mal sehen, was als Nächstes kommt.',
    },
    scoreTableRows: [
      { label: 'Pack A — Flashcards', maxPoints: 10 },
      { label: 'Pack A — Fill the gap', maxPoints: 15 },
      { label: 'The Legend of Jack — Comprehension', maxPoints: 12 },
      { label: 'The Legend of Jack — Bonus question', maxPoints: 3, isBonus: true },
      { label: 'Pack B — Flashcards', maxPoints: 10 },
      { label: 'Pack B — What does it mean?', maxPoints: 18 },
      { label: 'Grammar — Regular or irregular?', maxPoints: 18 },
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
            'Lunch. All of them are sitting at the table together. Wren and Wesley are arguing about something nobody else can follow. Vivienne is rolling her eyes.\n' +
            'Zara sits at the end of the table and says nothing at all, which is quiet even for her.\n\n' +
            '"Is everything alright?" Adrian asks.\n' +
            'She pushes her plate away.\n' +
            '"Tonight is Halloween night."\n\n' +
            'Adrian looks at her. "Halloween? I have never heard of it."\n' +
            'Both twins stop arguing at once.\n\n' +
            '"Then sit down," says Zara, "and I will tell you. But do not laugh."',
          textDe:
            'Mittagessen. Alle sitzen zusammen an einem Tisch. Wren und Wesley streiten über etwas, dem niemand sonst folgen kann. Vivienne verdreht die Augen.\n' +
            'Zara sitzt am Ende des Tisches und sagt gar nichts, was selbst für sie still ist.\n\n' +
            '"Ist alles in Ordnung?", fragt Adrian.\n' +
            'Sie schiebt ihren Teller weg.\n' +
            '"Heute Nacht ist Halloween."\n\n' +
            'Adrian sieht sie an. "Halloween? Davon habe ich noch nie gehört."\n' +
            'Beide Zwillinge hören sofort auf zu streiten.\n\n' +
            '"Dann setz dich", sagt Zara, "und ich erzähle es dir. Aber lach nicht."',
          character: 'Zara',
          isSpeech: true,
          proceedLabel: 'Sit down and listen',
          proceedLabelDe: 'Hinsetzen und zuhören',
        },
      ],
    },
    {
      id: 'phase-1',
      title: 'Vocabulary Pack A: An Old Story',
      segments: [
        {
          kind: 'story',
          text:
            '"Before I start," Zara says, "you need the words. Otherwise you will ask me what a pumpkin is in the middle of the scary part."\n\n' +
            'Vocabulary Pack A: An Old Story.',
          textDe:
            '"Bevor ich anfange", sagt Zara, "brauchst du die Wörter. Sonst fragst du mitten im gruseligen Teil, was ein Kürbis ist."\n\n' +
            'Vokabel-Pack A: Eine alte Geschichte.',
          character: 'Zara',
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
            theme: "An Old Story",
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
            theme: "An Old Story",
            instruction: 'Complete the sentence with a Pack A word.',
            instructionDe: 'Vervollständige den Satz mit einem Wort aus Pack A.',
            items: packAFillGap,
            maxPoints: sumPoints(packAFillGap),
          },
        },
      ],
    },
    {
      id: 'phase-2',
      title: 'The Legend of Jack',
      segments: [
        {
          kind: 'story',
          text:
            'Zara keeps her voice low. Read what she tells them.\n\n' +
            'THE LEGEND OF JACK\n\n' +
            'Long ago there was a bad man named Jack. One night he played a trick on the devil and made him ' +
            'promise never to take him down to hell.\n\n' +
            'Jack grew older and older. But he stayed a bad man, so heaven would not take him either.\n' +
            'And that is why he cannot die. Not ever. On this one night he walks around with a light in his hand.\n\n' +
            '"Today people go from house to house and say trick or treat, and they put pumpkins on their ' +
            'doorsteps," Zara says. "But you never know if Jack is still out there. I hate this night."\n\n' +
            'The twins laugh. Zara looks at the table and says nothing more.\n\n' +
            'Adrian puts his glass down and gives Wren and Wesley a look.\n' +
            'The laughing stops. Both of them go red, because they know he is right.\n\n' +
            '"If Director Vale allows it, we will do this together tonight. All of us. We go to the village ' +
            'and we ask for tricks or treats. I am pretty sure we will not meet any Jack ghost. And if we do, ' +
            'he has to fight all of us at once."\n\n' +
            '"We are coming," says Wren, before Adrian has finished.\n' +
            '"Both of us," says Wesley. "Sorry, Zara."',
          textDe:
            'Zara spricht leise. Lies, was sie ihnen erzählt.\n\n' +
            'DIE LEGENDE VON JACK\n\n' +
            'Vor langer Zeit gab es einen bösen Mann namens Jack. Eines Nachts spielte er dem Teufel einen ' +
            'Streich und ließ ihn versprechen, ihn niemals in die Hölle zu holen.\n\n' +
            'Jack wurde älter und älter. Aber er blieb ein böser Mann, also wollte ihn auch der Himmel nicht.\n' +
            'Und deshalb kann er nicht sterben. Niemals. In dieser einen Nacht geht er mit einem Licht in der Hand umher.\n\n' +
            '"Heute gehen die Leute von Haus zu Haus und sagen Süßes oder Saures, und sie stellen Kürbisse ' +
            'vor die Tür", sagt Zara. "Aber man weiß nie, ob Jack noch draußen ist. Ich hasse diese Nacht."\n\n' +
            'Die Zwillinge lachen. Zara sieht auf den Tisch und sagt nichts mehr.\n\n' +
            'Adrian stellt sein Glas ab und wirft Wren und Wesley einen Blick zu.\n' +
            'Das Lachen hört auf. Beide werden rot, weil sie wissen, dass er recht hat.\n\n' +
            '"Wenn Direktor Vale es erlaubt, machen wir das heute Nacht zusammen. Wir alle. Wir gehen ins Dorf ' +
            'und fragen nach Süßem oder Saurem. Ich bin ziemlich sicher, dass wir keinem Jack-Geist begegnen.\n' +
            'Und wenn doch, muss er gegen uns alle auf einmal kämpfen."\n\n' +
            '"Wir kommen mit", sagt Wren, noch bevor Adrian fertig ist.\n' +
            '"Alle beide", sagt Wesley. "Tut uns leid, Zara."',
          proceedLabel: "I've read the scene",
          proceedLabelDe: 'Ich habe die Szene gelesen',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-2-1',
            label: 'The Legend of Jack — Comprehension',
            type: 'multiple-choice',
            category: 'reading',
            theme: "Reading comprehension",
            instruction: 'Answer the questions about the scene.',
            instructionDe: 'Beantworte die Fragen zur Szene.',
            items: sceneQuestions,
            maxPoints: sumPoints(sceneQuestions),
          },
        },
      ],
    },
    {
      id: 'phase-3',
      title: 'Vocabulary Pack B: Making a Plan',
      segments: [
        {
          kind: 'story',
          text:
            'Director Vale says yes in four words: "Back by half past nine."\n' +
            'Wren is already drawing a map of the village on a napkin. Wesley is already arguing with it.\n\n' +
            'Vocabulary Pack B: Making a Plan.',
          textDe:
            'Direktor Vale sagt in vier Worten ja: "Um halb zehn zurück."\n' +
            'Wren zeichnet schon eine Karte des Dorfes auf eine Serviette. Wesley streitet schon mit ihr.\n\n' +
            'Vokabel-Pack B: Einen Plan machen.',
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
            theme: "Making a Plan",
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
            theme: "Making a Plan",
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
      title: 'Grammar: The Simple Past',
      segments: [
        {
          kind: 'story',
          text:
            'Adrian tries to retell the legend to Vivienne in the corridor.\n' +
            '"So this man … he playes a trick, and then he goed to the devil, and the devil promised, and—"\n\n' +
            '"Stop." Vivienne does not even look up from her book.\n' +
            '"He played. He went. Yesterday is not today, Adrian, and English marks that on the verb."\n\n' +
            'She closes the book.\n' +
            '"Some verbs are polite about it. Some are not. Listen."',
          textDe:
            'Adrian versucht, Vivienne im Flur die Legende nachzuerzählen.\n' +
            '"Also dieser Mann … er playes einen Streich, und dann goed er zum Teufel, und der Teufel versprach, und—"\n\n' +
            '"Stopp." Vivienne sieht nicht einmal von ihrem Buch auf.\n' +
            '"He played. He went. Gestern ist nicht heute, Adrian, und Englisch zeigt das am Verb."\n\n' +
            'Sie schließt das Buch.\n' +
            '"Manche Verben sind dabei höflich. Manche nicht. Hör zu."',
          character: 'Vivienne',
          isSpeech: true,
          proceedLabel: 'Grammar time',
          proceedLabelDe: 'Zeit für Grammatik',
        },
        {
          kind: 'grammar',
          introText: 'To talk about yesterday, English changes the verb. Regular verbs simply add -ed. Irregular verbs change their shape, and there is no rule — you learn them as pairs.',
          introTextDe: 'Um über gestern zu sprechen, verändert Englisch das Verb. Regelmäßige Verben hängen einfach -ed an. Unregelmäßige Verben verändern ihre Form, und dafür gibt es keine Regel — man lernt sie als Paar.',
          explain: {
            ruleSummary:
              'REGULAR — add -ed:\n' +
              'play → played   laugh → laughed   explain → explained   enjoy → enjoyed\n' +
              'stop → stopped (short word, one vowel: the last letter doubles)\n\n' +
              'IRREGULAR — learn the pair:\n' +
              'tell → told   go → went   have → had   make → made\n' +
              'see → saw   find → found   wear → wore   know → knew\n\n' +
              'German does the same thing: spielen → spielte is regular, gehen → ging is not.\n' +
              'So the idea is familiar. What you cannot guess is WHICH English verbs are irregular.\n' +
              'And an irregular verb never takes -ed: not "goed", not "telled", not "knowed".',
            ruleSummaryDe:
              'REGELMÄSSIG — -ed anhängen:\n' +
              'play → played   laugh → laughed   explain → explained   enjoy → enjoyed\n' +
              'stop → stopped (kurzes Wort, ein Vokal: der letzte Buchstabe verdoppelt sich)\n\n' +
              'UNREGELMÄSSIG — das Paar lernen:\n' +
              'tell → told   go → went   have → had   make → made\n' +
              'see → saw   find → found   wear → wore   know → knew\n\n' +
              'Deutsch macht es genauso: spielen → spielte ist regelmäßig, gehen → ging nicht.\n' +
              'Die Idee kennst du also. Was man nicht raten kann, ist WELCHE englischen Verben unregelmäßig sind.\n' +
              'Und ein unregelmäßiges Verb bekommt nie -ed: nicht "goed", nicht "telled", nicht "knowed".',
            examples: [
              { en: 'Zara told us the legend.', de: 'Zara erzählte uns die Legende.' },
              { en: 'The twins laughed at her.', de: 'Die Zwillinge lachten über sie.' },
              { en: 'Jack played a trick on the devil.', de: 'Jack spielte dem Teufel einen Streich.' },
              { en: 'We went to the village together.', de: 'Wir gingen zusammen ins Dorf.' },
              { en: 'Adrian made a good plan.', de: 'Adrian machte einen guten Plan.' },
              { en: 'Nobody knew what was out there.', de: 'Niemand wusste, was draußen war.' },
            ],
          },
          proceedLabel: 'Start grammar',
          proceedLabelDe: 'Grammatik starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-1',
            label: 'Grammar — Regular or irregular?',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Simple past",
            instruction: 'Choose the correct past form.',
            instructionDe: 'Wähle die richtige Vergangenheitsform.',
            items: grammarPast,
            maxPoints: sumPoints(grammarPast),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-2',
            label: 'Grammar — Build the sentence',
            type: 'sentence-builder',
            category: 'grammar',
            theme: "Word order",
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
      title: 'Vocabulary Pack C: Out in the Village',
      segments: [
        {
          kind: 'story',
          text:
            'Seven o’clock. The road down to the village is darker than anybody expected.\n\n' +
            'Vocabulary Pack C: Out in the Village.',
          textDe:
            'Sieben Uhr. Die Straße hinunter ins Dorf ist dunkler, als alle erwartet haben.\n\n' +
            'Vokabel-Pack C: Draußen im Dorf.',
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
            theme: "Out in the Village",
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
            theme: "Out in the Village",
            instruction: 'German to English. Fast.',
            instructionDe: 'Deutsch zu Englisch. Schnell.',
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
            'Seven o’clock, Adrian’s room, and nobody can find their own costume in the pile.\n\n' +
            'The twins go as ghosts, which takes one bed sheet each and no imagination at all.\n' +
            'Adrian goes as a vampire. Vivienne arrives in a black jumpsuit with a skeleton on the front and dares ' +
            'anybody to say anything about it.\n\n' +
            'Zara comes last and does not want a costume.\n' +
            'Then Wren holds out two black wings, and Wesley explains very seriously that a bat is the only sensible ' +
            'animal for tonight.\n' +
            'Zara looks at the wings for a long moment. Then she puts them on and hangs her trick-or-treat bag over one wing.\n\n' +
            'They walk down to the village with a twin on Zara’s left and a twin on Zara’s right.\n' +
            'They knock at every house on the road. At the fourth door somebody gives Zara two handfuls of sweets, ' +
            'and she laughs out loud — and after that she is the first one to every gate.\n\n' +
            'Nobody says anything about lunch.',
          textDe:
            'Sieben Uhr, Adrians Zimmer, und niemand findet seine eigene Verkleidung in dem Haufen.\n\n' +
            'Die Zwillinge gehen als Gespenster, was je ein Bettlaken und überhaupt keine Fantasie braucht.\n' +
            'Adrian geht als Vampir. Vivienne kommt in einem schwarzen Overall mit einem Skelett vorn darauf und sieht ' +
            'jeden so an, dass niemand etwas dazu sagt.\n\n' +
            'Zara kommt als Letzte und will sich nicht verkleiden.\n' +
            'Dann hält Wren ihr zwei schwarze Flügel hin, und Wesley erklärt sehr ernst, dass eine Fledermaus das ' +
            'einzig vernünftige Tier für heute Nacht ist.\n' +
            'Zara schaut die Flügel lange an. Dann zieht sie sie an und hängt ihren Beutel für Süßes oder Saures über einen Flügel.\n\n' +
            'Sie gehen hinunter ins Dorf, mit einem Zwilling links von Zara und einem Zwilling rechts von Zara.\n' +
            'Sie klopfen an jedem Haus an der Straße. An der vierten Tür gibt ihr jemand zwei Hände voll Süßigkeiten, ' +
            'und sie lacht laut auf — und danach ist sie an jedem Tor die Erste.\n\n' +
            'Niemand sagt ein Wort über das Mittagessen.',
          proceedLabel: 'Final challenge',
          proceedLabelDe: 'Abschlussaufgabe',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-1',
            label: 'Final Challenge — Past tense mix',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Simple past",
            instruction: 'Choose the correct past form.',
            instructionDe: 'Wähle die richtige Vergangenheitsform.',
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
            theme: "Mixed vocabulary revision",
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
            theme: "Word order",
            instruction: 'Build the sentence Zara says on the way home.',
            instructionDe: 'Baue den Satz, den Zara auf dem Heimweg sagt.',
            items: finalSentence,
            maxPoints: sumPoints(finalSentence),
          },
        },
        {
          kind: 'story',
          text:
            'On the road back up to the Academy, Zara walks next to Adrian and does not say anything ' +
            'for a long time. Her bag is heavy. Then:\n\n' +
            '"I had fun with you. All of you."\n\n' +
            'At lunch she was worried. Tonight she knocked at every door on the road, and she went first at ' +
            'most of them — not because the night got any less scary, but because nobody let her go alone.\n\n' +
            'Behind them, Wesley is explaining to Wren that his sheet was clearly the better ghost.\n' +
            'Wren disagrees. They will be at this for a while. Vivienne walks behind them and tries to ignore them.\n\n' +
            'Adrian is proud of all of them, and very, very tired.\n\n' +
            'Nobody met Jack. But halfway up the hill, Zara turns around and looks back at the village ' +
            'one more time — just to be sure.',
          textDe:
            'Auf dem Weg zurück zur Akademie geht Zara neben Adrian und sagt lange nichts.\n' +
            'Ihr Beutel ist schwer. Dann:\n\n' +
            '"Ich hatte Spaß mit euch. Mit euch allen."\n\n' +
            'Beim Mittagessen war sie besorgt. Heute Abend hat sie an jeder Tür an der Straße geklopft, und ' +
            'bei den meisten ist sie zuerst gegangen — nicht weil die Nacht weniger gruselig geworden wäre, ' +
            'sondern weil niemand sie allein gehen ließ.\n\n' +
            'Hinter ihnen erklärt Wesley Wren, dass sein Bettlaken ganz klar das bessere Gespenst war.\n' +
            'Wren ist anderer Meinung. Das dauert noch eine Weile. Und Vivienne läuft hinter ihnen und versucht, sie zu ignorieren.\n\n' +
            'Adrian ist stolz auf sie alle und sehr, sehr müde.\n\n' +
            'Niemand hat Jack getroffen. Aber auf halber Höhe des Hügels dreht sich Zara um und sieht ' +
            'noch einmal zum Dorf zurück — nur um sicher zu sein.',
          proceedLabel: 'Mission complete',
          proceedLabelDe: 'Mission abgeschlossen',
        },
      ],
    },
  ],
}

export default mission5
