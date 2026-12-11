import type { ExerciseItem, Mission } from '../types/mission'

const fb = (correct: string, wrong: string) => ({ correct, wrong })

function sumPoints(items: ExerciseItem[]): number {
  return items
    .filter(item => !item.isBonus)
    .reduce((sum, item) => sum + item.points, 0)
}

// ─── Pack A — Competition Day ────────────────────────────────────────────────

const packAFlashcards: ExerciseItem[] = [
  {
    id: 'ex-1-1-1',
    prompt: 'competition',
    acceptedAnswers: ['Wettbewerb', 'Wettkampf'],
    feedback: fb('Yes. "Competition" means Wettbewerb.', '"Competition" means Wettbewerb or Wettkampf.'),
    points: 1,
  },
  {
    id: 'ex-1-1-2',
    prompt: 'to be surprised',
    acceptedAnswers: ['überrascht sein', 'ueberrascht sein', 'überrascht', 'ueberrascht', 'staunen'],
    feedback: fb('Correct. "To be surprised" means überrascht sein.', '"To be surprised" means überrascht sein.'),
    points: 1,
  },
  {
    id: 'ex-1-1-3',
    prompt: 'beginning',
    acceptedAnswers: ['Anfang', 'Beginn', 'der Anfang'],
    feedback: fb('Good. "Beginning" means Anfang.', '"Beginning" means Anfang or Beginn.'),
    points: 1,
  },
  {
    id: 'ex-1-1-4',
    prompt: 'hall',
    acceptedAnswers: ['Halle', 'Saal', 'Aula', 'Turnhalle'],
    feedback: fb('Yes. The school hall is the Aula or Halle.', '"Hall" means Halle, Saal or Aula.'),
    points: 1,
  },
  {
    id: 'ex-1-1-5',
    prompt: 'climbing',
    acceptedAnswers: ['Klettern', 'klettern', 'das Klettern'],
    feedback: fb('Correct. "Climbing" means Klettern.', '"Climbing" means Klettern.'),
    points: 1,
  },
  {
    id: 'ex-1-1-6',
    prompt: 'usually',
    acceptedAnswers: ['gewöhnlich', 'gewoehnlich', 'normalerweise', 'meistens', 'typischerweise'],
    feedback: fb('Yes. "Usually" means normalerweise or gewöhnlich.', '"Usually" means normalerweise or gewöhnlich.'),
    points: 1,
  },
  {
    id: 'ex-1-1-7',
    prompt: 'to meet',
    acceptedAnswers: ['treffen', 'sich treffen', 'begegnen'],
    feedback: fb('Good. "To meet" means treffen.', '"To meet" means treffen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-8',
    prompt: 'to notice',
    acceptedAnswers: ['bemerken', 'merken', 'auffallen','wahrnehmen'],
    feedback: fb('Exactly. "To notice" means bemerken.', '"To notice" means bemerken or merken.'),
    points: 1,
  },
  {
    id: 'ex-1-1-9',
    prompt: 'drawing',
    acceptedAnswers: ['Zeichnung', 'Zeichnen', 'zeichnen', 'das Zeichnen'],
    feedback: fb('Yes. "Drawing" means Zeichnung — or das Zeichnen.', '"Drawing" means Zeichnung or das Zeichnen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-10',
    prompt: 'to enter (a competition)',
    acceptedAnswers: ['teilnehmen', 'antreten', 'sich anmelden', 'mitmachen', 'an einem Wettbewerb teilnehmen'],
    feedback: fb('Correct. Here "to enter" means teilnehmen or antreten.', 'Here "to enter" means teilnehmen or antreten — not betreten.'),
    points: 1,
  },
]

const packAFillGap: ExerciseItem[] = [
  {
    id: 'ex-1-2-1',
    prompt: 'After breakfast the whole school meets in the ____.',
    promptDe: 'Nach dem Frühstück trifft sich die ganze Schule in der ____.',
    acceptedAnswers: ['hall'],
    feedback: fb('Right. Everyone meets in the hall.', 'The missing word is "hall".'),
    points: 3,
  },
  {
    id: 'ex-1-2-2',
    prompt: 'Adrian wants to ____ the climbing competition.',
    promptDe: 'Adrian möchte am Kletterwettbewerb ____.',
    acceptedAnswers: ['enter'],
    feedback: fb('Yes. You enter a competition.', 'The missing word is "enter".'),
    points: 3,
  },
  {
    id: 'ex-1-2-3',
    prompt: 'Zara is ____ very good at running.',
    promptDe: 'Zara ist ____ sehr gut im Laufen.',
    acceptedAnswers: ['usually'],
    feedback: fb('Correct. "Usually" tells you what normally happens.', 'The missing word is "usually".'),
    points: 3,
  },
  {
    id: 'ex-1-2-4',
    prompt: 'Did you ____ how angry Director Vale was?',
    promptDe: 'Hast du ____, wie verärgert Direktor Vale war?',
    acceptedAnswers: ['notice'],
    feedback: fb('Yes. To notice is to see something and register it.', 'The missing word is "notice".'),
    points: 3,
  },
  {
    id: 'ex-1-2-5',
    prompt: 'At the ____ of the day, Director Vale holds a little speech.',
    promptDe: 'Am ____ des Tages hält Direktor Vale eine kleine Rede.',
    acceptedAnswers: ['beginning'],
    feedback: fb('Right. The beginning of the day.', 'The missing word is "beginning".'),
    points: 3,
  },
]

// ─── Competition Day scene ───────────────────────────────────────────────────

const sceneQuestions: ExerciseItem[] = [
  {
    id: 'ex-2-1-1',
    prompt: 'How can a floor collect points?',
    options: [
      'by competing as a team against the other floors',
      'by watching every competition to the end',
      'by choosing the hardest discipline',
      'by helping the judges count',
    ],
    acceptedAnswers: ['by competing as a team against the other floors'],
    feedback: fb('Exactly. Every floor competes as a team.', 'A floor collects points by competing as a team against the other floors.'),
    points: 4,
  },
  {
    id: 'ex-2-1-2',
    prompt: 'Why is Zara looking forward to the running race?',
    options: [
      'she used to run trails in the mountains at home',
      'she has never run a race before',
      'she wants to beat Adrian',
      'the judges picked her for it',
    ],
    acceptedAnswers: ['she used to run trails in the mountains at home'],
    feedback: fb('Right. She ran mountain trails near her home town.', 'Zara used to run trails through the mountains near her home town.'),
    points: 4,
  },
  {
    id: 'ex-2-1-3',
    prompt: 'Which two disciplines does Adrian choose?',
    options: [
      'running and climbing',
      'climbing and drawing',
      'running and theatre',
      'drawing and theatre',
    ],
    acceptedAnswers: ['running and climbing'],
    feedback: fb('Correct. He follows Zara into the race, then adds climbing.', 'Adrian chooses running and climbing.'),
    points: 4,
  },
  {
    id: 'ex-2-1-bonus',
    prompt: 'Bonus: Which discipline is clearly not for Adrian?',
    options: ['theatre', 'climbing', 'running', 'drawing'],
    acceptedAnswers: ['theatre'],
    feedback: fb('Yes. "Theatre play is not his thing, that is clear."', 'Theatre is the one he rules out straight away.'),
    points: 3,
    isBonus: true,
  },
]

// ─── Pack B — Talent and Nerves ──────────────────────────────────────────────

const packBFlashcards: ExerciseItem[] = [
  {
    id: 'ex-3-1-1',
    prompt: 'meaning',
    sentence: 'Zara asks Adrian the **meaning** of the new word.',
    acceptedAnswers: ['Bedeutung', 'Sinn'],
    feedback: fb('Yes. "Meaning" means Bedeutung.', '"Meaning" means Bedeutung.'),
    points: 1,
  },
  {
    id: 'ex-3-1-2',
    prompt: 'confident',
    sentence: 'Wren feels **confident** before the first race.',
    acceptedAnswers: ['selbstbewusst', 'selbstsicher', 'zuversichtlich'],
    feedback: fb('Correct. "Confident" means selbstbewusst.', '"Confident" means selbstbewusst or zuversichtlich.'),
    points: 1,
  },
  {
    id: 'ex-3-1-3',
    prompt: 'to feel',
    sentence: 'Adrian starts **to feel** better after breakfast.',
    acceptedAnswers: ['fühlen', 'fuehlen', 'sich fühlen', 'sich fuehlen'],
    feedback: fb('Good. "To feel" means fühlen.', '"To feel" means fühlen.'),
    points: 1,
  },
  {
    id: 'ex-3-1-4',
    prompt: 'to be nervous',
    sentence: 'It is normal **to be nervous** before a competition.',
    acceptedAnswers: ['nervös sein', 'nervoes sein', 'nervös', 'nervoes', 'aufgeregt sein'],
    feedback: fb('Yes. "To be nervous" means nervös sein.', '"To be nervous" means nervös sein.'),
    points: 1,
  },
  {
    id: 'ex-3-1-5',
    prompt: 'to look for',
    sentence: 'The twins **look for** their running shoes.',
    acceptedAnswers: ['suchen', 'nach etwas suchen', 'nach etwas sehen', 'sehen nach'],
    feedback: fb('Exactly. "To look for" means suchen.', '"To look for" means suchen.'),
    points: 1,
  },
  {
    id: 'ex-3-1-6',
    prompt: 'to be good at',
    sentence: 'Zara wants **to be good at** running.',
    acceptedAnswers: ['gut sein in', 'gut können', 'gut koennen', 'gut sein'],
    feedback: fb('Right. "To be good at" means gut sein in.', '"To be good at" means gut sein in etwas.'),
    points: 1,
  },
  {
    id: 'ex-3-1-7',
    prompt: 'trail run',
    sentence: 'The first event is a long **trail run** in the forest.',
    acceptedAnswers: ['Trailrun', 'Geländelauf', 'Gelaendelauf', 'Waldlauf', 'Trail'],
    feedback: fb('Yes. A trail run is a Geländelauf.', 'A "trail run" is a Geländelauf — running on paths, not on a track.'),
    points: 1,
  },
  {
    id: 'ex-3-1-8',
    prompt: 'to pick',
    sentence: 'The coach has **to pick** four runners for the team.',
    acceptedAnswers: ['auswählen', 'auswaehlen', 'aussuchen', 'wählen', 'waehlen'],
    feedback: fb('Correct. "To pick" means auswählen.', '"To pick" means auswählen or aussuchen.'),
    points: 1,
  },
  {
    id: 'ex-3-1-9',
    prompt: 'talent',
    sentence: 'Wesley has a real **talent** for swimming.',
    acceptedAnswers: ['Talent', 'Begabung'],
    feedback: fb('Yes. "Talent" means Talent or Begabung.', '"Talent" means Talent or Begabung.'),
    points: 1,
  },
  {
    id: 'ex-3-1-10',
    prompt: 'race',
    sentence: 'Adrian wins the short **race** by one step.',
    acceptedAnswers: ['Rennen', 'Wettrennen', 'Lauf', 'Wettlauf'],
    feedback: fb('Good. "Race" means Rennen.', '"Race" means Rennen or Lauf.'),
    points: 1,
  },
]

const packBQuestions: ExerciseItem[] = [
  {
    id: 'ex-3-2-1',
    prompt: 'Zara stands at the start and smiles. She is …',
    options: ['confident', 'nervous', 'surprised', 'tired'],
    acceptedAnswers: ['confident'],
    feedback: fb('Yes. She knows she can run.', 'Someone who is sure of themselves is "confident".'),
    points: 3,
  },
  {
    id: 'ex-3-2-2',
    prompt: 'Adrian cannot find his shoes. He is …',
    options: ['looking for them', 'picking them', 'noticing them', 'entering them'],
    acceptedAnswers: ['looking for them'],
    feedback: fb('Correct. To search is to look for something.', 'When you search for something, you "look for" it.'),
    points: 3,
  },
  {
    id: 'ex-3-2-3',
    prompt: 'Which one is a race on mountain paths, not on a track?',
    options: ['a trail run', 'a climbing wall', 'a drawing class', 'a theatre play'],
    acceptedAnswers: ['a trail run'],
    feedback: fb('Right. That is exactly what Zara used to do.', 'A "trail run" is a race on paths and trails.'),
    points: 3,
  },
  {
    id: 'ex-3-2-4',
    prompt: 'Adrian has to choose disciplines for the competition. He has to …',
    options: ['pick them', 'feel them', 'meet them', 'notice them'],
    acceptedAnswers: ['pick them'],
    feedback: fb('Yes. To choose is to pick.', 'To choose something is to "pick" it.'),
    points: 3,
  },
  {
    id: 'ex-3-2-5',
    prompt: 'Before the race Adrian cannot stand still. He is …',
    options: ['nervous', 'confident', 'proud', 'bored'],
    acceptedAnswers: ['nervous'],
    feedback: fb('Exactly. Nervous before the start.', 'Someone who cannot stand still before a race is "nervous".'),
    points: 3,
  },
  {
    id: 'ex-3-2-6',
    prompt: 'Zara runs faster than everyone. She is really …',
    options: ['good at running', 'looking for running', 'picking running', 'feeling running'],
    acceptedAnswers: ['good at running'],
    feedback: fb('Right — "good at" plus the activity.', 'We say you are "good at" something.'),
    points: 3,
  },
]

// ─── Grammar — questions that end with a preposition ─────────────────────────

const grammarPrepositions: ExerciseItem[] = [
  {
    id: 'ex-4-1-1',
    prompt: 'What are you looking ___?',
    promptDe: 'Wonach suchst du?',
    options: ['for', 'to', 'about'],
    acceptedAnswers: ['for'],
    feedback: fb('Yes. "Look for" belongs together, so the question ends in "for".', 'The verb is "look for", so the question ends in "for".'),
    points: 3,
  },
  {
    id: 'ex-4-1-2',
    prompt: 'Who did you talk ___?',
    promptDe: 'Mit wem hast du gesprochen?',
    options: ['to', 'about', 'for'],
    acceptedAnswers: ['to'],
    feedback: fb('Correct. You talk TO a person — "about" is for a topic.', 'You talk TO a person. "What did you talk about?" asks for the topic instead.'),
    points: 3,
  },
  {
    id: 'ex-4-1-3',
    prompt: 'What is Zara good ___?',
    promptDe: 'Worin ist Zara gut?',
    options: ['at', 'in', 'for'],
    acceptedAnswers: ['at'],
    feedback: fb('Yes. "Good at" — German says "gut in", English says "good at".', 'English uses "good at", even though German says "gut in".'),
    points: 3,
  },
  {
    id: 'ex-4-1-4',
    prompt: 'Who are you waiting ___?',
    promptDe: 'Auf wen wartest du?',
    options: ['for', 'to', 'at'],
    acceptedAnswers: ['for'],
    feedback: fb('Right. "Wait for" — and "for" goes to the end.', 'The verb is "wait for", so the question ends in "for".'),
    points: 3,
  },
  {
    id: 'ex-4-1-5',
    prompt: 'What are you most nervous ___?',
    promptDe: 'Wovor bist du am nervösesten?',
    options: ['about', 'for', 'to'],
    acceptedAnswers: ['about'],
    feedback: fb('Yes. "Nervous about" something.', 'We are "nervous about" something.'),
    points: 3,
  },
  {
    id: 'ex-4-1-6',
    prompt: 'Which floor are you running ___?',
    promptDe: 'Für welchen Stock läufst du?',
    options: ['for', 'with', 'about'],
    acceptedAnswers: ['for'],
    feedback: fb('Correct. You run FOR your team.', 'You compete "for" your floor, your team or your school.'),
    points: 3,
  },
]

const grammarSentences: ExerciseItem[] = [
  {
    id: 'ex-4-2-1',
    prompt: 'What / are / you / looking / for',
    promptDe: 'Wonach suchst du?',
    tiles: ['for', 'What', 'looking', 'are', 'you', 'do'],
    correctOrder: ['What', 'are', 'you', 'looking', 'for'],
    acceptedAnswers: ['What are you looking for'],
    feedback: fb('"What are you looking for" — the preposition lands at the end.', 'The little word "for" stays at the end of the question.'),
    points: 3,
  },
  {
    id: 'ex-4-2-2',
    prompt: 'Who / did / you / talk / to',
    promptDe: 'Mit wem hast du gesprochen?',
    tiles: ['talk', 'to', 'Who', 'you', 'did', 'tomorrow'],
    correctOrder: ['Who', 'did', 'you', 'talk', 'to'],
    acceptedAnswers: ['Who did you talk to'],
    feedback: fb('Exactly. German puts it first, English puts it last.', '"Who" opens it, and "to" stays at the end.'),
    points: 3,
  },
  {
    id: 'ex-4-2-3',
    prompt: 'What / is / Adrian / good / at',
    promptDe: 'Worin ist Adrian gut?',
    tiles: ['good', 'at', 'What', 'Adrian', 'is', 'sports', 'nothing'],
    correctOrder: ['What', 'is', 'Adrian', 'good', 'at'],
    acceptedAnswers: ['What is Adrian good at'],
    feedback: fb('Yes. "Good at" stays together, at the end.', '"At" belongs at the end, after "good".'),
    points: 3,
  },
  {
    id: 'ex-4-2-4',
    prompt: 'What / are / you / nervous / about',
    promptDe: 'Wovor bist du nervös?',
    tiles: ['nervous', 'What', 'about', 'are', 'you', 'can'],
    correctOrder: ['What', 'are', 'you', 'nervous', 'about'],
    acceptedAnswers: ['What are you nervous about'],
    feedback: fb('Right. "Nervous about" — and "about" goes last.', '"About" goes last, after "nervous".'),
    points: 3,
  },
]

// ─── Pack C — Results and Fair Play ──────────────────────────────────────────

const packCFlashcards: ExerciseItem[] = [
  {
    id: 'ex-5-1-1',
    prompt: 'judge',
    sentence: 'The **judge** writes down every time.',
    acceptedAnswers: ['Schiedsrichter', 'Kampfrichter', 'Juror', 'Jury', 'Richter'],
    feedback: fb('Yes. At a competition a judge is a Kampfrichter or Juror.', '"Judge" means Kampfrichter, Schiedsrichter or Juror.'),
    points: 1,
  },
  {
    id: 'ex-5-1-2',
    prompt: 'upset',
    sentence: 'Wren is **upset** about the result.',
    acceptedAnswers: ['verärgert', 'veraergert', 'aufgebracht', 'sauer', 'wütend', 'wuetend'],
    feedback: fb('Correct. "Upset" means verärgert.', '"Upset" means verärgert or aufgebracht.'),
    points: 1,
  },
  {
    id: 'ex-5-1-3',
    prompt: 'to get tired',
    sentence: 'Adrian begins **to get tired** on the last hill.',
    acceptedAnswers: ['müde werden', 'muede werden', 'müde', 'muede', 'ermüden', 'ermueden'],
    feedback: fb('Yes. "To get tired" means müde werden.', '"To get tired" means müde werden.'),
    points: 1,
  },
  {
    id: 'ex-5-1-4',
    prompt: 'what a shame',
    sentence: '**What a shame** — the race starts in the rain.',
    acceptedAnswers: ['wie schade', 'schade', 'so ein Pech'],
    feedback: fb('Exactly. "What a shame!" means Wie schade!', '"What a shame!" means Wie schade!'),
    points: 1,
  },
  {
    id: 'ex-5-1-5',
    prompt: 'to be proud',
    sentence: 'Zara has a reason **to be proud** today.',
    acceptedAnswers: ['stolz sein', 'stolz'],
    feedback: fb('Good. "To be proud" means stolz sein.', '"To be proud" means stolz sein.'),
    points: 1,
  },
  {
    id: 'ex-5-1-6',
    prompt: 'to find out',
    sentence: 'They want **to find out** who won.',
    acceptedAnswers: ['herausfinden', 'rausfinden', 'erfahren'],
    feedback: fb('Yes. "To find out" means herausfinden.', '"To find out" means herausfinden.'),
    points: 1,
  },
  {
    id: 'ex-5-1-7',
    prompt: 'remaining',
    sentence: 'Only two **remaining** runners are on the track.',
    acceptedAnswers: ['übrig', 'uebrig', 'übrige', 'uebrige', 'verbleibend', 'restlich'],
    feedback: fb('Correct. "Remaining" means übrig.', '"Remaining" means übrig or verbleibend.'),
    points: 1,
  },
  {
    id: 'ex-5-1-8',
    prompt: 'to exclude',
    sentence: 'The judges decide **to exclude** the runner who cheats.',
    acceptedAnswers: ['ausschließen', 'ausschliessen', 'disqualifizieren'],
    feedback: fb('Yes. "To exclude" means ausschließen.', '"To exclude" means ausschließen.'),
    points: 1,
  },
  {
    id: 'ex-5-1-9',
    prompt: 'evening',
    sentence: 'In the **evening** everybody sits by the fire.',
    acceptedAnswers: ['Abend', 'der Abend'],
    feedback: fb('Good. "Evening" means Abend.', '"Evening" means Abend.'),
    points: 1,
  },
  {
    id: 'ex-5-1-10',
    prompt: 'to enjoy',
    sentence: 'Wesley wants **to enjoy** the last day.',
    acceptedAnswers: ['genießen', 'geniessen', 'sich freuen über', 'Spaß haben', 'Spass haben'],
    feedback: fb('Exactly. "To enjoy" means genießen.', '"To enjoy" means genießen.'),
    points: 1,
  },
]

const packCSpeedRound: ExerciseItem[] = [
  {
    id: 'ex-5-2-1',
    prompt: 'to be proud',
    promptDe: 'stolz sein',
    acceptedAnswers: ['to be proud', 'be proud', 'proud'],
    feedback: fb('Fast and right. "Stolz sein" = to be proud.', '"Stolz sein" means "to be proud".'),
    points: 1,
  },
  {
    id: 'ex-5-2-2',
    prompt: 'judge',
    promptDe: 'Kampfrichter',
    acceptedAnswers: ['judge'],
    feedback: fb('Yes. "Kampfrichter" = judge.', '"Kampfrichter" means "judge".'),
    points: 1,
  },
  {
    id: 'ex-5-2-3',
    prompt: 'evening',
    promptDe: 'Abend',
    acceptedAnswers: ['evening'],
    feedback: fb('Correct. "Abend" = evening.', '"Abend" means "evening".'),
    points: 1,
  },
  {
    id: 'ex-5-2-4',
    prompt: 'to enjoy',
    promptDe: 'genießen',
    acceptedAnswers: ['to enjoy', 'enjoy'],
    feedback: fb('Good. "Genießen" = to enjoy.', '"Genießen" means "to enjoy".'),
    points: 1,
  },
  {
    id: 'ex-5-2-5',
    prompt: 'upset',
    promptDe: 'verärgert',
    acceptedAnswers: ['upset', 'angry'],
    feedback: fb('Yes. "Verärgert" = upset.', '"Verärgert" means "upset".'),
    points: 1,
  },
  {
    id: 'ex-5-2-6',
    prompt: 'to find out',
    promptDe: 'herausfinden',
    acceptedAnswers: ['to find out', 'find out'],
    feedback: fb('Fast. "Herausfinden" = to find out.', '"Herausfinden" means "to find out".'),
    points: 1,
  },
]

// ─── Final Challenge ─────────────────────────────────────────────────────────

const finalGrammar: ExerciseItem[] = [
  {
    id: 'ex-6-1-1',
    prompt: 'Who is this map ___?',
    promptDe: 'Von wem ist diese Karte?',
    options: ['from', 'to', 'for'],
    acceptedAnswers: ['from'],
    feedback: fb('Yes. "Who is it from?" asks who sent it.', 'We ask "Who is this from?" — and "from" goes last.'),
    points: 3,
  },
  {
    id: 'ex-6-1-2',
    prompt: 'What was the second floor excluded ___?',
    promptDe: 'Wovon wurde der zweite Stock ausgeschlossen?',
    options: ['from', 'about', 'with'],
    acceptedAnswers: ['from'],
    feedback: fb('Correct. Excluded FROM the competition.', 'You are excluded "from" something.'),
    points: 3,
  },
  {
    id: 'ex-6-1-3',
    prompt: 'Who did Adrian run ___?',
    promptDe: 'Mit wem ist Adrian gelaufen?',
    options: ['with', 'for', 'about'],
    acceptedAnswers: ['with'],
    feedback: fb('Yes. He ran WITH Zara.', 'You run "with" another person.'),
    points: 3,
  },
  {
    id: 'ex-6-1-4',
    prompt: 'What are the judges upset ___?',
    promptDe: 'Worüber sind die Kampfrichter verärgert?',
    options: ['about', 'for', 'at'],
    acceptedAnswers: ['about'],
    feedback: fb('Right. Upset ABOUT something.', 'We are "upset about" something.'),
    points: 3,
  },
  {
    id: 'ex-6-1-5',
    prompt: 'What is Adrian waiting ___?',
    promptDe: 'Worauf wartet Adrian?',
    options: ['for', 'to', 'about'],
    acceptedAnswers: ['for'],
    feedback: fb('Yes. "Wait for" — the preposition ends the question.', 'The verb is "wait for", so the question ends in "for".'),
    points: 3,
  },
]

const finalVocabulary: ExerciseItem[] = [
  {
    id: 'ex-6-2-1',
    prompt: 'competition',
    promptDe: 'Wettbewerb',
    acceptedAnswers: ['competition'],
    feedback: fb('Yes. "Wettbewerb" = competition.', '"Wettbewerb" means "competition".'),
    points: 1,
  },
  {
    id: 'ex-6-2-2',
    prompt: 'race',
    promptDe: 'Rennen',
    acceptedAnswers: ['race'],
    feedback: fb('Correct. "Rennen" = race.', '"Rennen" means "race".'),
    points: 1,
  },
  {
    id: 'ex-6-2-3',
    prompt: 'talent',
    promptDe: 'Begabung',
    acceptedAnswers: ['talent'],
    feedback: fb('Good. "Begabung" = talent.', '"Begabung" means "talent".'),
    points: 1,
  },
  {
    id: 'ex-6-2-4',
    prompt: 'to be proud',
    promptDe: 'stolz sein',
    acceptedAnswers: ['to be proud', 'be proud', 'proud'],
    feedback: fb('Yes. "Stolz sein" = to be proud.', '"Stolz sein" means "to be proud".'),
    points: 1,
  },
  {
    id: 'ex-6-2-5',
    prompt: 'to exclude',
    promptDe: 'ausschließen',
    acceptedAnswers: ['to exclude', 'exclude'],
    feedback: fb('Exactly. "Ausschließen" = to exclude.', '"Ausschließen" means "to exclude".'),
    points: 1,
  },
]

const finalSentence: ExerciseItem[] = [
  {
    id: 'ex-6-3-1',
    prompt: 'Who / is / this / map / from',
    promptDe: 'Von wem ist diese Karte?',
    tiles: ['map', 'Who', 'from', 'this', 'is', 'Where', 'about'],
    correctOrder: ['Who', 'is', 'this', 'map', 'from'],
    acceptedAnswers: ['Who is this map from'],
    feedback: fb('"Who is this map from?" Good question. Adrian is wondering too.', 'You are asking about a person, so it starts with "Who" — and "from" stays at the end.'),
    points: 3,
  },
]

// ─── Mission ─────────────────────────────────────────────────────────────────

const mission3: Mission = {
  id: 'mission-3',
  title: 'Mission 3: Your First Competition',
  titleDe: 'Mission 3: Dein erster Wettbewerb',

  // ─── Phase beat lines ──────────────────────────────────────────────────────
  // Spoken on the card between two phases, in this mission's guide's voice.
  // English only, speaker named.
  beatLines: {
    speaker: 'Vivienne',
    perfect: 'Every answer correct. I have nothing to correct.',
    good: 'Mostly correct. Acceptable — for now.',
    weak: 'That phase was a struggle. The next one starts clean.',
    nothing: 'Nothing to mark here. Carry on.',
  },
  complete: {
    stamp: 'Your First Competition',
    stampDe: 'Dein erster Wettbewerb',
    maxPoints: 134,
    bonusPoints: 3,
    learningSummary: [
      { en: '30 new English words: competition day, talent and nerves, results and fair play', de: '30 neue englische Wörter: Wettkampftag, Talent und Nerven, Ergebnisse und Fairplay' },
      { en: 'Questions that end with a preposition: "What are you looking for?"', de: 'Fragen, die mit einer Präposition enden: "What are you looking for?"' },
      { en: 'Why German puts the preposition first and English puts it last', de: 'Warum Deutsch die Präposition vorne hat und Englisch hinten' },
      { en: 'You ran your first race for your floor', de: 'Du bist dein erstes Rennen für deinen Stock gelaufen' },
    ],
    nextMissionTeaser: {
      en: 'Where does the map guide you to? Find out!',
      de: 'Wohin führt dich die Karte? Finde es heraus!',
    },
    scoreTableRows: [
      { label: 'Pack A — Flashcards', maxPoints: 10 },
      { label: 'Pack A — Fill the gap', maxPoints: 15 },
      { label: 'Competition Day — Comprehension', maxPoints: 12 },
      { label: 'Competition Day — Bonus question', maxPoints: 3, isBonus: true },
      { label: 'Pack B — Flashcards', maxPoints: 10 },
      { label: 'Pack B — What does it mean?', maxPoints: 18 },
      { label: 'Grammar — Choose the preposition', maxPoints: 18 },
      { label: 'Grammar — Build the question', maxPoints: 12 },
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
            'The next morning, just after breakfast, every scholar is called to the school hall.\n' +
            'Adrian turns a corner too fast and walks straight into Vivienne.\n\n' +
            '"Careful," she says, without moving.\n' +
            '"What is happening? Why is everybody going to the hall?"\n' +
            '"Today is the first competition of the year. Everyone shows what they are good at."\n' +
            'She counts on her fingers.\n' +
            '"Sport — running, jumping, climbing. Art — painting and drawing. And theatre, for the brave."\n\n' +
            'She looks at him.\n' +
            '"So. What have you been practising?"',
          textDe:
            'Am nächsten Morgen, gleich nach dem Frühstück, werden alle Schüler in die Aula gerufen.\n' +
            'Adrian biegt zu schnell um eine Ecke und läuft direkt in Vivienne hinein.\n\n' +
            '"Vorsicht", sagt sie, ohne sich zu bewegen.\n' +
            '"Was ist los? Warum gehen alle in die Aula?"\n' +
            '"Heute ist der erste Wettbewerb des Jahres. Alle zeigen, worin sie gut sind."\n' +
            'Sie zählt an den Fingern ab.\n' +
            '"Sport — Laufen, Springen, Klettern. Kunst — Malen und Zeichnen. Und Theater, für die Mutigen."\n\n' +
            'Sie sieht ihn an.\n' +
            '"Also. Was hast du geübt?"',
          character: 'Vivienne',
          isSpeech: true,
          proceedLabel: "Let's find out",
          proceedLabelDe: 'Finden wir es heraus',
        },
      ],
    },
    {
      id: 'phase-1',
      title: 'Vocabulary Pack A: Competition Day',
      segments: [
        {
          kind: 'story',
          text:
            '"Before you pick your competition," Vivienne says, "learn the words."\n\n' +
            'Vocabulary Pack A: Competition Day.',
          textDe:
            '"Bevor du deinen Wettbewerb auswählst", sagt Vivienne, "lern die Wörter."\n\n' +
            'Vokabel-Pack A: Wettkampftag.',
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
            theme: "Competition Day",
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
            theme: "Competition Day",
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
      title: 'Competition Day',
      segments: [
        {
          kind: 'story',
          text:
            'The hall is full. Read what happens — or press Listen and hear it.\n\n' +
            'COMPETITION DAY\n\n' +
            'Director Magnus Vale steps onto the stage and the hall goes quiet.\n' +
            '"Today is a day of talents," he says. "Every floor competes as a team. Every floor can collect points."\n\n' +
            'Someone appears next to Adrian without a sound. Zara.\n' +
            '"I cannot wait for the running race," she says. "At home I ran trails through the mountains. Every weekend."\n\n' +
            'Adrian is still not sure. He is good at sport, he loves running and climbing — but he enjoys drawing too.\n' +
            'Theatre is not his thing. That much is clear.\n\n' +
            'He looks at Zara. She looks completely confident.\n\n' +
            '"Running," says Adrian. "I will join Zara in the running. And climbing as my second discipline."\n' +
            'Zara grins. "Then try to keep up."\n\n' +
            'Behind them, a boy writes his name on the theatre list, reads the list again, and crosses it out.',
          textDe:
            'Die Aula ist voll. Lies, was passiert.\n\n' +
            'WETTKAMPFTAG\n\n' +
            'Direktor Magnus Vale tritt auf die Bühne, und die Aula wird still.\n' +
            '"Heute ist ein Tag der Talente", sagt er. "Jeder Stock tritt als Team an. Jeder Stock kann Punkte sammeln."\n\n' +
            'Neben Adrian taucht jemand lautlos auf. Zara.\n' +
            '"Ich kann das Rennen kaum erwarten", sagt sie. "Zu Hause bin ich Trails durch die Berge gelaufen. Jedes Wochenende."\n\n' +
            'Adrian ist sich immer noch unsicher. Er ist gut im Sport, er liebt Laufen und Klettern — aber er zeichnet auch gern.\n' +
            'Theater ist nicht sein Ding. So viel ist klar.\n\n' +
            'Er sieht Zara an. Sie wirkt vollkommen selbstbewusst.\n\n' +
            '"Laufen", sagt Adrian. "Ich mache beim Laufen mit Zara mit. Und Klettern als zweite Disziplin."\n' +
            'Zara grinst. "Dann versuch mitzuhalten."\n\n' +
            'Hinter ihnen schreibt ein Junge seinen Namen auf die Theaterliste, liest die Liste noch einmal und streicht ihn wieder durch.',
          proceedLabel: "I've read the scene",
          proceedLabelDe: 'Ich habe die Szene gelesen',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-2-1',
            label: 'Competition Day — Comprehension',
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
      title: 'Vocabulary Pack B: Talent and Nerves',
      segments: [
        {
          kind: 'story',
          text:
            'Adrian waits at the start line. He is a bit nervous before the race.\n\n' +
            'Vocabulary Pack B: Talent and Nerves.',
          textDe:
            'Adrian wartet an der Startlinie. Er ist etwas nervös vor dem Rennen.\n\n' +
            'Vokabel-Pack B: Talent und Nerven.',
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
            theme: "Talent and Nerves",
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
            theme: "Talent and Nerves",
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
      title: 'Grammar: Questions with Prepositions',
      segments: [
        {
          kind: 'story',
          text:
            'After the race and the climbing competition, Vivienne finds Adrian sitting on a bench.\n' +
            '"You are waiting for something," she says.\n' +
            '"The climbing results."\n' +
            '"Wrong. You are waiting FOR the results. In English the little word goes at the end. Listen."',
          textDe:
            'Nach dem Rennen und dem Kletterwettkampf findet Vivienne Adrian auf einer Bank sitzend.\n' +
            '"Du wartest auf etwas", sagt sie.\n' +
            '"Auf die Kletterergebnisse."\n' +
            '"Falsch. Du wartest FOR the results. Im Englischen steht das kleine Wort am Ende. Hör zu."',
          character: 'Vivienne',
          isSpeech: true,
          proceedLabel: 'Grammar time',
          proceedLabelDe: 'Zeit für Grammatik',
        },
        {
          kind: 'grammar',
          introText: 'Some verbs carry a small word with them: look for, wait for, talk to, think about. In a question, that small word goes to the END.',
          introTextDe: 'Manche Verben tragen ein kleines Wort mit sich: look for, wait for, talk to, think about. In einer Frage steht dieses Wort am ENDE.',
          explain: {
            ruleSummary:
              'The preposition belongs to the verb, and in a question it stays at the end:\n\n' +
              'look for → What are you looking for?\n' +
              'wait for → Who are you waiting for?\n' +
              'talk to → Who did you talk to?\n' +
              'be good at → What is she good at?\n\n' +
              'German glues the word to the front instead: Wonach? Worauf? Worüber?\n' +
              'English never does that. The small word waits at the end.',
            ruleSummaryDe:
              'Die Präposition gehört zum Verb und bleibt in der Frage am Ende:\n\n' +
              'look for → What are you looking for?\n' +
              'wait for → Who are you waiting for?\n' +
              'talk to → Who did you talk to?\n' +
              'be good at → What is she good at?\n\n' +
              'Deutsch packt das Wort stattdessen nach vorne: Wonach? Worauf? Worüber?\n' +
              'Englisch macht das nie. Das kleine Wort wartet am Ende.',
            examples: [
              { en: 'What are you looking for?', de: 'Wonach suchst du?' },
              { en: 'Who are you waiting for?', de: 'Auf wen wartest du?' },
              { en: 'What did Ryan talk about?', de: 'Worüber hat Ryan gesprochen?' },
              { en: 'Who are you writing to?', de: 'Wem schreibst du?' },
              { en: 'What is Zara good at?', de: 'Worin ist Zara gut?' },
              { en: 'Which floor are you running for?', de: 'Für welchen Stock läufst du?' },
            ],
          },
          proceedLabel: 'Start grammar',
          proceedLabelDe: 'Grammatik starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-1',
            label: 'Grammar — Choose the preposition',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Prepositions in questions",
            instruction: 'Choose the word that ends the question.',
            instructionDe: 'Wähle das Wort, das die Frage beendet.',
            items: grammarPrepositions,
            maxPoints: sumPoints(grammarPrepositions),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-2',
            label: 'Grammar — Build the question',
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
      title: 'Vocabulary Pack C: Results and Fair Play',
      segments: [
        {
          kind: 'story',
          text:
            'Late in the afternoon the judges call the floors together. Something has happened.\n\n' +
            'Vocabulary Pack C: Results and Fair Play.',
          textDe:
            'Am späten Nachmittag rufen die Kampfrichter die Stockwerke zusammen. Etwas ist passiert.\n\n' +
            'Vokabel-Pack C: Ergebnisse und Fairplay.',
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
            theme: "Results and Fair Play",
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
            theme: "Results and Fair Play",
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
            'The last results go up on the board in the hall.\n' +
            "Adrian's floor is first in the running race, third in climbing, fourth in art.\n\n" +
            'Then one of the judges takes the board down again.\n\n' +
            'A team from the second floor wrote down a time that nobody ran. The judges find out at six o\'clock.\n' +
            'They do not say it in front of the hall. They take that team into the small room behind the stage and they close the door.\n\n' +
            '"What a shame," says Zara, next to him. "They were fast enough anyway."\n' +
            'Adrian watches the door. "Are they in trouble?"\n\n' +
            '"They are excluded from the competition," says Vivienne, who is suddenly there. "Not from the Academy."\n' +
            'She closes her notebook. "The judges are upset about the time and that they did not play fairly. But they are coming to the barbecue."\n\n' +
            'In the evening the remaining teams eat together in the courtyard — the second floor too, and they enjoy it more than anybody.\n\n' +
            'Adrian is proud of his floor, and so tired that he cannot taste the food.',
          textDe:
            'Die letzten Ergebnisse kommen in der Aula an die Tafel.\n' +
            'Adrians Stock ist Erster im Rennen, Dritter im Klettern, Vierter in Kunst.\n\n' +
            'Dann nimmt einer der Kampfrichter die Tafel wieder ab.\n\n' +
            'Ein Team aus dem zweiten Stock hat eine Zeit aufgeschrieben, die niemand gelaufen ist. Die Kampfrichter finden es um sechs Uhr heraus.\n' +
            'Sie sagen es nicht vor der ganzen Aula. Sie nehmen das Team in den kleinen Raum hinter der Bühne und machen die Tür zu.\n\n' +
            '"Wie schade", sagt Zara neben ihm. "Die waren sowieso schnell genug."\n' +
            'Adrian schaut auf die Tür. "Bekommen die Ärger?"\n\n' +
            '"Sie sind vom Wettbewerb ausgeschlossen", sagt Vivienne, die plötzlich da ist. "Nicht von der Akademie."\n' +
            'Sie schließt ihr Notizbuch. "Die Kampfrichter sind verärgert über die Zeit und darüber, dass sie nicht fair gespielt haben. Aber sie kommen zum Barbecue."\n\n' +
            'Am Abend essen die übrigen Teams zusammen im Hof — der zweite Stock auch, und sie genießen es mehr als alle anderen.\n\n' +
            'Adrian ist stolz auf seinen Stock und so müde, dass er das Essen nicht schmeckt.',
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
            theme: "Prepositions in questions",
            instruction: 'Choose the word that ends the question.',
            instructionDe: 'Wähle das Wort, das die Frage beendet.',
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
            label: 'Final Challenge — The last question',
            type: 'sentence-builder',
            category: 'grammar',
            theme: "Word order",
            instruction: 'Build the question Adrian is asking himself.',
            instructionDe: 'Baue die Frage, die Adrian sich stellt.',
            items: finalSentence,
            maxPoints: sumPoints(finalSentence),
          },
        },
        {
          kind: 'story',
          text:
            'On the way back to his room, Director Magnus Vale falls into step beside him.\n' +
            '"A good race," he says. "Congratulations."\n\n' +
            'Then he pulls a folded piece of paper from his jacket and holds it out.\n' +
            '"I wonder if this is of interest to you."\n\n' +
            'He turns and walks away without waiting for an answer.\n' +
            'Adrian unfolds the paper under the corridor light.\n\n' +
            'It is an old map.',
          textDe:
            'Auf dem Weg zurück zu seinem Zimmer geht Direktor Magnus Vale neben ihm her.\n' +
            '"Ein gutes Rennen", sagt er. "Glückwunsch."\n\n' +
            'Dann zieht er ein gefaltetes Stück Papier aus der Jacke und hält es ihm hin.\n' +
            '"Ich frage mich, ob das für dich interessant ist."\n\n' +
            'Er dreht sich um und geht, ohne eine Antwort abzuwarten.\n' +
            'Adrian faltet das Papier im Flurlicht auseinander.\n\n' +
            'Es ist eine alte Karte.',
          proceedLabel: 'Mission complete',
          proceedLabelDe: 'Mission abgeschlossen',
        },
      ],
    },
  ],
}

export default mission3
