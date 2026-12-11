import type { ExerciseItem, Mission } from '../types/mission'

const fb = (correct: string, wrong: string) => ({ correct, wrong })

function sumPoints(items: ExerciseItem[]): number {
  return items
    .filter(item => !item.isBonus)
    .reduce((sum, item) => sum + item.points, 0)
}

const packAFlashcards: ExerciseItem[] = [
  {
    id: 'ex-1-1-1',
    prompt: 'must',
    acceptedAnswers: ['müssen', 'muessen'],
    feedback: fb('Right. "Must" means müssen.', '"Must" means müssen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-2',
    prompt: 'to be worth',
    acceptedAnswers: ['wert sein'],
    feedback: fb('Exactly. "To be worth" means wert sein.', '"To be worth" means wert sein.'),
    points: 1,
  },
  {
    id: 'ex-1-1-3',
    prompt: 'how many ... ?',
    acceptedAnswers: ['wie viele'],
    feedback: fb('Good. "How many ... ?" means wie viele ... ?', '"How many ... ?" means wie viele ... ?'),
    points: 1,
  },
  {
    id: 'ex-1-1-4',
    prompt: 'about',
    acceptedAnswers: ['ungefähr', 'ungefaehr', 'etwa', 'circa', 'über', 'ueber'],
    feedback: fb('Yes. Here "about" means ungefähr or etwa.', 'Here "about" means ungefähr or etwa.'),
    points: 1,
  },
  {
    id: 'ex-1-1-5',
    prompt: 'stuff',
    acceptedAnswers: ['Sachen', 'Zeug', 'das Zeug'],
    feedback: fb('Correct. "Stuff" means Sachen or Zeug.', '"Stuff" means Sachen or Zeug.'),
    points: 1,
  },
  {
    id: 'ex-1-1-6',
    prompt: 'not ... any',
    acceptedAnswers: ['kein', 'keine', 'keinen', 'kein/-e'],
    feedback: fb('Exactly. In many shopping sentences that becomes kein / keine / keinen.', 'Think of "not ... any" as kein / keine / keinen.'),
    points: 1,
  },
  {
    id: 'ex-1-1-7',
    prompt: 'a couple of',
    acceptedAnswers: ['ein paar'],
    feedback: fb('Yes. "A couple of" means ein paar.', '"A couple of" means ein paar.'),
    points: 1,
  },
  {
    id: 'ex-1-1-8',
    prompt: 'to ask for',
    acceptedAnswers: ['fragen nach', 'nach etwas fragen', 'bitten um'],
    feedback: fb('Good. "To ask for" means nach etwas fragen.', '"To ask for" means nach etwas fragen.'),
    points: 1,
  },
]

const packAFillGap: ExerciseItem[] = [
  {
    id: 'ex-1-2-1',
    // Without 'The school rule is clear', this cued nothing in either
    // language: will, wants to, can and should all fitted, so a sensible
    // answer was marked wrong. The sentence states the obligation outright,
    // and the obligation synonyms count.
    prompt: 'The school rule is clear: Adrian ____ buy a jacket before next Monday.',
    promptDe: 'Die Schulregel ist klar: Adrian ____ bis nächsten Montag eine Jacke kaufen.',
    acceptedAnswers: ['must', 'has to', 'needs to'],
    feedback: fb(
      'Yes. A rule is an obligation, so "must" fits perfectly here.',
      'The rule makes it an obligation, so the missing word is "must".',
    ),
    points: 3,
  },
  {
    id: 'ex-1-2-2',
    prompt: 'How ____ shirts do you need?',
    promptDe: 'Wie ____ Hemden brauchst du?',
    acceptedAnswers: ['many'],
    feedback: fb('"How many" asks for a number.', 'The missing word is "many".'),
    points: 3,
  },
  {
    id: 'ex-1-2-3',
    prompt: 'This coat is worth ____ twenty euros.',
    promptDe: 'Dieser Mantel ist ____ zwanzig Euro wert.',
    acceptedAnswers: ['about'],
    feedback: fb('Yes. "About twenty euros."', 'The missing word is "about".'),
    points: 3,
  },
  {
    id: 'ex-1-2-4',
    prompt: 'They do not have ____ time to waste.',
    promptDe: 'Sie haben nicht ____ Zeit zu verlieren.',
    acceptedAnswers: ['any'],
    feedback: fb('Correct. In negatives we often use "any".', 'The missing word is "any".'),
    points: 3,
  },
  {
    id: 'ex-1-2-5',
    prompt: 'They still need a ____ of school things.',
    promptDe: 'Sie brauchen noch ein ____ Schulsachen.',
    acceptedAnswers: ['couple'],
    feedback: fb('Right. "A couple of" means a small number.', 'The missing word is "couple".'),
    points: 3,
  },
]

const shopSceneQuestions: ExerciseItem[] = [
  {
    id: 'ex-2-1-1',
    prompt: 'Who does Adrian meet in the charity shop?',
    options: ['Vivienne', 'Zara', 'Director Magnus Vale', 'Ade'],
    acceptedAnswers: ['Vivienne'],
    feedback: fb('Exactly. Vivienne appears first.', 'He meets Vivienne in the charity shop.'),
    points: 4,
  },
  {
    id: 'ex-2-1-2',
    prompt: 'What does Vivienne tell Adrian not to spend money on?',
    options: ['things that are not worth it', 'a second coat for her', 'new phones', 'expensive sweets'],
    acceptedAnswers: ['things that are not worth it'],
    feedback: fb('Right. She hates wasting money on useless stuff.', 'Vivienne tells him not to spend money on things that are not worth it.'),
    points: 4,
  },
  {
    id: 'ex-2-1-3',
    prompt: 'What is Adrian still looking for?',
    options: ['a jacket for school', 'a football', 'a train ticket', 'a library key'],
    acceptedAnswers: ['a jacket for school'],
    feedback: fb('Correct. Adrian still needs a jacket.', 'He is still looking for a jacket for school.'),
    points: 4,
  },
  {
    id: 'ex-2-1-bonus',
    prompt: 'Bonus: What quality does Vivienne show in the shop?',
    options: ['she is observant and practical', 'she is loud and careless', 'she is sleepy', 'she is afraid of coats'],
    acceptedAnswers: ['she is observant and practical'],
    feedback: fb('Bonus point. Vivienne notices everything.', 'The best answer is: she is observant and practical.'),
    points: 3,
    isBonus: true,
  },
]

const packBFlashcards: ExerciseItem[] = [
  {
    id: 'ex-3-1-1',
    prompt: 'bargain',
    sentence: 'Two euros for a coat is a real **bargain**.',
    acceptedAnswers: ['Schnäppchen', 'schnaeppchen'],
    feedback: fb('Exactly. "Bargain" means Schnäppchen.', '"Bargain" means Schnäppchen.'),
    points: 1,
  },
  {
    id: 'ex-3-1-2',
    prompt: 'to spend',
    sentence: 'Adrian does not want **to spend** all his money.',
    acceptedAnswers: ['ausgeben'],
    feedback: fb('Good. "To spend" means ausgeben.', '"To spend" means ausgeben.'),
    points: 1,
  },
  {
    id: 'ex-3-1-3',
    prompt: 'charity shop',
    sentence: 'They look for clothes in a small **charity shop**.',
    acceptedAnswers: ['Secondhandladen', 'Second-Hand-Laden', 'Wohltätigkeitsladen', 'second hand laden'],
    feedback: fb('Yes. A charity shop is a second-hand shop for a good cause.', '"Charity shop" means a second-hand shop run for a good cause.'),
    points: 1,
  },
  {
    id: 'ex-3-1-4',
    prompt: 'jeans',
    sentence: 'Vivienne tries on a pair of blue **jeans**.',
    acceptedAnswers: ['Jeans', 'die Jeans'],
    feedback: fb('Correct. Jeans stays Jeans in German.', '"Jeans" is also Jeans in German.'),
    points: 1,
  },
  {
    id: 'ex-3-1-5',
    prompt: 'shirt',
    sentence: 'Adrian picks a white **shirt** for the party.',
    acceptedAnswers: ['Hemd', 'das Hemd'],
    feedback: fb('Right. "Shirt" means Hemd.', '"Shirt" means Hemd.'),
    points: 1,
  },
  {
    id: 'ex-3-1-6',
    prompt: 'shorts',
    sentence: 'It is warm, so Zara buys **shorts**.',
    acceptedAnswers: ['Shorts', 'die Shorts', 'kurze Hose'],
    feedback: fb('Exactly. "Shorts" means Shorts or kurze Hose.', '"Shorts" means Shorts or kurze Hose.'),
    points: 1,
  },
  {
    id: 'ex-3-1-7',
    prompt: 'jacket',
    sentence: 'He needs a warm **jacket** before next Monday.',
    acceptedAnswers: ['Jacke', 'die Jacke'],
    feedback: fb('Good. "Jacket" means Jacke.', '"Jacket" means Jacke.'),
    points: 1,
  },
  {
    id: 'ex-3-1-8',
    prompt: 'coat',
    sentence: 'The long black **coat** costs only two euros.',
    acceptedAnswers: ['Mantel', 'der Mantel'],
    feedback: fb('Right. "Coat" means Mantel.', '"Coat" means Mantel.'),
    points: 1,
  },
  {
    id: 'ex-3-1-9',
    prompt: 'skirt',
    sentence: 'Vivienne finds a red **skirt** on the shelf.',
    acceptedAnswers: ['Rock', 'der Rock'],
    feedback: fb('Correct. "Skirt" means Rock.', '"Skirt" means Rock.'),
    points: 1,
  },
  {
    id: 'ex-3-1-10',
    prompt: 'everything',
    sentence: 'Vivienne checks **everything** before they pay.',
    acceptedAnswers: ['alles'],
    feedback: fb('Yes. "Everything" means alles.', '"Everything" means alles.'),
    points: 1,
  },
]

const packBQuestions: ExerciseItem[] = [
  {
    id: 'ex-3-2-1',
    prompt: 'What do we call a very cheap deal?',
    options: ['a bargain', 'a jacket', 'a charity shop', 'a skirt'],
    acceptedAnswers: ['a bargain'],
    feedback: fb('Exactly. A cheap, good deal is a bargain.', 'The correct answer is "a bargain".'),
    points: 3,
  },
  {
    id: 'ex-3-2-2',
    prompt: 'Where do Adrian and Vivienne shop?',
    options: ['in a charity shop', 'in the library', 'in a museum', 'at the train station'],
    acceptedAnswers: ['in a charity shop'],
    feedback: fb('Right. They are in a charity shop.', 'They shop in a charity shop.'),
    points: 3,
  },
  {
    id: 'ex-3-2-3',
    prompt: 'Which word means "use money to buy things"?',
    options: ['to spend', 'to ask for', 'to whisper', 'to hide'],
    acceptedAnswers: ['to spend'],
    feedback: fb('Correct. "To spend" means to use money.', 'The correct answer is "to spend".'),
    points: 3,
  },
  {
    id: 'ex-3-2-4',
    prompt: 'What does Vivienne check before they go to the desk?',
    options: ['everything', 'nobody', 'midnight', 'homework'],
    acceptedAnswers: ['everything'],
    feedback: fb('Exactly. Vivienne checks everything.', 'Vivienne checks everything before they pay.'),
    points: 3,
  },
  {
    id: 'ex-3-2-5',
    prompt: 'Which item would fit over a shirt on a cool day?',
    options: ['a jacket', 'shorts', 'a skirt', 'jeans'],
    acceptedAnswers: ['a jacket'],
    feedback: fb('Right. A jacket fits over a shirt.', 'The best answer is "a jacket".'),
    points: 3,
  },
]

const packCFlashcards: ExerciseItem[] = [
  {
    id: 'ex-4-1-1',
    prompt: 'something',
    sentence: 'I need **something** for my school bag.',
    acceptedAnswers: ['etwas'],
    feedback: fb('Correct. "Something" means etwas.', '"Something" means etwas.'),
    points: 1,
  },
  {
    id: 'ex-4-1-2',
    prompt: 'anything',
    sentence: 'Is there **anything** cheaper in this shop?',
    acceptedAnswers: ['irgendetwas', 'etwas'],
    feedback: fb('Good. "Anything" often means irgendetwas.', '"Anything" means irgendetwas.'),
    points: 1,
  },
  {
    id: 'ex-4-1-3',
    prompt: 'nothing',
    sentence: 'There is **nothing** useful in that box.',
    acceptedAnswers: ['nichts'],
    feedback: fb('Exactly. "Nothing" means nichts.', '"Nothing" means nichts.'),
    points: 1,
  },
  {
    id: 'ex-4-1-4',
    prompt: 'somebody',
    sentence: '**Somebody** is waiting at the desk.',
    acceptedAnswers: ['jemand'],
    feedback: fb('Right. "Somebody" means jemand.', '"Somebody" means jemand.'),
    points: 1,
  },
  {
    id: 'ex-4-1-5',
    prompt: 'anybody',
    sentence: 'Can **anybody** help us find the shoes?',
    acceptedAnswers: ['irgendjemand', 'jemand'],
    feedback: fb('Correct. "Anybody" often means irgendjemand.', '"Anybody" means irgendjemand.'),
    points: 1,
  },
  {
    id: 'ex-4-1-6',
    prompt: 'nobody',
    sentence: '**Nobody** knows the price of this coat.',
    acceptedAnswers: ['niemand'],
    feedback: fb('Exactly. "Nobody" means niemand.', '"Nobody" means niemand.'),
    points: 1,
  },
  {
    id: 'ex-4-1-7',
    prompt: 'everybody',
    sentence: '**Everybody** in the shop is friendly.',
    acceptedAnswers: ['alle', 'jeder'],
    feedback: fb('Yes. "Everybody" means alle or jeder.', '"Everybody" means alle or jeder.'),
    points: 1,
  },
  {
    id: 'ex-4-1-8',
    prompt: 'someone',
    sentence: '**Someone** left a hat on the chair.',
    acceptedAnswers: ['jemand'],
    feedback: fb('Good. "Someone" means jemand.', '"Someone" means jemand.'),
    points: 1,
  },
  {
    id: 'ex-4-1-9',
    prompt: 'anyone',
    sentence: 'Does **anyone** want to pay now?',
    acceptedAnswers: ['irgendjemand', 'jemand'],
    feedback: fb('Right. "Anyone" means irgendjemand.', '"Anyone" means irgendjemand.'),
    points: 1,
  },
  {
    id: 'ex-4-1-10',
    prompt: 'no one',
    sentence: "**No one** is in the shop at nine o'clock.",
    acceptedAnswers: ['niemand'],
    feedback: fb('Correct. "No one" means niemand.', '"No one" means niemand.'),
    points: 1,
  },
]

const packCSpeedRound: ExerciseItem[] = [
  {
    id: 'ex-4-2-1',
    prompt: 'something',
    promptDe: 'etwas',
    acceptedAnswers: ['something'],
    feedback: fb('Fast and right. "Etwas" = something.', '"Etwas" means "something".'),
    points: 1,
  },
  {
    id: 'ex-4-2-2',
    prompt: 'anything',
    promptDe: 'irgendetwas',
    acceptedAnswers: ['anything'],
    feedback: fb('Exactly. "Irgendetwas" = anything.', '"Irgendetwas" means "anything".'),
    points: 1,
  },
  {
    id: 'ex-4-2-3',
    prompt: 'nothing',
    promptDe: 'nichts',
    acceptedAnswers: ['nothing'],
    feedback: fb('Correct. "Nichts" = nothing.', '"Nichts" means "nothing".'),
    points: 1,
  },
  {
    id: 'ex-4-2-4',
    prompt: 'somebody',
    promptDe: 'jemand',
    acceptedAnswers: ['somebody', 'someone'],
    feedback: fb('Good. "Jemand" can be somebody or someone.', '"Jemand" can be somebody or someone.'),
    points: 1,
  },
  {
    id: 'ex-4-2-5',
    prompt: 'anybody',
    promptDe: 'irgendjemand',
    acceptedAnswers: ['anybody', 'anyone'],
    feedback: fb('Right. "Irgendjemand" can be anybody or anyone.', '"Irgendjemand" can be anybody or anyone.'),
    points: 1,
  },
  {
    id: 'ex-4-2-6',
    prompt: 'nobody',
    promptDe: 'niemand',
    acceptedAnswers: ['nobody', 'no one'],
    feedback: fb('Exactly. "Niemand" can be nobody or no one.', '"Niemand" can be nobody or no one.'),
    points: 1,
  },
]

const grammarThingChoices: ExerciseItem[] = [
  {
    id: 'ex-5-1-1',
    prompt: 'I need ___ for my school bag.',
    options: ['something', 'anything', 'nothing'],
    acceptedAnswers: ['something'],
    feedback: fb('Yes. In a normal positive statement we use "something".', 'Use "something" in a normal positive statement.'),
    points: 3,
  },
  {
    id: 'ex-5-1-2',
    prompt: 'Do you want ___ cheaper?',
    options: ['something', 'anything', 'nothing'],
    acceptedAnswers: ['anything'],
    feedback: fb('Correct. In questions we usually use "anything".', 'Use "anything" in questions.'),
    points: 3,
  },
  {
    id: 'ex-5-1-3',
    prompt: 'There is ___ useful on that shelf.',
    options: ['something', 'anything', 'nothing'],
    acceptedAnswers: ['nothing', 'something'],
    feedback: fb('Both work here. "Nothing" means zero things, "something" means one.', 'Either "nothing" or "something" fits — this positive statement takes both.'),
    points: 3,
  },
  {
    id: 'ex-5-1-4',
    prompt: 'Adrian does not buy ___ useless.',
    options: ['something', 'anything', 'nothing'],
    acceptedAnswers: ['anything'],
    feedback: fb('Right. In negatives we usually use "anything".', 'Use "anything" in negative sentences.'),
    points: 3,
  },
  {
    id: 'ex-5-1-5',
    prompt: 'Vivienne has ___ important to say.',
    options: ['something', 'anything', 'nothing'],
    acceptedAnswers: ['something', 'nothing'],
    feedback: fb('Both work here — she has something important to say, or nothing at all.', 'Either "something" or "nothing" fits this positive statement.'),
    points: 3,
  },
  {
    id: 'ex-5-1-6',
    prompt: 'Sorry, there is ___ in this box.',
    options: ['something', 'anything', 'nothing'],
    acceptedAnswers: ['nothing'],
    feedback: fb('Exactly. The box has nothing in it.', 'The correct choice is "nothing".'),
    points: 3,
  },
]

const grammarPeopleChoices: ExerciseItem[] = [
  {
    id: 'ex-5-2-1',
    prompt: '___ is waiting by the fitting room.',
    options: ['somebody', 'anybody', 'nobody', 'everybody'],
    acceptedAnswers: ['somebody'],
    feedback: fb('Right. In a positive statement we use "somebody".', 'Use "somebody" in this positive statement.'),
    points: 3,
  },
  {
    id: 'ex-5-2-2',
    prompt: 'Did ___ ask for Adrian?',
    options: ['somebody', 'anybody', 'nobody'],
    acceptedAnswers: ['anybody'],
    feedback: fb('Correct. Questions usually use "anybody".', 'Use "anybody" in this question.'),
    points: 3,
  },
  {
    id: 'ex-5-2-3',
    prompt: '___ wants to pay that much for old shorts.',
    options: ['somebody', 'anybody', 'nobody', 'everybody'],
    acceptedAnswers: ['nobody'],
    feedback: fb('Exactly. "Nobody" means zero people.', 'The correct choice is "nobody".'),
    points: 3,
  },
  {
    id: 'ex-5-2-4',
    prompt: '___ in the shop loves a bargain.',
    options: ['everybody', 'nobody', 'someone'],
    acceptedAnswers: ['everybody'],
    feedback: fb('Yes. "Everybody" means all people.', 'Use "everybody" for all people.'),
    points: 3,
  },
  {
    id: 'ex-5-2-5',
    prompt: 'Vivienne says ___ left a note in the pocket.',
    options: ['someone', 'anyone', 'no one'],
    acceptedAnswers: ['someone'],
    feedback: fb('Correct. In a positive statement we use "someone".', 'Use "someone" in this positive statement.'),
    points: 3,
  },
  {
    id: 'ex-5-2-6',
    prompt: '___ knows why Vivienne smiled.',
    options: ['someone', 'anyone', 'no one'],
    acceptedAnswers: ['no one'],
    feedback: fb('Exactly. "No one" means nobody.', 'The correct choice is "no one".'),
    points: 3,
  },
]

const grammarSentences: ExerciseItem[] = [
  {
    id: 'ex-5-3-1',
    prompt: 'Do / you / need / anything',
    promptDe: 'Brauchst du irgendetwas?',
    tiles: ['anything', 'Do', 'need', 'you', 'something', 'Does'],
    correctOrder: ['Do', 'you', 'need', 'anything'],
    acceptedAnswers: ['Do you need anything'],
    feedback: fb('"Do you need anything" is perfect.', 'A question takes "anything". "Something" belongs in a statement.'),
    points: 3,
  },
  {
    id: 'ex-5-3-2',
    prompt: 'Nobody / wants / that / jacket',
    promptDe: 'Niemand will diese Jacke.',
    tiles: ['jacket', 'Nobody', 'that', 'wants', 'Somebody', 'want'],
    correctOrder: ['Nobody', 'wants', 'that', 'jacket'],
    acceptedAnswers: ['Nobody wants that jacket'],
    feedback: fb('Exactly right.', '"Nobody" counts as one person, so the verb takes an -s: "wants".'),
    points: 3,
  },
  {
    id: 'ex-5-3-3',
    prompt: 'Somebody / asked / for / the / price',
    promptDe: 'Jemand hat nach dem Preis gefragt.',
    tiles: ['price', 'for', 'Somebody', 'the', 'asked', 'Anybody', 'Nobody'],
    correctOrder: ['Somebody', 'asked', 'for', 'the', 'price'],
    acceptedAnswers: ['Somebody asked for the price'],
    feedback: fb('Good sentence building.', '"Somebody" is the one doing the asking, so it starts the sentence.'),
    points: 3,
  },
  {
    id: 'ex-5-3-4',
    prompt: 'Everybody / likes / a / bargain',
    promptDe: 'Jeder mag ein Schnäppchen.',
    tiles: ['bargain', 'likes', 'Everybody', 'a', 'Nobody', 'like'],
    correctOrder: ['Everybody', 'likes', 'a', 'bargain'],
    acceptedAnswers: ['Everybody likes a bargain'],
    feedback: fb('Perfect. Vivienne would approve.', '"Everybody" counts as one, so it takes "likes".'),
    points: 3,
  },
]

const finalVocabulary: ExerciseItem[] = [
  {
    id: 'ex-6-1-1',
    prompt: 'Which place helps Adrian find cheap school clothes?',
    options: ['a charity shop', 'the dining hall', 'the library', 'the roof'],
    acceptedAnswers: ['a charity shop'],
    feedback: fb('Right. The charity shop is the key setting.', 'The correct answer is "a charity shop".'),
    points: 3,
  },
  {
    id: 'ex-6-1-2',
    prompt: 'What is a very good cheap deal called?',
    options: ['a bargain', 'a whisper', 'a mystery', 'a warning'],
    acceptedAnswers: ['a bargain'],
    feedback: fb('Exactly. A good cheap deal is a bargain.', 'The correct answer is "a bargain".'),
    points: 3,
  },
  {
    id: 'ex-6-1-3',
    prompt: 'Vivienne says Adrian must not spend money on things that are not ___.',
    options: ['worth it', 'quiet', 'late', 'empty'],
    acceptedAnswers: ['worth it'],
    feedback: fb('Correct. She only wants useful things.', 'The correct answer is "worth it".'),
    points: 3,
  },
]

const finalGrammar: ExerciseItem[] = [
  {
    id: 'ex-6-2-1',
    prompt: 'Do you need ___ else before class starts?',
    options: ['something', 'anything', 'nothing'],
    acceptedAnswers: ['anything', 'something'],
    feedback: fb('Right. Questions usually take "anything", and "something" works when you expect a yes.', 'Either "anything" or "something" fits this question.'),
    points: 3,
  },
  {
    id: 'ex-6-2-2',
    prompt: '___ knows why Vivienne smiled at the end.',
    options: ['somebody', 'everybody', 'no one'],
    acceptedAnswers: ['no one'],
    feedback: fb('Exactly. No one knows for sure.', 'The correct choice is "no one".'),
    points: 3,
  },
  {
    id: 'ex-6-2-3',
    prompt: 'Adrian has ___ useful in his bag now.',
    options: ['something', 'anything', 'nothing'],
    acceptedAnswers: ['something', 'nothing'],
    feedback: fb('Both work here — he has something useful, or nothing useful at all.', 'Either "something" or "nothing" fits this positive statement.'),
    points: 3,
  },
]

const finalSentences: ExerciseItem[] = [
  {
    id: 'ex-6-3-1',
    prompt: 'Vivienne / found / a / bargain / coat',
    promptDe: 'Vivienne hat einen günstigen Mantel gefunden.',
    tiles: ['coat', 'found', 'Vivienne', 'a', 'bargain', 'takes'],
    correctOrder: ['Vivienne', 'found', 'a', 'bargain', 'coat'],
    acceptedAnswers: ['Vivienne found a bargain coat'],
    feedback: fb('Exactly. Strong finish.', '"Bargain" describes the coat, so it goes in front of it.'),
    points: 3,
  },
  {
    id: 'ex-6-3-2',
    prompt: 'did / anyone / ask / for / jeans',
    promptDe: 'Hat jemand nach Jeans gefragt?',
    tiles: ['ask', 'for', 'did', 'jeans', 'anyone', 'does', 'anything'],
    correctOrder: ['did', 'anyone', 'ask', 'for', 'jeans'],
    acceptedAnswers: ['did anyone ask for jeans'],
    feedback: fb('Perfect question.', '"Did" opens the question, and the verb after it stays "ask".'),
    points: 3,
  },
  {
    id: 'ex-6-3-3',
    prompt: 'Adrian / needs / something / for / school',
    promptDe: 'Adrian braucht etwas für die Schule.',
    tiles: ['school', 'for', 'needs', 'Adrian', 'something', 'garden', 'nothing'],
    correctOrder: ['Adrian', 'needs', 'something', 'for', 'school'],
    acceptedAnswers: ['Adrian needs something for school'],
    feedback: fb('Good. Clear and correct.', 'A statement takes "something", and "for" comes before the reason.'),
    points: 3,
  },
  {
    id: 'ex-6-3-4',
    prompt: 'No / one / wants / useless / stuff',
    promptDe: 'Niemand will nutzloses Zeug.',
    tiles: ['stuff', 'wants', 'No', 'useless', 'one', 'takes', 'some'],
    correctOrder: ['No', 'one', 'wants', 'useless', 'stuff'],
    acceptedAnswers: ['No one wants useless stuff'],
    feedback: fb('Exactly. Vivienne would say the same.', '"No one" counts as one person, so it takes "wants".'),
    points: 3,
  },
]

const mission2: Mission = {
  id: 'mission-2',
  title: "Mission 2: That's What Friends Are For",
  titleDe: 'Mission 2: Dafür sind Freunde da',

  // ─── Phase beat lines ──────────────────────────────────────────────────────
  // Spoken on the card between two phases, in this mission's guide's voice.
  // English only, speaker named.
  beatLines: {
    speaker: 'Director Magnus Vale',
    perfect: 'All correct. Even Vivienne could not complain.',
    good: 'Most of it correct. That will do for the shop.',
    weak: 'That part did not go well. Vivienne is still waiting. Keep going.',
    nothing: 'No points here. Keep reading.',
  },
  complete: {
    stamp: "That's What Friends Are For",
    stampDe: 'Dafür sind Freunde da',
    maxPoints: 154,
    bonusPoints: 3,
    learningSummary: [
      { en: 'Shopping language for prices, needs, and useful school things', de: 'Shopping-Sprache für Preise, Bedürfnisse und nützliche Schulsachen' },
      { en: '10 clothes and shop words for real second-hand shopping scenes', de: '10 Wörter rund um Kleidung und den Second-Hand-Laden' },
      { en: 'How to use something, anything, nothing, someone, anyone, nobody, and more', de: 'Wie man something, anything, nothing, someone, anyone, nobody und mehr benutzt' },
    ],
    nextMissionTeaser: {
      en: 'Now you are a real member of the Academy. Ready for what is coming?',
      de: 'Jetzt bist du ein echtes Mitglied der Akademie. Bereit für das, was kommt?',
    },
    scoreTableRows: [
      { label: 'Pack A — Flashcards', maxPoints: 8 },
      { label: 'Pack A — Fill the gap', maxPoints: 15 },
      { label: 'Shopping Scene — Comprehension', maxPoints: 12 },
      { label: 'Shopping Scene — Bonus question', maxPoints: 3, isBonus: true },
      { label: 'Pack B — Flashcards', maxPoints: 10 },
      { label: 'Pack B — Shop questions', maxPoints: 15 },
      { label: 'Pack C — Flashcards', maxPoints: 10 },
      { label: 'Pack C — Speed round', maxPoints: 6 },
      { label: 'Grammar — Something / Anything / Nothing', maxPoints: 18 },
      { label: 'Grammar — People words', maxPoints: 18 },
      { label: 'Grammar — Build the sentence', maxPoints: 12 },
      { label: 'Final Challenge', maxPoints: 30 },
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
            'Every new student at Meriwood gets a shopping list for the year.\n' +
            'Adrian stands in front of a narrow charity shop with a list in his hand.\n' +
            'He needs clothes, and anything else that might help him survive Meriwood Academy.\n' +
            'Inside, every shelf is full of stuff.\n\n' +
            'He takes one step in and nearly bumps into Vivienne.\n\n' +
            '"Good morning to you too," says Adrian.\n' +
            'Vivienne lifts an eyebrow. "You clearly need help. Give me the list."\n' +
            '"I can shop by myself."\n' +
            '"You can guess by yourself. That is not the same thing."\n\n' +
            'She holds out her hand and waits.\n' +
            'Adrian puts the list in it. He owns one shirt, and he needs more by next Monday.',
          textDe:
            'Jeder neue Schüler in Meriwood bekommt eine Einkaufsliste für das Jahr.\n' +
            'Adrian steht mit einer Liste in der Hand vor einem schmalen Charity Shop.\n' +
            'Er braucht Kleidung und alles andere, was ihm helfen könnte, Meriwood Academy zu überleben.\n' +
            'Drinnen ist jedes Regal voller Sachen.\n\n' +
            'Er macht einen Schritt hinein und stößt fast mit Vivienne zusammen.\n\n' +
            '"Guten Morgen auch für dich", sagt Adrian.\n' +
            'Vivienne hebt eine Augenbraue. "Du brauchst offensichtlich Hilfe. Gib mir die Liste."\n' +
            '"Ich kann allein einkaufen."\n' +
            '"Du kannst allein raten. Das ist nicht dasselbe."\n\n' +
            'Sie streckt die Hand aus und wartet.\n' +
            'Adrian legt die Liste hinein. Er besitzt ein Hemd und braucht mehr bis nächsten Montag.',
          proceedLabel: "I'm ready",
          proceedLabelDe: 'Ich bin bereit',
        },
      ],
    },
    {
      id: 'phase-1',
      title: 'Vocabulary Pack A: Shopping Talk',
      segments: [
        {
          kind: 'story',
          text:
            'Vivienne folds Adrian\'s list once and gives it back to him.\n' +
            '"First, learn the words before you act like a clown in front of the cashier."\n\n' +
            'Vocabulary Pack A: Shopping Talk.',
          textDe:
            'Vivienne faltet Adrians Liste einmal und gibt sie ihm zurück.\n' +
            '"Lern zuerst die Wörter, bevor du dich vor der Kassiererin wie ein Clown aufführst."\n\n' +
            'Vokabel-Pack A: Shopping-Sprache.',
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
            theme: "Shopping Talk",
            instruction: 'I show you the English phrase. Type the German meaning.',
            instructionDe: 'Ich zeige dir den englischen Ausdruck. Tippe die deutsche Bedeutung.',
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
            theme: "Shopping Talk",
            instruction: 'Use the shopping words in short sentences.',
            instructionDe: 'Benutze die Shopping-Wörter in kurzen Sätzen.',
            items: packAFillGap,
            maxPoints: sumPoints(packAFillGap),
          },
        },
      ],
    },
    {
      id: 'phase-2',
      title: 'Shopping Scene',
      segments: [
        {
          kind: 'story',
          text:
            'Inside the shop, Adrian stands in front of a pile of coats and does not touch any of them.\n' +
            'Vivienne moves through the room like she already knows where everything is.\n' +
            'She checks sleeves, buttons and price tags in seconds.\n\n' +
            '"Hold this." She puts a grey shirt against his shoulder, steps back, looks at him, and takes it away again.\n' +
            '"Too big. You will grow, but not that much."\n' +
            '"My mother says that."\n' +
            '"Your mother is right." She is already two shelves away.\n\n' +
            'Adrian holds up a jacket with four pockets and a hole in one of them.\n' +
            '"This one?"\n' +
            '"Do not spend money on things that are not worth it," says Vivienne, without turning round.\n' +
            '"And do not buy stuff just because it looks fancy."\n' +
            '"You treat me like a child."\n' +
            '"I treat you like somebody who was about to buy a jacket with a hole in it."\n\n' +
            'Adrian puts the jacket back. Quietly, so she does not hear.',
          textDe:
            'Im Laden steht Adrian vor einem Haufen Mäntel und berührt keinen davon.\n' +
            'Vivienne bewegt sich durch den Raum, als wüsste sie schon, wo alles ist.\n' +
            'Sie prüft in Sekunden Ärmel, Knöpfe und Preisschilder.\n\n' +
            '"Halt das." Sie hält ihm ein graues Hemd an die Schulter, tritt zurück, schaut ihn an und nimmt es wieder weg.\n' +
            '"Zu groß. Du wirst noch wachsen, aber nicht so viel."\n' +
            '"Das sagt meine Mutter auch."\n' +
            '"Deine Mutter hat recht." Sie ist schon zwei Regale weiter.\n\n' +
            'Adrian hält eine Jacke mit vier Taschen hoch, von denen eine ein Loch hat.\n' +
            '"Die hier?"\n' +
            '"Gib kein Geld für Dinge aus, die es nicht wert sind", sagt Vivienne, ohne sich umzudrehen.\n' +
            '"Und kauf keine Sachen, nur weil sie ausgefallen aussehen."\n' +
            '"Du behandelst mich wie ein Kind."\n' +
            '"Ich behandle dich wie jemanden, der gerade eine Jacke mit einem Loch kaufen wollte."\n\n' +
            'Adrian legt die Jacke zurück. Leise, damit sie es nicht hört.',
          proceedLabel: 'Listen carefully',
          proceedLabelDe: 'Gut aufpassen',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-2-1',
            label: 'Shopping Scene — Comprehension',
            type: 'multiple-choice',
            category: 'reading',
            theme: "Reading comprehension",
            instruction: 'Answer the questions about the shop scene.',
            instructionDe: 'Beantworte die Fragen zur Szene im Laden.',
            items: shopSceneQuestions,
            maxPoints: sumPoints(shopSceneQuestions),
          },
        },
      ],
    },
    {
      id: 'phase-3',
      title: 'Vocabulary Pack B: Clothes and Bargains',
      segments: [
        {
          kind: 'story',
          text:
            'Soon Vivienne has made three piles on a table.\n' +
            '"Useful. Maybe. Absolutely not."\n' +
            'Adrian points at the smallest pile. "That one hurts my feelings."\n' +
            '"That one protects your budget," Vivienne replies.\n\n' +
            'Vocabulary Pack B: Clothes and Bargains.',
          textDe:
            'Bald hat Vivienne drei Stapel auf einem Tisch gemacht.\n' +
            '"Nützlich. Vielleicht. Auf keinen Fall."\n' +
            'Adrian zeigt auf den kleinsten Stapel. "Der verletzt meine Gefühle."\n' +
            '"Der schützt dein Budget", antwortet Vivienne.\n\n' +
            'Vokabel-Pack B: Kleidung und Schnäppchen.',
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
            theme: "Clothes and Bargains",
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
            label: 'Pack B — Shop questions',
            type: 'multiple-choice',
            category: 'vocab',
            theme: "Clothes and Bargains",
            instruction: 'Choose the best word for each shopping situation.',
            instructionDe: 'Wähle für jede Einkaufssituation das beste Wort.',
            items: packBQuestions,
            maxPoints: sumPoints(packBQuestions),
          },
        },
      ],
    },
    {
      id: 'phase-4',
      title: 'Vocabulary Pack C: People and Things',
      segments: [
        {
          kind: 'story',
          text:
            'Adrian follows Vivienne to a shelf of school bags.\n' +
            'He glances around. "Does anybody else shop here this early?"\n' +
            'Vivienne shrugs. "Somebody always does. Everybody wants the bargains before lunch."\n' +
            'Adrian grins. "That sounded almost friendly."\n' +
            '"Do not ruin the moment," she says.\n\n' +
            'Vocabulary Pack C: People and Things.',
          textDe:
            'Adrian folgt Vivienne zu einem Regal mit Schultaschen.\n' +
            'Er schaut sich um. "Kauft hier sonst noch jemand so früh ein?"\n' +
            'Vivienne zuckt mit den Schultern. "Irgendjemand immer. Jeder will die Schnäppchen vor dem Mittagessen."\n' +
            'Adrian grinst. "Das klang fast freundlich."\n' +
            '"Mach den Moment nicht kaputt", sagt sie.\n\n' +
            'Vokabel-Pack C: Personen und Dinge.',
          proceedLabel: 'Start Pack C',
          proceedLabelDe: 'Pack C starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-1',
            label: 'Pack C — Flashcards',
            type: 'flashcard',
            category: 'vocab',
            theme: "People and Things",
            instruction: 'Read the sentence. Type the German for the highlighted word.',
            instructionDe: 'Lies den Satz. Tippe die deutsche Bedeutung des hervorgehobenen Wortes.',
            items: packCFlashcards,
            maxPoints: sumPoints(packCFlashcards),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-2',
            label: 'Pack C — Speed round',
            type: 'speed-round',
            category: 'vocab',
            theme: "People and Things",
            instruction: 'Now answer fast. Type the English word.',
            instructionDe: 'Jetzt schnell. Tippe das englische Wort.',
            items: packCSpeedRound,
            maxPoints: sumPoints(packCSpeedRound),
          },
        },
      ],
    },
    {
      id: 'phase-5',
      title: 'Grammar: Something, Anything, Nobody',
      segments: [
        {
          kind: 'story',
          text:
            'At the end of the aisle, Adrian points at a half-open box.\n' +
            '"There is something? Anything? No, wait... I always mix these up."\n' +
            'Vivienne crosses her arms.\n' +
            '"Yes," she says. "I noticed. Try to keep up."',
          textDe:
            'Am Ende des Ganges zeigt Adrian auf eine halb offene Kiste.\n' +
            '"Da ist something? Anything? Nein, warte... ich bringe das immer durcheinander."\n' +
            'Vivienne verschränkt die Arme.\n' +
            '"Ja", sagt sie. "Das ist mir aufgefallen. Versuch mitzuhalten."',
          proceedLabel: 'Grammar time',
          proceedLabelDe: 'Zeit für Grammatik',
        },
        {
          kind: 'grammar',
          introText: 'Vivienne decides that if Adrian is going to ask good questions, he needs the right grammar too.',
          introTextDe: 'Vivienne entscheidet, dass Adrian auch die richtige Grammatik braucht, wenn er gute Fragen stellen will.',
          explain: {
            ruleSummary:
              'something = positive statements\n' +
              'anything = questions and negatives\n' +
              'nothing = zero things\n' +
              'everything = all things\n\n' +
              'somebody / someone = positive statements\n' +
              'anybody / anyone = questions and negatives\n' +
              'nobody / no one = zero people\n' +
              'everybody = all people',
            ruleSummaryDe:
              'something = positive Sätze\n' +
              'anything = Fragen und Verneinungen\n' +
              'nothing = null Dinge\n' +
              'everything = alle Dinge\n\n' +
              'somebody / someone = positive Sätze\n' +
              'anybody / anyone = Fragen und Verneinungen\n' +
              'nobody / no one = null Personen\n' +
              'everybody = alle Personen',
            examples: [
              { en: 'I need something for school.', de: 'Ich brauche etwas für die Schule.' },
              { en: 'Do you need anything else?', de: 'Brauchst du noch irgendetwas?' },
              { en: 'There is nothing useful here.', de: 'Hier ist nichts Nützliches.' },
              { en: 'Somebody asked for the price.', de: 'Jemand hat nach dem Preis gefragt.' },
              { en: 'Did anyone call your name?', de: 'Hat jemand deinen Namen gerufen?' },
              { en: 'No one wants that old coat.', de: 'Niemand will diesen alten Mantel.' },
            ],
          },
          proceedLabel: 'Start grammar',
          proceedLabelDe: 'Grammatik starten',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-5-1',
            label: 'Grammar — Something / Anything / Nothing',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Something / anything / nothing",
            instruction: 'Choose the best word for each sentence.',
            instructionDe: 'Wähle für jeden Satz das passende Wort.',
            items: grammarThingChoices,
            maxPoints: sumPoints(grammarThingChoices),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-5-2',
            label: 'Grammar — People words',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Something / anything / nothing",
            instruction: 'Now choose the right person word.',
            instructionDe: 'Wähle jetzt das richtige Personenwort.',
            items: grammarPeopleChoices,
            maxPoints: sumPoints(grammarPeopleChoices),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-5-3',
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
      id: 'phase-6',
      title: 'Final Challenge',
      segments: [
        {
          kind: 'story',
          text:
            'At the counter there is a queue, and the cashier is waiting.\n' +
            '"You pay," says Vivienne. "In English. I am not doing that part for you."',
          textDe:
            'An der Kasse ist eine Schlange, und die Kassiererin wartet.\n' +
            '"Du bezahlst", sagt Vivienne. "Auf Englisch. Diesen Teil mache ich nicht für dich."',
          proceedLabel: 'Final challenge',
          proceedLabelDe: 'Abschlussaufgabe',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-1',
            label: 'Final Challenge — Vocabulary',
            type: 'multiple-choice',
            category: 'vocab',
            theme: "Mixed vocabulary revision",
            instruction: 'Choose the correct word.',
            instructionDe: 'Wähle das richtige Wort.',
            items: finalVocabulary,
            maxPoints: sumPoints(finalVocabulary),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-2',
            label: 'Final Challenge — Grammar',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Something / anything / nothing",
            instruction: 'Choose the correct grammar word.',
            instructionDe: 'Wähle das richtige Grammatikwort.',
            items: finalGrammar,
            maxPoints: sumPoints(finalGrammar),
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-3',
            label: 'Final Challenge — Sentences',
            type: 'sentence-builder',
            category: 'grammar',
            theme: "Word order",
            instruction: 'Put the final sentences in the correct order.',
            instructionDe: 'Bringe die letzten Sätze in die richtige Reihenfolge.',
            items: finalSentences,
            maxPoints: sumPoints(finalSentences),
          },
        },
        {
          kind: 'story',
          text:
            'The cashier puts it all into two bags: a jacket, a shirt, and a used school bag.\n' +
            'Vivienne puts one last pair of jeans on the counter.\n\n' +
            '"You missed that," she says.\n' +
            '"You notice everything."\n' +
            'Vivienne looks away, almost smiling. "Somebody has to."\n\n' +
            'Outside, Adrian carries two bags and Vivienne carries none, which is somehow correct.\n\n' +
            '"Thank you," he says. "Really. I would have bought the jacket with the hole."\n' +
            '"Yes," says Vivienne. "You would."\n\n' +
            'She does not say you are welcome. She walks up the road to the Academy next to him, half a step closer than before.',
          textDe:
            'Die Kassiererin packt alles in zwei Tüten: eine Jacke, ein Hemd und eine gebrauchte Schultasche.\n' +
            'Vivienne legt noch eine letzte Jeans auf die Kasse.\n\n' +
            '"Das hast du übersehen", sagt sie.\n' +
            '"Du bemerkst alles."\n' +
            'Vivienne schaut weg und lächelt fast. "Irgendjemand muss es ja tun."\n\n' +
            'Draußen trägt Adrian zwei Tüten und Vivienne keine, was irgendwie richtig ist.\n\n' +
            '"Danke", sagt er. "Wirklich. Ich hätte die Jacke mit dem Loch gekauft."\n' +
            '"Ja", sagt Vivienne. "Hättest du."\n\n' +
            'Sie sagt nicht bitte. Sie geht die Straße zur Akademie hinauf, neben ihm, einen halben Schritt näher als vorher.',
          proceedLabel: 'See my score',
          proceedLabelDe: 'Mein Ergebnis sehen',
        },
      ],
    },
  ],
}

export default mission2
