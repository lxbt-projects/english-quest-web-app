import type { ExerciseItem, Mission } from '../types/mission'

const fb = (correct: string, wrong: string) => ({ correct, wrong })

function sumPoints(items: ExerciseItem[]): number {
  return items
    .filter(item => !item.isBonus)
    .reduce((sum, item) => sum + item.points, 0)
}

// ─── Pack A — Action Verbs ────────────────────────────────────────────────────

const packAFlashcards: ExerciseItem[] = [
  {
    id: 'ex-1-1-1',
    prompt: 'run',
    acceptedAnswers: ['rennen', 'laufen'],
    feedback: fb('Yes. "Run" means rennen or laufen.', '"Run" means rennen or laufen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-2',
    prompt: 'climb',
    acceptedAnswers: ['klettern', 'hochklettern'],
    feedback: fb('Correct. "Climb" means klettern.', '"Climb" means klettern.'),
    points: 1,
  },
  {
    id: 'ex-1-1-3',
    prompt: 'push',
    acceptedAnswers: ['drücken', 'druecken', 'schieben'],
    feedback: fb('Good. "Push" means drücken or schieben.', '"Push" means drücken or schieben.'),
    points: 1,
  },
  {
    id: 'ex-1-1-4',
    prompt: 'lift',
    acceptedAnswers: ['heben', 'hochheben', 'anheben'],
    feedback: fb('Exactly. "Lift" means hochheben.', '"Lift" means heben or hochheben.'),
    points: 1,
  },
  {
    id: 'ex-1-1-5',
    prompt: 'find',
    acceptedAnswers: ['finden'],
    feedback: fb('Yes. "Find" means finden.', '"Find" means finden.'),
    points: 1,
  },
  {
    id: 'ex-1-1-6',
    prompt: 'open',
    acceptedAnswers: ['öffnen', 'oeffnen', 'aufmachen'],
    feedback: fb('Right. "Open" means öffnen or aufmachen.', '"Open" means öffnen or aufmachen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-7',
    prompt: 'hide',
    acceptedAnswers: ['verstecken', 'sich verstecken'],
    feedback: fb('Correct. "Hide" means verstecken.', '"Hide" means verstecken.'),
    points: 1,
  },
  {
    id: 'ex-1-1-8',
    prompt: 'wake',
    acceptedAnswers: ['aufwecken', 'wecken', 'aufwachen'],
    feedback: fb('Yes. "Wake" means aufwecken.', '"Wake" means aufwecken or wecken.'),
    points: 1,
  },
  {
    id: 'ex-1-1-9',
    prompt: 'lock',
    acceptedAnswers: ['abschließen', 'abschliessen', 'verschließen', 'verschliessen', 'zuschließen', 'zuschliessen'],
    feedback: fb('Good. "Lock" means abschließen.', '"Lock" means abschließen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-10',
    prompt: 'reach',
    acceptedAnswers: ['erreichen', 'herankommen', 'rankommen'],
    feedback: fb('Exactly. "Reach" means erreichen.', '"Reach" means erreichen.'),
    points: 1,
  },
]

const packAFillGap: ExerciseItem[] = [
  {
    id: 'ex-1-2-1',
    prompt: "Don't ____! The floor is wet.",
    promptDe: '____ nicht! Der Boden ist nass.',
    acceptedAnswers: ['run'],
    feedback: fb('Right. "Don\'t run!" on a wet floor.', 'The missing word is "run".'),
    points: 3,
  },
  {
    id: 'ex-1-2-2',
    prompt: 'You need to ____ the circle — hard.',
    promptDe: 'Du musst den Kreis ____ — kräftig.',
    acceptedAnswers: ['push'],
    feedback: fb('Yes. The circle on the wall only moves if you push it.', 'The missing word is "push".'),
    points: 3,
  },
  {
    id: 'ex-1-2-3',
    prompt: "I can't reach the symbol. Can you ____ me up?",
    promptDe: 'Ich komme nicht an das Symbol. Kannst du mich ____?',
    acceptedAnswers: ['lift'],
    feedback: fb('Yes. "Lift me up" — that is what the twins do.', 'The missing word is "lift".'),
    points: 3,
  },
  {
    id: 'ex-1-2-4',
    prompt: "Be quiet — don't ____ the others.",
    promptDe: 'Sei leise — ____ die anderen nicht auf.',
    acceptedAnswers: ['wake'],
    feedback: fb('Correct. He opens the map under his blanket so he does not wake the others.', 'The missing word is "wake".'),
    points: 3,
  },
  {
    id: 'ex-1-2-5',
    prompt: 'We need to ____ the symbol on the wall.',
    promptDe: 'Wir müssen das Symbol an der Wand ____.',
    acceptedAnswers: ['find'],
    feedback: fb('Yes. First you find it, then you open it.', 'The missing word is "find".'),
    points: 3,
  },
]

// ─── Listening scene — The Symbol on the Wall ────────────────────────────────

const listeningQuestions: ExerciseItem[] = [
  {
    id: 'ex-2-1-1',
    prompt: 'What is the symbol on the wall?',
    options: [
      'a circle with a line through it',
      'a square with a key inside it',
      'a star next to the stairs',
      'a crack in the shape of a door',
    ],
    acceptedAnswers: ['a circle with a line through it'],
    feedback: fb('Exactly. A circle with a line through it.', 'It is a circle with a line through it.'),
    points: 4,
  },
  {
    id: 'ex-2-1-2',
    prompt: 'Wren asks: "Can you reach it?" What does Adrian answer?',
    options: [
      "No, I can't. You need to lift me up.",
      "Yes, I can reach it, but I can't open it.",
      'Yes, I can reach it and I can open it.',
      "No, I can't. But Wren can climb up.",
    ],
    acceptedAnswers: ["No, I can't. You need to lift me up."],
    feedback: fb('Right — "can\'t" for what he is not able to do.', 'Adrian says: "No, I can\'t. You need to lift me up."'),
    points: 4,
  },
  {
    id: 'ex-2-1-3',
    prompt: 'How does Adrian get up to the symbol?',
    options: [
      'The twins cross their hands and he steps on them like a ladder.',
      'He climbs the stairs next to the wall.',
      'He stands on his bag.',
      'Wren lifts him onto his shoulders.',
    ],
    acceptedAnswers: ['The twins cross their hands and he steps on them like a ladder.'],
    feedback: fb('Correct. The twins make a ladder with their hands.', 'The twins cross their hands and Adrian steps on them like a ladder.'),
    points: 4,
  },
  {
    id: 'ex-2-1-bonus',
    prompt: 'Bonus: Which sentence from the scene uses "does"?',
    options: [
      '"Does the map show where the room is?"',
      '"Do you have the key?"',
      '"Can you reach the top?"',
      '"Don\'t shout."',
    ],
    acceptedAnswers: ['"Does the map show where the room is?"'],
    feedback: fb('Yes — Wesley asks: "Does the map show where the room is?"', 'Wesley asks: "Does the map show where the room is?"'),
    points: 3,
    isBonus: true,
  },
]

// ─── Pack B — Academy Objects & Places ───────────────────────────────────────

const packBFlashcards: ExerciseItem[] = [
  {
    id: 'ex-3-1-1',
    prompt: 'corridor',
    sentence: 'A dark **corridor** leads to the north wing.',
    acceptedAnswers: ['Flur', 'Gang', 'Korridor'],
    feedback: fb('Yes. A "corridor" is a Flur or Gang.', '"Corridor" means Flur, Gang or Korridor.'),
    points: 1,
  },
  {
    id: 'ex-3-1-2',
    prompt: 'key',
    sentence: 'Adrian finds an old **key** under the picture.',
    acceptedAnswers: ['Schlüssel', 'Schluessel'],
    feedback: fb('Correct. "Key" means Schlüssel.', '"Key" means Schlüssel.'),
    points: 1,
  },
  {
    id: 'ex-3-1-3',
    prompt: 'map',
    sentence: 'Vivienne draws a small **map** of the cellar.',
    acceptedAnswers: ['Karte', 'Landkarte', 'Plan'],
    feedback: fb('Good. "Map" means Karte or Plan.', '"Map" means Karte or Plan.'),
    points: 1,
  },
  {
    id: 'ex-3-1-4',
    prompt: 'code',
    sentence: 'The **code** for the door has four numbers.',
    acceptedAnswers: ['Code', 'Geheimcode', 'Zahlencode'],
    feedback: fb('Yes. "Code" means Code or Geheimcode.', '"Code" means Code or Geheimcode.'),
    points: 1,
  },
  {
    id: 'ex-3-1-5',
    prompt: 'torch',
    sentence: 'Zara brings a **torch**, because there is no light.',
    acceptedAnswers: ['Taschenlampe', 'Lampe'],
    feedback: fb('Exactly. In British English a "torch" is a Taschenlampe.', '"Torch" means Taschenlampe.'),
    points: 1,
  },
  {
    id: 'ex-3-1-6',
    prompt: 'ladder',
    sentence: 'They climb up a wooden **ladder**.',
    acceptedAnswers: ['Leiter'],
    feedback: fb('Right. "Ladder" means Leiter.', '"Ladder" means Leiter.'),
    points: 1,
  },
  {
    id: 'ex-3-1-7',
    prompt: 'wall',
    sentence: 'There is a hole in the old **wall**.',
    acceptedAnswers: ['Wand', 'Mauer'],
    feedback: fb('Correct. "Wall" means Wand or Mauer.', '"Wall" means Wand or Mauer.'),
    points: 1,
  },
  {
    id: 'ex-3-1-8',
    prompt: 'hole',
    sentence: 'Wind comes through a small **hole** in the floor.',
    acceptedAnswers: ['Loch', 'Öffnung', 'Oeffnung'],
    feedback: fb('Yes. A "hole" is a Loch.', '"Hole" means Loch.'),
    points: 1,
  },
  {
    id: 'ex-3-1-9',
    prompt: 'picture',
    sentence: 'A big **picture** hides the secret door.',
    acceptedAnswers: ['Bild', 'Gemälde', 'Gemaelde'],
    feedback: fb('Good. "Picture" means Bild.', '"Picture" means Bild.'),
    points: 1,
  },
  {
    id: 'ex-3-1-10',
    prompt: 'symbol',
    sentence: 'The same **symbol** is on the key and on the map.',
    acceptedAnswers: ['Symbol', 'Zeichen'],
    feedback: fb('Exactly. "Symbol" means Symbol or Zeichen.', '"Symbol" means Symbol or Zeichen.'),
    points: 1,
  },
]

const packBWhereIsIt: ExerciseItem[] = [
  {
    id: 'ex-3-2-1',
    prompt: 'The symbol is on the ____.',
    promptDe: 'Das Symbol ist an der ____.',
    acceptedAnswers: ['wall'],
    feedback: fb('Right. On the wall.', 'The missing word is "wall".'),
    points: 3,
  },
  {
    id: 'ex-3-2-2',
    prompt: 'The key comes out of a ____ in the wall.',
    promptDe: 'Der Schlüssel kommt aus einem ____ in der Wand.',
    acceptedAnswers: ['hole'],
    feedback: fb('Yes. A hole opens when he pushes the circle.', 'The missing word is "hole".'),
    points: 3,
  },
  {
    id: 'ex-3-2-3',
    prompt: 'The twins make a ____ with their hands.',
    promptDe: 'Die Zwillinge bauen mit ihren Händen eine ____.',
    acceptedAnswers: ['ladder'],
    feedback: fb('Correct. Their hands become a ladder.', 'The missing word is "ladder".'),
    points: 3,
  },
  {
    id: 'ex-3-2-4',
    prompt: 'The ____ shows a long corridor.',
    promptDe: 'Die ____ zeigt einen langen Flur.',
    acceptedAnswers: ['map'],
    feedback: fb('Yes. The map shows the corridor.', 'The missing word is "map".'),
    points: 3,
  },
  {
    id: 'ex-3-2-5',
    prompt: 'Adrian holds the ____ to see in the dark.',
    promptDe: 'Adrian hält die ____, um im Dunkeln zu sehen.',
    acceptedAnswers: ['torch'],
    feedback: fb('Good. The torch is his only light.', 'The missing word is "torch".'),
    points: 3,
  },
  {
    id: 'ex-3-2-6',
    prompt: 'The keyhole is hidden behind a ____.',
    promptDe: 'Das Schlüsselloch ist hinter einem ____ versteckt.',
    acceptedAnswers: ['picture'],
    feedback: fb('Exactly. Behind an old picture on the wall.', 'The missing word is "picture".'),
    points: 3,
  },
]

// ─── Grammar — Can / Can't vs Do / Does ──────────────────────────────────────

const grammarHelperChoices: ExerciseItem[] = [
  {
    id: 'ex-4-1-1',
    prompt: '___ you reach the symbol?',
    promptDe: 'Frage nach einer Fähigkeit.',
    options: ['Can', 'Do', 'Does'],
    acceptedAnswers: ['Can'],
    feedback: fb('Yes. This asks about ability, so "can".', 'Ability → "Can". "Do/Does" asks about habits and facts.'),
    points: 3,
  },
  {
    id: 'ex-4-1-2',
    prompt: '___ Wren always shout like that?',
    promptDe: 'Frage nach einer Gewohnheit.',
    options: ['Does', 'Do', 'Can'],
    acceptedAnswers: ['Does'],
    feedback: fb('Correct. A habit question about one person → "Does".', 'A habit question about "Wren" (he) takes "Does".'),
    points: 3,
  },
  {
    id: 'ex-4-1-3',
    prompt: "I ___ open the door. It is locked.",
    promptDe: 'Er ist nicht in der Lage dazu.',
    options: ["can't", "don't", "doesn't"],
    acceptedAnswers: ["can't"],
    feedback: fb('Yes. He is not able to — so "can\'t".', 'Not able to → "can\'t", not "don\'t".'),
    points: 3,
  },
  {
    id: 'ex-4-1-4',
    prompt: '___ the map show where the room is?',
    promptDe: 'Frage nach einer Tatsache.',
    options: ['Does', 'Do', 'Can'],
    acceptedAnswers: ['Does'],
    feedback: fb('Right. "The map" is he/she/it, so "Does".', '"The map" is he/she/it → "Does the map show...?"'),
    points: 3,
  },
  {
    id: 'ex-4-1-5',
    prompt: '___ shout! The walls are thin.',
    promptDe: 'Eine Anweisung in der Verneinung.',
    options: ["Don't", "Doesn't", "Can't"],
    acceptedAnswers: ["Don't"],
    feedback: fb('Correct. A negative instruction starts with "Don\'t".', 'Negative instruction → "Don\'t shout!"'),
    points: 3,
  },
  {
    id: 'ex-4-1-6',
    prompt: 'Wesley ___ know the code yet.',
    promptDe: 'Wesley weiß den Code noch nicht.',
    options: ["doesn't", "don't", "can't"],
    acceptedAnswers: ["doesn't"],
    feedback: fb('Yes. Wesley is he, so "doesn\'t".', 'Wesley is he → "doesn\'t know", not "don\'t know".'),
    points: 3,
  },
  {
    id: 'ex-4-1-7',
    prompt: '___ you trust Wren and Wesley?',
    promptDe: 'Hier passen zwei Antworten.',
    options: ['Can', 'Do', 'Does'],
    acceptedAnswers: ['Can', 'Do'],
    feedback: fb('Both work here — "Can" asks about ability, "Do" asks about habit.', 'Both "Can" and "Do" work here. "Does" does not — "you" never takes "does".'),
    points: 3,
  },
]

const grammarFixSentence: ExerciseItem[] = [
  {
    id: 'ex-4-2-1',
    prompt: 'Fix it: "Does you have the key?"',
    promptDe: 'Verbessere den Satz.',
    options: [
      'Do you have the key?',
      'Does you has the key?',
      'Do you has the key?',
      'Does you having the key?',
    ],
    acceptedAnswers: ['Do you have the key?'],
    feedback: fb('Right. "You" always takes "do", never "does".', '"You" always takes "do": "Do you have the key?"'),
    points: 3,
  },
  {
    id: 'ex-4-2-2',
    prompt: 'Fix it: "I don\'t can climb."',
    promptDe: 'Verbessere den Satz.',
    options: [
      "I can't climb.",
      "I don't climb can.",
      "I can't to climb.",
      "I doesn't can climb.",
    ],
    acceptedAnswers: ["I can't climb."],
    feedback: fb('Yes. "Can" makes its own negative: "can\'t".', '"Can" never needs "don\'t". The negative is "can\'t climb".'),
    points: 3,
  },
  {
    id: 'ex-4-2-3',
    prompt: 'Fix it: "Can Wren knows the code?"',
    promptDe: 'Verbessere den Satz.',
    options: [
      'Does Wren know the code?',
      'Does Wren knows the code?',
      'Do Wren know the code?',
      'Can Wren knowing the code?',
    ],
    acceptedAnswers: ['Does Wren know the code?'],
    feedback: fb('Correct. Knowing a code is a fact, so "Does Wren know...?"', 'A fact question about Wren → "Does Wren know the code?" — and after "does" the verb loses its -s.'),
    points: 3,
  },
  {
    id: 'ex-4-2-4',
    prompt: 'Fix it: "He don\'t understand the symbol."',
    promptDe: 'Verbessere den Satz.',
    options: [
      "He doesn't understand the symbol.",
      "He doesn't understands the symbol.",
      "He don't understands the symbol.",
      'He not understand the symbol.',
    ],
    acceptedAnswers: ["He doesn't understand the symbol."],
    feedback: fb('Yes. "He" takes "doesn\'t", and the verb stays plain.', '"He" takes "doesn\'t understand" — never "don\'t", never "doesn\'t understands".'),
    points: 3,
  },
]

const grammarSentences: ExerciseItem[] = [
  {
    id: 'ex-4-3-1',
    prompt: 'Can / Adrian / find / the / room',
    promptDe: 'Kann Adrian den Raum finden?',
    tiles: ['find', 'Can', 'room', 'Adrian', 'the', 'Does', 'finds'],
    correctOrder: ['Can', 'Adrian', 'find', 'the', 'room'],
    acceptedAnswers: ['Can Adrian find the room'],
    feedback: fb('"Can Adrian find the room" — a clean ability question.', '"Can" opens the question, and the verb after it stays "find".'),
    points: 3,
  },
  {
    id: 'ex-4-3-2',
    prompt: "Wesley / doesn't / stop / talking",
    promptDe: 'Wesley hört nicht auf zu reden.',
    tiles: ['talking', 'stop', 'Wesley', "doesn't", "don't", 'talk'],
    correctOrder: ['Wesley', "doesn't", 'stop', 'talking'],
    acceptedAnswers: ["Wesley doesn't stop talking"],
    feedback: fb('Exactly. "Wesley doesn\'t stop talking."', 'One person takes "doesn\'t", and the verb after it keeps its plain form.'),
    points: 3,
  },
  {
    id: 'ex-4-3-3',
    prompt: 'Do / Wren / and / Wesley / know / the / code',
    promptDe: 'Kennen Wren und Wesley den Code?',
    tiles: ['code', 'Do', 'know', 'and', 'Wren', 'the', 'Wesley', 'Does', 'knows'],
    correctOrder: ['Do', 'Wren', 'and', 'Wesley', 'know', 'the', 'code'],
    acceptedAnswers: ['Do Wren and Wesley know the code'],
    feedback: fb('Yes — two people, so "Do", and "know" stays plain.', 'Two people take "Do", not "Does".'),
    points: 3,
  },
]

// ─── Pack C — Feelings & Reactions ───────────────────────────────────────────

const packCFlashcards: ExerciseItem[] = [
  {
    id: 'ex-5-1-1',
    prompt: 'brave',
    sentence: 'Vivienne is **brave** and goes in first.',
    acceptedAnswers: ['mutig', 'tapfer'],
    feedback: fb('Yes. "Brave" means mutig.', '"Brave" means mutig or tapfer.'),
    points: 1,
  },
  {
    id: 'ex-5-1-2',
    prompt: 'scared',
    sentence: 'Wesley is **scared** of the dark room.',
    acceptedAnswers: ['ängstlich', 'aengstlich', 'verängstigt', 'veraengstigt', 'erschrocken'],
    feedback: fb('Correct. "Scared" means ängstlich.', '"Scared" means ängstlich or verängstigt.'),
    points: 1,
  },
  {
    id: 'ex-5-1-3',
    prompt: 'tired',
    sentence: 'After two hours everybody is **tired**.',
    acceptedAnswers: ['müde', 'muede', 'erschöpft', 'erschoepft'],
    feedback: fb('Good. "Tired" means müde.', '"Tired" means müde.'),
    points: 1,
  },
  {
    id: 'ex-5-1-4',
    prompt: 'together',
    sentence: 'They open the heavy door **together**.',
    acceptedAnswers: ['zusammen', 'gemeinsam'],
    feedback: fb('Yes. "Together" means zusammen.', '"Together" means zusammen or gemeinsam.'),
    points: 1,
  },
  {
    id: 'ex-5-1-5',
    prompt: 'wrong',
    sentence: 'Adrian types the **wrong** number first.',
    acceptedAnswers: ['falsch'],
    feedback: fb('Exactly. "Wrong" means falsch.', '"Wrong" means falsch.'),
    points: 1,
  },
  {
    id: 'ex-5-1-6',
    prompt: 'right',
    sentence: 'Zara finds the **right** number at last.',
    acceptedAnswers: ['richtig'],
    feedback: fb('Correct. Here "right" means richtig.', 'Here "right" means richtig.'),
    points: 1,
  },
  {
    id: 'ex-5-1-7',
    prompt: 'shout',
    sentence: 'Do not **shout** — somebody can hear us.',
    acceptedAnswers: ['schreien', 'rufen'],
    feedback: fb('Yes. "Shout" means schreien or rufen.', '"Shout" means schreien or rufen.'),
    points: 1,
  },
  {
    id: 'ex-5-1-8',
    prompt: 'laugh',
    sentence: 'The twins **laugh** about the old painting.',
    acceptedAnswers: ['lachen'],
    feedback: fb('Good. "Laugh" means lachen.', '"Laugh" means lachen.'),
    points: 1,
  },
  {
    id: 'ex-5-1-9',
    prompt: 'sure',
    sentence: 'Adrian is **sure** that this is the hidden room.',
    acceptedAnswers: ['sicher', 'überzeugt', 'ueberzeugt'],
    feedback: fb('Exactly. "Sure" means sicher.', '"Sure" means sicher or überzeugt.'),
    points: 1,
  },
  {
    id: 'ex-5-1-10',
    prompt: 'excited',
    sentence: 'Everybody is **excited** about the find.',
    acceptedAnswers: ['aufgeregt', 'gespannt', 'begeistert'],
    feedback: fb('Yes. "Excited" means aufgeregt.', '"Excited" means aufgeregt or gespannt.'),
    points: 1,
  },
]

const packCSpeedRound: ExerciseItem[] = [
  {
    id: 'ex-5-2-1',
    prompt: 'brave',
    promptDe: 'mutig',
    acceptedAnswers: ['brave'],
    feedback: fb('Yes. "Mutig" = brave.', '"Mutig" means "brave".'),
    points: 1,
  },
  {
    id: 'ex-5-2-2',
    prompt: 'wrong',
    promptDe: 'falsch',
    acceptedAnswers: ['wrong'],
    feedback: fb('Yes. "Falsch" = wrong.', '"Falsch" means "wrong".'),
    points: 1,
  },
  {
    id: 'ex-5-2-3',
    prompt: 'together',
    promptDe: 'zusammen',
    acceptedAnswers: ['together'],
    feedback: fb('Exactly. "Zusammen" = together.', '"Zusammen" means "together".'),
    points: 1,
  },
  {
    id: 'ex-5-2-4',
    prompt: 'tired',
    promptDe: 'müde',
    acceptedAnswers: ['tired'],
    feedback: fb('Good. "Müde" = tired.', '"Müde" means "tired".'),
    points: 1,
  },
  {
    id: 'ex-5-2-5',
    prompt: 'laugh',
    promptDe: 'lachen',
    acceptedAnswers: ['laugh'],
    feedback: fb('Yes. "Lachen" = laugh.', '"Lachen" means "laugh".'),
    points: 1,
  },
  {
    id: 'ex-5-2-6',
    prompt: 'excited',
    promptDe: 'aufgeregt',
    acceptedAnswers: ['excited'],
    feedback: fb('Yes. "Aufgeregt" = excited.', '"Aufgeregt" means "excited".'),
    points: 1,
  },
]

// ─── Final Challenge ─────────────────────────────────────────────────────────

const finalGrammar: ExerciseItem[] = [
  {
    id: 'ex-6-1-1',
    prompt: '___ Adrian open the door?',
    promptDe: 'Frage nach einer Fähigkeit.',
    options: ['Can', 'Does', 'Do'],
    acceptedAnswers: ['Can'],
    feedback: fb('Yes. Ability → "Can".', 'Ability → "Can Adrian open the door?"'),
    points: 3,
  },
  {
    id: 'ex-6-1-2',
    prompt: '___ the symbol mean something?',
    promptDe: 'Frage nach einer Tatsache.',
    options: ['Does', 'Do', 'Can'],
    acceptedAnswers: ['Does'],
    feedback: fb('Correct. "The symbol" is it, so "Does".', '"The symbol" is it → "Does the symbol mean something?"'),
    points: 3,
  },
  {
    id: 'ex-6-1-3',
    prompt: 'Wesley ___ understand the code.',
    promptDe: 'Wesley versteht den Code nicht.',
    options: ["doesn't", "don't", "can't"],
    acceptedAnswers: ["doesn't"],
    feedback: fb('Yes. Wesley is he → "doesn\'t".', 'Wesley is he → "Wesley doesn\'t understand the code."'),
    points: 3,
  },
  {
    id: 'ex-6-1-4',
    prompt: '___ you climb the ladder?',
    promptDe: 'Hier passen zwei Antworten.',
    options: ['Can', 'Do', 'Does'],
    acceptedAnswers: ['Can', 'Do'],
    feedback: fb('Both work — "Can" asks if you are able to, "Do" asks if you usually do.', 'Both "Can" and "Do" work. "Does" never goes with "you".'),
    points: 3,
  },
  {
    id: 'ex-6-1-5',
    prompt: '___ run in the corridor!',
    promptDe: 'Eine Anweisung in der Verneinung.',
    options: ["Don't", "Doesn't", "Can't"],
    acceptedAnswers: ["Don't"],
    feedback: fb('Right. "Don\'t run in the corridor!"', 'Negative instruction → "Don\'t run in the corridor!"'),
    points: 3,
  },
]

const finalVocabulary: ExerciseItem[] = [
  {
    id: 'ex-6-2-1',
    prompt: 'key',
    promptDe: 'Schlüssel',
    acceptedAnswers: ['key'],
    feedback: fb('Yes. "Schlüssel" = key.', '"Schlüssel" means "key".'),
    points: 1,
  },
  {
    id: 'ex-6-2-2',
    prompt: 'torch',
    promptDe: 'Taschenlampe',
    acceptedAnswers: ['torch'],
    feedback: fb('Correct. "Taschenlampe" = torch.', '"Taschenlampe" means "torch".'),
    points: 1,
  },
  {
    id: 'ex-6-2-3',
    prompt: 'brave',
    promptDe: 'mutig',
    acceptedAnswers: ['brave'],
    feedback: fb('Yes. "Mutig" = brave.', '"Mutig" means "brave".'),
    points: 1,
  },
  {
    id: 'ex-6-2-4',
    prompt: 'together',
    promptDe: 'zusammen',
    acceptedAnswers: ['together'],
    feedback: fb('Good. "Zusammen" = together.', '"Zusammen" means "together".'),
    points: 1,
  },
  {
    id: 'ex-6-2-5',
    prompt: 'ladder',
    promptDe: 'Leiter',
    acceptedAnswers: ['ladder'],
    feedback: fb('Exactly. "Leiter" = ladder.', '"Leiter" means "ladder".'),
    points: 1,
  },
]

const finalSentence: ExerciseItem[] = [
  {
    id: 'ex-6-3-1',
    prompt: 'Together / we / can / open / the / wall',
    promptDe: 'Zusammen können wir die Wand öffnen.',
    tiles: ['wall', 'can', 'Together', 'open', 'we', 'the', 'can\'t', 'opens'],
    correctOrder: ['Together', 'we', 'can', 'open', 'the', 'wall'],
    acceptedAnswers: ['Together we can open the wall'],
    feedback: fb('"Together we can open the wall." The room is yours.', '"Can" comes before the verb, and "open" keeps its plain form.'),
    points: 3,
  },
]

// ─── Mission ─────────────────────────────────────────────────────────────────

const mission4: Mission = {
  id: 'mission-4',
  title: 'Mission 4: The Hidden Room',
  titleDe: 'Mission 4: Der versteckte Raum',

  // ─── Phase beat lines ──────────────────────────────────────────────────────
  // Spoken on the card between two phases, in this mission's guide's voice.
  // English only, speaker named.
  beatLines: {
    speaker: 'Wren & Wesley',
    perfect: 'Wren: Every single one— Wesley: —correct! Both: Nobody does that.',
    good: 'Wren: Most of them right— Wesley: —good enough for us!',
    weak: 'Wren: That one was tricky— Wesley: —very tricky. Both: On to the next.',
    nothing: 'Wren: No points in this bit— Wesley: —just the story. Keep going!',
  },
  complete: {
    stamp: 'Hidden Room — Unlocked',
    stampDe: 'Versteckter Raum — Freigeschaltet',
    maxPoints: 146,
    bonusPoints: 3,
    learningSummary: [
      { en: '30 new English words across 3 packs: action verbs, Academy places, feelings', de: '30 neue englische Wörter in 3 Packs: Aktionsverben, Orte der Akademie, Gefühle' },
      { en: "Can / can't for ability — what someone is able to do", de: "Can / can't für Fähigkeiten — was jemand kann" },
      { en: "Do / don't / does / doesn't for questions and negations", de: "Do / don't / does / doesn't für Fragen und Verneinungen" },
      { en: 'The difference between the two helper verbs', de: 'Den Unterschied zwischen den beiden Hilfsverben' },
      { en: 'You found the hidden room', de: 'Du hast den versteckten Raum gefunden' },
    ],
    nextMissionTeaser: {
      en: 'A notebook with a name on it, and a boy nobody at the Academy talks about.',
      de: 'Ein Heft mit einem Namen darauf, und ein Junge, über den in der Akademie niemand spricht.',
    },
    scoreTableRows: [
      { label: 'Pack A — Flashcards', maxPoints: 10 },
      { label: 'Pack A — Instructions fill-gap', maxPoints: 15 },
      { label: 'Listening — Comprehension', maxPoints: 12 },
      { label: 'Listening — Bonus question', maxPoints: 3, isBonus: true },
      { label: 'Pack B — Flashcards', maxPoints: 10 },
      { label: 'Pack B — Where is it?', maxPoints: 18 },
      { label: 'Grammar — Can or Do/Does?', maxPoints: 21 },
      { label: 'Grammar — Fix the sentence', maxPoints: 12 },
      { label: 'Grammar — Build the sentence', maxPoints: 9 },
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
            'After a full day of competitions, Adrian\'s legs hurt a bit and he is in bed by nine.\n' +
            'He is too tired to look at the map Director Magnus Vale pressed into his hand in the corridor.\n\n' +
            'But he cannot sleep.\n\n' +
            'He takes the map from his nightstand and opens it under his blanket, so he does not wake the others.\n' +
            'The paper is old and thin. In the light of his torch the lines are hard to read.\n\n' +
            'What is this room? Why does Director Magnus Vale want him to find it?',
          textDe:
            'Nach einem ganzen Tag voller Wettkämpfe tun Adrian die Beine ein bisschen weh, und um neun liegt er im Bett.\n' +
            'Er ist zu müde, um sich die Karte anzusehen, die Direktor Magnus Vale ihm im Flur in die Hand gedrückt hat.\n\n' +
            'Aber er kann nicht einschlafen.\n\n' +
            'Er nimmt die Karte von seinem Nachttisch und öffnet sie unter seiner Decke, damit er die anderen nicht aufweckt.\n' +
            'Das Papier ist alt und dünn. Im Licht seiner Taschenlampe sind die Linien schwer zu lesen.\n\n' +
            'Was ist das für ein Raum? Warum will Direktor Magnus Vale, dass er ihn findet?',
          proceedLabel: 'Open the map',
          proceedLabelDe: 'Karte öffnen',
        },
        {
          kind: 'story',
          text:
            'Adrian decides to find out.\n\n' +
            'The map shows a long corridor with rooms left and right. In one corner there is a big 3.\n' +
            'Third floor? His floor?\n\n' +
            'He grabs his torch and his bag and steps out of the dormitory into the corridor.\n' +
            'Then: two voices behind him.\n\n' +
            '"We\'re Wren—"\n' +
            '"—and Wesley."\n' +
            '"What are you doing? Is this about the map Vale gave you?"\n' +
            '"Oh, this is exciting. We\'re coming with you."\n\n' +
            'Adrian turns around. Two boys who look exactly the same grin at him.\n' +
            'He has seen them before. He has never spoken to them.\n\n' +
            'He holds the map into the torchlight and shows them the end of the corridor.\n' +
            'Somebody has drawn something there, on the right-hand wall.\n' +
            'A circle with a line through it.',
          textDe:
            'Adrian will es herausfinden.\n\n' +
            'Die Karte zeigt einen langen Flur mit Räumen links und rechts. In einer Ecke steht eine große 3.\n' +
            'Dritter Stock? Sein Stock?\n\n' +
            'Er greift seine Taschenlampe und seine Tasche und tritt aus dem Schlafsaal in den Flur.\n' +
            'Dann: zwei Stimmen hinter ihm.\n\n' +
            '"Wir sind Wren—"\n' +
            '"—und Wesley."\n' +
            '"Was machst du da? Geht es um die Karte, die Vale dir gegeben hat?"\n' +
            '"Oh, das ist aufregend. Wir kommen mit."\n\n' +
            'Adrian dreht sich um. Zwei Jungen, die genau gleich aussehen, grinsen ihn an.\n' +
            'Er hat sie schon gesehen. Gesprochen hat er noch nie mit ihnen.\n\n' +
            'Er hält die Karte ins Licht der Taschenlampe und zeigt ihnen das Ende des Flurs.\n' +
            'Dort hat jemand etwas an die rechte Wand gezeichnet.\n' +
            'Ein Kreis mit einem Strich durch.',
          proceedLabel: "I'm ready to explore",
          proceedLabelDe: 'Ich bin bereit zu erkunden',
        },
      ],
    },
    {
      id: 'phase-1',
      title: 'Vocabulary Pack A: Action Verbs',
      segments: [
        {
          kind: 'story',
          text:
            'To find the hidden room, you need to know what to DO.\n\n' +
            'Vocabulary Pack A: Action Verbs — 10 words.',
          textDe:
            'Um den versteckten Raum zu finden, musst du wissen, was du TUN sollst.\n\n' +
            'Vokabel-Pack A: Aktionsverben — 10 Wörter.',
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
            theme: "Action Verbs",
            instruction: 'I show you the English verb. Type the German meaning.',
            instructionDe: 'Ich zeige dir das englische Verb. Tippe die deutsche Bedeutung.',
            items: packAFlashcards,
            maxPoints: sumPoints(packAFlashcards),
          },
        },
        {
          kind: 'story',
          text:
            '"The corridor is long—" says Wren.\n' +
            '"—and we already explored it—" says Wesley.\n' +
            '"—mostly," says Wren.',
          textDe:
            '"Der Flur ist lang—", sagt Wren.\n' +
            '"—und wir haben ihn schon erkundet—", sagt Wesley.\n' +
            '"—größtenteils", sagt Wren.',
          character: 'Wren & Wesley',
          isSpeech: true,
          proceedLabel: 'Take their instructions',
          proceedLabelDe: 'Anweisungen annehmen',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-1-2',
            label: 'Pack A — Instructions fill-gap',
            type: 'fill-gap',
            category: 'vocab',
            theme: "Action Verbs",
            instruction: 'Complete their instructions. Fill in the action verb.',
            instructionDe: 'Vervollständige ihre Anweisungen. Fülle das Aktionsverb ein.',
            items: packAFillGap,
            maxPoints: sumPoints(packAFillGap),
          },
        },
      ],
    },
    {
      id: 'phase-2',
      title: 'Listening Scene',
      segments: [
        {
          kind: 'story',
          text:
            'The three of them walk down the corridor. Listen to what happens.\n\n' +
            'THE SYMBOL ON THE WALL\n\n' +
            'Adrian holds the torch. The corridor is long and dark, and neither twin wants to walk in front.\n\n' +
            'They reach the end. Nothing on the wall. It is too dark.\n' +
            'Then the torch finds it: a small circle with a line through it, drawn far above their heads.\n\n' +
            '"Does the map show where the room is?" asks Wesley.\n' +
            'Adrian has the map in his teeth and does not answer.\n\n' +
            '"I think you push the circle—" says Wren.\n' +
            '"—no, you push the line—" says Wesley.\n' +
            '"Can you reach it?"\n' +
            '"No, I can\'t," says Adrian. "You need to lift me up."\n\n' +
            '"Are you two sure about this?"\n' +
            '"We\'re not sure," says Wren. "But try it anyway."\n' +
            '"Together we can do it," says Wesley.\n\n' +
            'The twins cross their hands into a ladder. Adrian puts one foot on it and stands up into the dark.\n\n' +
            'Now he is high enough. His hand is flat on the cold wall and the symbol is right in front of his eyes — a circle, a line, drawn by somebody who stood exactly where he is standing. Under his fingers the stone is not stone. It moves.\n\n' +
            'Adrian is scared, and he does not say so. He pushes.\n\n' +
            'The wall gives way with barely a sound. A hole opens at the height of his chin, and inside the hole there is something cold.\n\n' +
            '"What is it? What is it?" Both twins at once. The ladder wobbles.\n' +
            '"Don\'t shout," says Wesley. "The walls are thin."\n' +
            '"I\'m not shouting — I\'m helping!"\n\n' +
            'Adrian closes his hand around it and climbs down.\n' +
            'He opens his fingers in the torchlight.\n\n' +
            'A small iron key.',
          textDe:
            'Die drei gehen den Flur entlang. Hör zu, was passiert.\n\n' +
            'DAS SYMBOL AN DER WAND\n\n' +
            'Adrian hält die Taschenlampe. Der Flur ist lang und dunkel, und keiner der Zwillinge will vorne gehen.\n\n' +
            'Sie kommen ans Ende. Nichts an der Wand. Es ist zu dunkel.\n' +
            'Dann findet die Taschenlampe es: ein kleiner Kreis mit einem Strich durch, weit über ihren Köpfen.\n\n' +
            '"Zeigt die Karte, wo der Raum ist?" fragt Wesley.\n' +
            'Adrian hat die Karte zwischen den Zähnen und antwortet nicht.\n\n' +
            '"Ich glaube, man drückt den Kreis—" sagt Wren.\n' +
            '"—nein, man drückt den Strich—" sagt Wesley.\n' +
            '"Kommst du dran?"\n' +
            '"Nein, kann ich nicht", sagt Adrian. "Ihr müsst mich hochheben."\n\n' +
            '"Seid ihr zwei sicher damit?"\n' +
            '"Wir sind nicht sicher", sagt Wren. "Aber versuch es trotzdem."\n' +
            '"Zusammen können wir es schaffen", sagt Wesley.\n\n' +
            'Die Zwillinge verschränken ihre Hände zu einer Leiter. Adrian stellt einen Fuß darauf und richtet sich ins Dunkle auf.\n\n' +
            'Jetzt ist er hoch genug. Seine Hand liegt flach auf der kalten Wand, und das Symbol ist direkt vor seinen Augen — ein Kreis, ein Strich, gezeichnet von jemandem, der genau dort stand, wo er jetzt steht. Unter seinen Fingern ist der Stein kein Stein. Er bewegt sich.\n\n' +
            'Adrian hat Angst, und er sagt es nicht. Er drückt.\n\n' +
            'Die Wand gibt fast ohne ein Geräusch nach. Ein Loch öffnet sich auf Höhe seines Kinns, und in dem Loch ist etwas Kaltes.\n\n' +
            '"Was ist es? Was ist es?" Beide Zwillinge gleichzeitig. Die Leiter wackelt.\n' +
            '"Schrei nicht", sagt Wesley. "Die Wände sind dünn."\n' +
            '"Ich schreie nicht — ich helfe!"\n\n' +
            'Adrian schließt seine Hand darum und klettert herunter.\n' +
            'Er öffnet seine Finger im Licht der Taschenlampe.\n\n' +
            'Ein kleiner Eisenschlüssel.',
          proceedLabel: "I've read the scene",
          proceedLabelDe: 'Ich habe die Szene gelesen',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-2-1',
            label: 'Listening — Comprehension',
            type: 'multiple-choice',
            category: 'reading',
            theme: "Reading comprehension",
            instruction: 'Answer the questions about the scene.',
            instructionDe: 'Beantworte die Fragen zur Szene.',
            items: listeningQuestions,
            maxPoints: sumPoints(listeningQuestions),
          },
        },
      ],
    },
    {
      id: 'phase-3',
      title: 'Vocabulary Pack B: Academy Objects & Places',
      segments: [
        {
          kind: 'story',
          text:
            'You need to know the words of the corridor.\n\n' +
            'Vocabulary Pack B: Academy Objects & Places — 10 words.',
          textDe:
            'Du musst die Wörter des Flurs kennen.\n\n' +
            'Vokabel-Pack B: Objekte und Orte der Akademie — 10 Wörter.',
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
            theme: "Academy Objects & Places",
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
            label: 'Pack B — Where is it?',
            type: 'fill-gap',
            category: 'vocab',
            theme: "Academy Objects & Places",
            instruction: 'Complete the sentence with a Pack B word.',
            instructionDe: 'Vervollständige den Satz mit einem Wort aus Pack B.',
            items: packBWhereIsIt,
            maxPoints: sumPoints(packBWhereIsIt),
          },
        },
      ],
    },
    {
      id: 'phase-4',
      title: "Grammar: Can / Can't + Do / Does",
      segments: [
        {
          kind: 'story',
          text:
            '"I thought I\'d find you here. Looking for hidden rooms. Classic. And look who is with you: the twins."\n' +
            'Vivienne appears around a corner, arms crossed. She opens her notebook.\n' +
            '"Adrian, you have two minutes. Pay attention."',
          textDe:
            '"Ich dachte mir, dass ich dich hier finde. Auf der Suche nach versteckten Räumen. Klassisch. Und schau, wer bei dir ist: die Zwillinge."\n' +
            'Vivienne kommt um eine Ecke, die Arme verschränkt. Sie öffnet ihr Notizbuch.\n' +
            '"Adrian, du hast zwei Minuten. Pass auf."',
          character: 'Vivienne',
          isSpeech: true,
          proceedLabel: 'Grammar time',
          proceedLabelDe: 'Zeit für Grammatik',
        },
        {
          kind: 'grammar',
          introText: 'Two helper verbs. Very different. Do not mix them up.',
          introTextDe: 'Zwei Hilfsverben. Sehr unterschiedlich. Verwechsle sie nicht.',
          explain: {
            ruleSummary:
              'CAN / CAN\'T → ability: what someone is able to do\n\n' +
              'DO / DON\'T / DOES / DOESN\'T → questions and negations in the Simple Present\n' +
              'he / she / it takes does / doesn\'t\n' +
              'I / you / we / they takes do / don\'t\n\n' +
              'The key difference:\n' +
              '"Can you climb?" asks whether you are able to.\n' +
              '"Do you climb?" asks whether you usually do.',
            ruleSummaryDe:
              'CAN / CAN\'T → Fähigkeit: was jemand kann\n\n' +
              'DO / DON\'T / DOES / DOESN\'T → Fragen und Verneinungen im Simple Present\n' +
              'he / she / it bekommt does / doesn\'t\n' +
              'I / you / we / they bekommt do / don\'t\n\n' +
              'Der wichtige Unterschied:\n' +
              '"Can you climb?" fragt, ob du in der Lage dazu bist.\n' +
              '"Do you climb?" fragt, ob du es normalerweise tust.',
            examples: [
              { en: 'I can reach the symbol.', de: 'Ich kann das Symbol erreichen.' },
              { en: "She can't open the door.", de: 'Sie kann die Tür nicht öffnen.' },
              { en: 'Can you climb the ladder?', de: 'Kannst du die Leiter hochklettern?' },
              { en: 'Do you have the key?', de: 'Hast du den Schlüssel?' },
              { en: "Don't run in the corridor.", de: 'Lauf nicht im Flur.' },
              { en: 'Does the map show a code?', de: 'Zeigt die Karte einen Code?' },
              { en: "Wren doesn't listen.", de: 'Wren hört nicht zu.' },
            ],
          },
          proceedLabel: 'Start grammar',
          proceedLabelDe: 'Grammatik starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-1',
            label: 'Grammar — Can or Do/Does?',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Can and do/does",
            instruction: 'Choose the correct helper verb.',
            instructionDe: 'Wähle das richtige Hilfsverb.',
            items: grammarHelperChoices,
            maxPoints: sumPoints(grammarHelperChoices),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-2',
            label: 'Grammar — Fix the sentence',
            type: 'multiple-choice',
            category: 'grammar',
            theme: "Can and do/does",
            instruction: 'Each sentence has a mistake. Choose the correct version.',
            instructionDe: 'Jeder Satz hat einen Fehler. Wähle die richtige Version.',
            items: grammarFixSentence,
            maxPoints: sumPoints(grammarFixSentence),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-3',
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
        {
          kind: 'story',
          text: '"Acceptable. For now."\nVivienne closes her notebook and walks back around the corner.',
          textDe: '"Akzeptabel. Fürs Erste."\nVivienne schließt ihr Notizbuch und geht um die Ecke zurück.',
          character: 'Vivienne',
          isSpeech: true,
          proceedLabel: 'Back to the corridor',
          proceedLabelDe: 'Zurück in den Flur',
        },
      ],
    },
    {
      id: 'phase-5',
      title: 'Vocabulary Pack C: Feelings & Reactions',
      segments: [
        {
          kind: 'story',
          text:
            'Last pack. These are the words of the mission moment.\n\n' +
            'Vocabulary Pack C: Feelings & Reactions — 10 words.',
          textDe:
            'Letztes Pack. Das sind die Wörter des Missionsaugenblicks.\n\n' +
            'Vokabel-Pack C: Gefühle und Reaktionen — 10 Wörter.',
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
            theme: "Feelings & Reactions",
            instruction: 'Read the sentence. Type the German for the highlighted word.',
            instructionDe: 'Lies den Satz. Tippe die deutsche Bedeutung des hervorgehobenen Wortes.',
            items: packCFlashcards,
            maxPoints: sumPoints(packCFlashcards),
          },
        },
        {
          kind: 'story',
          text: '"Speed round—"\n"—our favourite—"\n"—go!"',
          textDe: '"Speed Round—"\n"—unsere Lieblingsrunde—"\n"—los!"',
          character: 'Wren & Wesley',
          isSpeech: true,
          proceedLabel: 'Go!',
          proceedLabelDe: 'Los!',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-5-2',
            label: 'Pack C — Speed round',
            type: 'speed-round',
            category: 'vocab',
            theme: "Feelings & Reactions",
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
            'Adrian holds the torch against the wall under the symbol. Behind an old picture he finds a keyhole.\n\n' +
            '"Where do we put it in?" asks Wren.\n' +
            '"There," says Adrian.\n\n' +
            'He pushes the key in. It fits.\n' +
            'It does not turn. Not yet.',
          textDe:
            'Adrian hält die Taschenlampe an die Wand unter dem Symbol. Hinter einem alten Bild findet er ein Schlüsselloch.\n\n' +
            '"Wo stecken wir ihn rein?", fragt Wren.\n' +
            '"Da", sagt Adrian.\n\n' +
            'Er steckt den Schlüssel hinein. Er passt.\n' +
            'Er dreht sich nicht. Noch nicht.',
          proceedLabel: 'Final challenge',
          proceedLabelDe: 'Abschlussaufgabe',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-1',
            label: 'Final Challenge — Grammar mix',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Can and do/does",
            instruction: 'Choose the correct helper verb.',
            instructionDe: 'Wähle das richtige Hilfsverb.',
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
            label: 'Final Challenge — Open the room',
            type: 'sentence-builder',
            category: 'grammar',
            theme: "Word order",
            instruction: 'Build the sentence that opens the hidden room.',
            instructionDe: 'Baue den Satz, der den versteckten Raum öffnet.',
            items: finalSentence,
            maxPoints: sumPoints(finalSentence),
          },
        },
        {
          kind: 'story',
          text:
            'The key turns. Click.\n' +
            'A small door opens in the wall.\n\n' +
            'It is a bedroom. A narrow bed with a blanket. A desk under a window and a chair that somebody used a long time ago.\n' +
            'Somebody lived here. Not in a hidden room — in an ordinary room, until somebody hid it.\n\n' +
            '"Look at this," says Wesley, quiet for once.\n\n' +
            'On the desk there is a notebook. A blue cover, soft corners, and a name written on the front in pencil.\n\n' +
            'Tom Middleton.\n\n' +
            'Adrian sits down on the floor with the notebook in both hands. He knows that name.\n' +
            'He read it at midnight, in the library, in a yearbook from twenty years ago, with Zara standing next to him.\n\n' +
            'Was this Tom\'s room? And why does Director Magnus Vale want him to find it?\n\n' +
            'Wren and Wesley look at each other. No one laughs.\n' +
            'Adrian takes the notebook, they leave the room and quietly go back to their beds.',
          textDe:
            'Der Schlüssel dreht sich. Klick.\n' +
            'Eine kleine Tür öffnet sich in der Wand.\n\n' +
            'Es ist ein Schlafzimmer. Ein schmales Bett mit einer Decke. Ein Schreibtisch unter einem Fenster und ein Stuhl, den jemand vor langer Zeit benutzt hat.\n' +
            'Hier hat jemand gewohnt. Nicht in einem versteckten Raum — in einem ganz normalen Raum, bis jemand ihn versteckt hat.\n\n' +
            '"Schau dir das an", sagt Wesley, der ausnahmsweise leise ist.\n\n' +
            'Auf dem Schreibtisch liegt ein Heft. Ein blauer Umschlag, weiche Ecken, und ein Name mit Bleistift vorne darauf geschrieben.\n\n' +
            'Tom Middleton.\n\n' +
            'Adrian setzt sich mit dem Heft in beiden Händen auf den Boden. Er kennt diesen Namen.\n' +
            'Er hat ihn um Mitternacht gelesen, in der Bibliothek, in einem Jahrbuch von vor zwanzig Jahren, mit Zara neben sich.\n\n' +
            'War das Toms Zimmer? Und warum will Direktor Magnus Vale, dass er es findet?\n\n' +
            'Wren und Wesley sehen sich an. Niemand lacht.\n' +
            'Adrian nimmt das Heft mit, sie verlassen den Raum und gehen leise zurück in ihre Betten.',
          proceedLabel: 'Mission complete',
          proceedLabelDe: 'Mission abgeschlossen',
        },
      ],
    },
  ],
}

export default mission4
