import type { Mission } from '../types/mission'

const mission1: Mission = {
  id: 'mission-1',
  title: 'Mission 1: The Midnight Letter',
  titleDe: 'Mission 1: Der Mitternachtsbrief',

  // ─── Phase beat lines ──────────────────────────────────────────────────────
  // Spoken on the card between two phases, in this mission's guide's voice.
  // English only, speaker named.
  beatLines: {
    speaker: 'Director Magnus Vale',
    perfect: 'All correct. Good. Very good.',
    good: 'Most of it correct. You are ready for what comes next.',
    weak: 'That part was hard. The letter is still waiting. Keep going.',
    nothing: 'Nothing to score here. Read on.',
  },

  // ─── Mission Complete metadata ─────────────────────────────────────────────
  complete: {
    stamp: 'The Midnight Letter',
    stampDe: 'Der Mitternachtsbrief',
    maxPoints: 131,
    bonusPoints: 3,
    learningSummary: [
      { en: '29 new English words across 3 vocabulary packs', de: '29 neue englische Wörter in 3 Vokabelpacks' },
      { en: 'How to ask questions with Do and Does', de: 'Wie man Fragen mit Do und Does stellt' },
      { en: 'Read and understood a mystery scene', de: 'Einer Geheimnis-Szene zugehört und sie verstanden' },
    ],
    nextMissionTeaser: {
      en: 'Good start. More missions are waiting for you.',
      de: 'Guter Anfang. Es warten noch mehr Missionen auf dich.',
    },
    scoreTableRows: [
      { label: 'Pack A — Flashcards',       maxPoints: 9  },
      { label: 'Pack A — Fill the gap',      maxPoints: 15 },
      { label: 'Listening — Comprehension',  maxPoints: 12 },
      { label: 'Listening — Bonus question', maxPoints: 3, isBonus: true },
      { label: 'Pack B — Flashcards',        maxPoints: 10 },
      { label: 'Pack B — Scene questions',   maxPoints: 15 },
      { label: 'Grammar — Choose do/does',   maxPoints: 15 },
      { label: 'Grammar — Write the question', maxPoints: 9 },
      { label: 'Pack C — Flashcards',        maxPoints: 10 },
      { label: 'Pack C — Speed round',       maxPoints: 6  },
      { label: 'Final Challenge',            maxPoints: 30 },
    ],
  },

  // ─── Phases ────────────────────────────────────────────────────────────────
  phases: [

    // ── PHASE 0 — Cold Open ──────────────────────────────────────────────────
    {
      id: 'phase-0',
      title: 'Cold Open',
      segments: [
        {
          kind: 'story',
          text:
            'It is midnight. The dormitory is quiet.\n' +
            'Adrian wakes up. He hears the soft sound of a closing door.\n' +
            'He sits up. His heart beats fast.\n\n' +
            'There is a letter on his nightstand. It was not there when he went to sleep.\n' +
            'He takes it carefully and opens it slowly…\n\n' +
            'The letter says:\n\n' +
            '"Meet me at midnight. In the old library."\n\n' +
            '"This is crazy," he whispers. "But maybe it is important."\n\n' +
            'Then he turns the letter over.\n' +
            'There is no name on it. Not his. Not anybody\'s.',
          textDe:
            'Es ist Mitternacht. Der Schlafsaal ist ruhig.\n' +
            'Adrian wird wach. Er hört das leise Geräusch einer sich schließenden Tür.\n' +
            'Er setzt sich auf. Sein Herz schlägt schnell.\n\n' +
            'Da ist ein Brief auf seinem Nachttisch. Der lag dort noch nicht, als er zu Bett gegangen ist.\n' +
            'Er nimmt ihn vorsichtig und öffnet ihn langsam…\n\n' +
            'Der Brief sagt:\n\n' +
            '„Triff mich um Mitternacht. In der alten Bibliothek."\n\n' +
            '„Das ist verrückt," flüstert er. „Aber vielleicht ist es wichtig."\n\n' +
            'Dann dreht er den Brief um.\n' +
            'Da steht kein Name drauf. Nicht seiner. Von niemandem.',
          proceedLabel: 'I\'m ready',
          proceedLabelDe: 'Ich bin bereit',
        },
      ],
    },

    // ── PHASE 1 — Vocabulary Pack A: Night & Mystery ─────────────────────────
    {
      id: 'phase-1',
      title: 'Vocabulary Pack A: Night & Mystery',
      segments: [
        {
          kind: 'story',
          text: 'Good. First, you need to know the words of the night.\n\nVocabulary Pack A: Night & Mystery — 9 words.',
          textDe: 'Gut. Zuerst musst du die Wörter der Nacht kennen.\n\nVokabel-Pack A: Nacht & Geheimnis — 9 Wörter.',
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
            theme: "Night & Mystery",
            instruction: 'I show you the English word. Type the German meaning.',
            instructionDe: 'Ich zeige dir das englische Wort. Tippe die deutsche Bedeutung.',
            maxPoints: 9,
            items: [
              {
                id: 'ex-1-1-1',
                prompt: 'letter',
                acceptedAnswers: ['Brief', 'der Brief'],
                feedback: {
                  correct: 'Exactly right. "Letter" — Brief.',
                  wrong: '"Letter" means Brief.',
                },
                points: 1,
              },
              {
                id: 'ex-1-1-2',
                prompt: 'whisper',
                acceptedAnswers: ['flüstern', 'fluestern'],
                feedback: {
                  correct: 'Good instinct. Flüstern.',
                  wrong: '"Whisper" means flüstern — to speak very quietly.',
                },
                points: 1,
              },
              {
                id: 'ex-1-1-3',
                prompt: 'quiet',
                acceptedAnswers: ['ruhig', 'leise', 'still'],
                feedback: {
                  correct: 'Adrian nods. Ruhig — leise. Both work.',
                  wrong: '"Quiet" means ruhig or leise.',
                },
                points: 1,
              },
              {
                id: 'ex-1-1-4',
                prompt: 'secret',
                acceptedAnswers: ['Geheimnis', 'das Geheimnis', 'geheim'],
                feedback: {
                  correct: 'You got this. Geheimnis.',
                  wrong: '"Secret" means Geheimnis.',
                },
                points: 1,
              },
              {
                id: 'ex-1-1-5',
                prompt: 'midnight',
                acceptedAnswers: ['Mitternacht', 'die Mitternacht'],
                feedback: {
                  correct: 'Mitternacht. Perfect.',
                  wrong: '"Midnight" means Mitternacht.',
                },
                points: 1,
              },
              {
                id: 'ex-1-1-6',
                prompt: 'nervous',
                acceptedAnswers: ['nervös', 'nervos', 'aufgeregt'],
                feedback: {
                  correct: 'Exactly. Nervös.',
                  wrong: '"Nervous" means nervös.',
                },
                points: 1,
              },
              {
                id: 'ex-1-1-7',
                prompt: 'trust',
                acceptedAnswers: ['Vertrauen', 'das Vertrauen'],
                feedback: {
                  correct: 'Vertrauen. Good.',
                  wrong: '"Trust" means vertrauen.',
                },
                points: 1,
              },
              {
                id: 'ex-1-1-8',
                prompt: 'meet',
                acceptedAnswers: ['treffen', 'sich treffen', 'kennenlernen'],
                feedback: {
                  correct: 'Treffen. Correct.',
                  wrong: '"Meet" means treffen.',
                },
                points: 1,
              },
              {
                id: 'ex-1-1-9',
                prompt: 'the unknown',
                acceptedAnswers: ['das Unbekannte', 'Unbekanntes', 'Unbekannte'],
                feedback: {
                  correct: 'Das Unbekannte. Exactly what waits behind that door.',
                  wrong: '"The unknown" means das Unbekannte.',
                },
                points: 1,
              },
            ],
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-1-2',
            label: 'Pack A — Fill the gap',
            type: 'fill-gap',
            category: 'vocab',
            theme: "Night & Mystery",
            instruction: 'Now use the words. Fill in the missing word.',
            instructionDe: 'Benutze die Wörter. Ergänze das fehlende Wort.',
            maxPoints: 15,
            items: [
              {
                id: 'ex-1-2-1',
                prompt: 'The dorm is very ____.',
                promptDe: 'Der Schlafsaal ist sehr ____.',
                acceptedAnswers: ['quiet'],
                feedback: {
                  correct: '"Quiet" — the dorm is silent.',
                  wrong: 'The missing word is "quiet" — ruhig.',
                },
                points: 3,
              },
              {
                id: 'ex-1-2-2',
                prompt: 'Adrian finds a ____ on his nightstand.',
                promptDe: 'Adrian findet einen ____ auf seinem Nachttisch.',
                acceptedAnswers: ['letter'],
                feedback: {
                  correct: 'A letter — Brief. Good.',
                  wrong: 'The missing word is "letter" — Brief.',
                },
                points: 3,
              },
              {
                id: 'ex-1-2-3',
                prompt: 'It is a ____.',
                promptDe: 'Es ist ein ____.',
                acceptedAnswers: ['secret'],
                feedback: {
                  correct: 'A secret — Geheimnis.',
                  wrong: 'The missing word is "secret" — Geheimnis.',
                },
                points: 3,
              },
              {
                id: 'ex-1-2-4',
                prompt: 'He feels ____.',
                promptDe: 'Er fühlt sich ____.',
                acceptedAnswers: ['nervous'],
                feedback: {
                  correct: 'Nervous — nervös. Understandable.',
                  wrong: 'The missing word is "nervous" — nervös.',
                },
                points: 3,
              },
              {
                id: 'ex-1-2-5',
                prompt: 'The note says: "____ me at midnight."',
                promptDe: 'Die Notiz sagt: "____ mich um Mitternacht."',
                acceptedAnswers: ['meet'],
                feedback: {
                  correct: '"Meet" — treffen. The note says: Meet me at midnight.',
                  wrong: 'The missing word is "meet" — treffen.',
                },
                points: 3,
              },
            ],
          },
        },
      ],
    },

    // ── PHASE 2 — Listening Scene ────────────────────────────────────────────
    {
      id: 'phase-2',
      title: 'Listening Scene',
      segments: [
        {
          kind: 'story',
          text:
            'Midnight. Read what happens — or press Listen and hear it. Then I will ask you questions.\n\n' +
            '─────────────────────────────────\n\n' +
            'The dormitory is dark. Everyone is asleep.\n' +
            'Adrian puts the letter in his bag. He walks to the door and opens it quietly.\n\n' +
            'The hallway floor is cold under his feet. He can hear his own steps and nothing else.\n' +
            'Then a shadow moves at the other end of the hallway.\n\n' +
            'Adrian stops. The shadow stops too.\n\n' +
            '"Don\'t worry. It\'s me."\n' +
            'Zara steps out of the dark in her jumper and her socks, with a letter in her hand.\n' +
            '"You got one too?" she whispers.\n\n' +
            'They hold the two letters next to each other under the window. The same words. No name on either one.\n\n' +
            '"Who is this letter for?" Adrian asks.\n' +
            '"For both of us." Zara looks down the hallway. "Come. Be careful on the stairs."\n\n' +
            'Outside the tall window the garden is black and nothing moves in it.\n' +
            'Then the library door is in front of them. It is not locked.\n\n' +
            'Inside, one small lamp is on, next to the window. Under the lamp, on the table, a book lies open.\n\n' +
            'It is a school yearbook. Adrian turns it towards the light.\n' +
            'Twenty years ago. All students are listed in it.\n\n' +
            'The book is open at one boy, and the page is flat. Somebody opened this book at this boy and left it like that for them.\n\n' +
            'Under the photo it says: Tom Middleton. Top of his year in every subject.\n\n' +
            'Adrian is suddenly very awake.\n' +
            '"Do you know him?" he asks.\n' +
            '"Never heard of him," says Zara.\n\n' +
            'She puts one finger on the photo. "But somebody woke us up for this face."',
          textDe:
            'Mitternacht. Lies, was passiert — oder drücke Listen und hör es dir an. Dann stelle ich dir Fragen.\n\n' +
            '─────────────────────────────────\n\n' +
            'Der Schlafsaal ist dunkel. Alle schlafen.\n' +
            'Adrian legt den Brief in seine Tasche. Er geht zur Tür und öffnet sie leise.\n\n' +
            'Der Boden im Flur ist kalt unter seinen Füßen. Er hört seine eigenen Schritte und sonst nichts.\n' +
            'Dann bewegt sich ein Schatten am anderen Ende des Flurs.\n\n' +
            'Adrian bleibt stehen. Der Schatten bleibt auch stehen.\n\n' +
            '„Keine Sorge. Ich bin es."\n' +
            'Zara kommt aus dem Dunkeln, im Pullover und in Socken, mit einem Brief in der Hand.\n' +
            '„Du hast auch einen bekommen?" flüstert sie.\n\n' +
            'Sie halten die zwei Briefe am Fenster nebeneinander. Die gleichen Wörter. Auf keinem steht ein Name.\n\n' +
            '„Für wen ist dieser Brief?" fragt Adrian.\n' +
            '„Für uns beide." Zara schaut den Flur hinunter. „Komm. Sei vorsichtig auf der Treppe."\n\n' +
            'Draußen vor dem hohen Fenster ist der Garten schwarz, und nichts bewegt sich darin.\n' +
            'Dann ist die Bibliothekstür vor ihnen. Sie ist nicht abgeschlossen.\n\n' +
            'Drinnen brennt eine kleine Lampe, neben dem Fenster. Unter der Lampe liegt ein Buch offen auf dem Tisch.\n\n' +
            'Es ist ein Schuljahrbuch. Adrian dreht es zum Licht.\n' +
            'Vor zwanzig Jahren. Alle Schüler sind darin aufgelistet.\n\n' +
            'Das Buch ist bei einem Jungen aufgeschlagen, und die Seite liegt flach. Jemand hat dieses Buch bei diesem Jungen aufgeschlagen und es so für sie liegen gelassen.\n\n' +
            'Unter dem Foto steht: Tom Middleton. Der Beste seines Jahrgangs in jedem Fach.\n\n' +
            'Adrian ist plötzlich hellwach.\n' +
            '„Kennst du ihn?" fragt er.\n' +
            '„Nie von ihm gehört," sagt Zara.\n\n' +
            'Sie legt einen Finger auf das Foto. „Aber jemand hat uns für dieses Gesicht geweckt."',
          proceedLabel: 'Done — I\'m ready',
          proceedLabelDe: 'Fertig — ich bin bereit',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-2-1',
            label: 'Listening — Comprehension',
            type: 'multiple-choice',
            category: 'reading',
            theme: "Reading comprehension",
            instruction: 'Answer these questions about the scene.',
            instructionDe: 'Beantworte diese Fragen über die Szene.',
            maxPoints: 12,
            items: [
              {
                id: 'ex-2-1-1',
                prompt: 'Who does Adrian meet in the hallway?',
                promptDe: 'Wen trifft Adrian im Flur?',
                options: [
                  'Zara, with a letter of her own',
                  'Vivienne, with her notebook',
                  'Director Magnus Vale',
                  'Nobody — the hallway is empty',
                ],
                acceptedAnswers: ['Zara, with a letter of her own'],
                feedback: {
                  correct: 'Exactly. Zara steps out of the dark with a letter in her hand.',
                  wrong: 'It is Zara, and she is holding a letter too.',
                },
                points: 3,
              },
              {
                id: 'ex-2-1-2',
                prompt: 'What is different about Zara\'s letter?',
                promptDe: 'Was ist an Zaras Brief anders?',
                options: [
                  'Nothing — the same words, and no name on it',
                  'It is signed by Director Magnus Vale',
                  'It says one o\'clock, not midnight',
                  'It names a room on the third floor',
                ],
                acceptedAnswers: ['Nothing — the same words, and no name on it'],
                feedback: {
                  correct: 'Correct. "The same words. No name on either one."',
                  wrong: 'The two letters say the same thing, and neither one has a name on it.',
                },
                points: 3,
              },
              {
                id: 'ex-2-1-3',
                prompt: 'What do they find in the library?',
                promptDe: 'Was finden sie in der Bibliothek?',
                options: [
                  'An old yearbook, open on the table',
                  'A map under the window',
                  'A key next to the lamp',
                  'A cupboard with a lock on it',
                ],
                acceptedAnswers: ['An old yearbook, open on the table'],
                feedback: {
                  correct: 'Yes. A school yearbook, lying open under the lamp.',
                  wrong: 'They find a school yearbook, open on the table under the lamp.',
                },
                points: 3,
              },
              {
                id: 'ex-2-1-4',
                prompt: 'How old is the yearbook?',
                promptDe: 'Wie alt ist das Jahrbuch?',
                options: [
                  'Twenty years old',
                  'Two years old',
                  'A hundred years old',
                  'It has no date in it',
                ],
                acceptedAnswers: ['Twenty years old'],
                feedback: {
                  correct: 'Correct. Twenty years ago — and Tom Middleton was top of his year.',
                  wrong: 'The yearbook is from twenty years ago.',
                },
                points: 3,
              },
              {
                id: 'ex-2-1-bonus',
                prompt: 'BONUS: How does Adrian know somebody left the book open on purpose?',
                promptDe: 'BONUS: Woher weiß Adrian, dass jemand das Buch absichtlich offen liegen gelassen hat?',
                options: [
                  'The page is flat, and the book is open at exactly that boy',
                  'Zara tells him so',
                  'There is dust on all the other pages',
                  'The library door was locked',
                ],
                acceptedAnswers: ['The page is flat, and the book is open at exactly that boy'],
                feedback: {
                  correct: 'Bonus point. "The page is flat. Somebody opened this book at this boy."',
                  wrong: 'The page lies flat, and it is open at one boy — somebody did that on purpose.',
                },
                points: 3,
                isBonus: true,
              },
            ],
          },
        },
      ],
    },

    // ── PHASE 3 — Vocabulary Pack B: Space & Objects ─────────────────────────
    {
      id: 'phase-3',
      title: 'Vocabulary Pack B: Space & Objects',
      segments: [
        {
          kind: 'story',
          text: 'Good. Now learn the words of the place. Where are things? Where do you go?\n\nVocabulary Pack B: Space & Objects — 10 words.',
          textDe: 'Gut. Jetzt lernst du die Wörter des Ortes. Wo sind die Dinge? Wohin gehst du?\n\nVokabel-Pack B: Raum & Objekte — 10 Wörter.',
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
            theme: "Space & Objects",
            instruction: 'Read the sentence. Type the German for the highlighted word.',
            instructionDe: 'Lies den Satz. Tippe die deutsche Bedeutung des hervorgehobenen Wortes.',
            maxPoints: 10,
            items: [
              {
                id: 'ex-3-1-1',
                prompt: 'window',
                sentence: 'Adrian opens the **window** and looks into the dark garden.',
                acceptedAnswers: ['Fenster', 'das Fenster'],
                feedback: { correct: 'Fenster. Good.', wrong: '"Window" means Fenster.' },
                points: 1,
              },
              {
                id: 'ex-3-1-2',
                prompt: 'floor',
                sentence: 'A letter lies on the **floor** next to his bed.',
                acceptedAnswers: ['Boden', 'der Boden', 'Fußboden'],
                feedback: { correct: 'Boden. Correct.', wrong: '"Floor" means Boden.' },
                points: 1,
              },
              {
                id: 'ex-3-1-3',
                prompt: 'hallway',
                sentence: 'The lights in the **hallway** are already off.',
                acceptedAnswers: ['Flur', 'Korridor', 'Gang', 'der Flur'],
                feedback: { correct: 'Flur — or Korridor. Correct.', wrong: '"Hallway" means Flur.' },
                points: 1,
              },
              {
                id: 'ex-3-1-4',
                prompt: 'everywhere',
                sentence: 'Adrian looks **everywhere**, but the key is gone.',
                acceptedAnswers: ['überall', 'ueberall'],
                feedback: { correct: 'Überall. Exactly.', wrong: '"Everywhere" means überall.' },
                points: 1,
              },
              {
                id: 'ex-3-1-5',
                prompt: 'door',
                sentence: 'Someone knocks quietly on the **door**.',
                acceptedAnswers: ['Tür', 'die Tür', 'Tuer'],
                feedback: { correct: 'Tür. Good.', wrong: '"Door" means Tür.' },
                points: 1,
              },
              {
                id: 'ex-3-1-6',
                prompt: 'next to',
                sentence: 'Vivienne waits **next to** the big stairs.',
                acceptedAnswers: ['neben'],
                feedback: { correct: '"Next to" — neben. Correct.', wrong: '"Next to" means neben.' },
                points: 1,
              },
              {
                id: 'ex-3-1-7',
                prompt: 'in front of',
                sentence: 'A tall man stands **in front of** the gate.',
                acceptedAnswers: ['vor', 'davor', 'gegenüber'],
                feedback: { correct: '"In front of" — vor. Good.', wrong: '"In front of" means vor.' },
                points: 1,
              },
              {
                id: 'ex-3-1-8',
                prompt: 'garden',
                sentence: 'The **garden** outside the window is completely black.',
                acceptedAnswers: ['Garten', 'der Garten'],
                feedback: { correct: 'Garten. Correct.', wrong: '"Garden" means Garten.' },
                points: 1,
              },
              {
                id: 'ex-3-1-9',
                prompt: 'step',
                sentence: 'Adrian takes one **step** back and listens.',
                acceptedAnswers: ['Schritt', 'der Schritt'],
                feedback: { correct: 'Schritt. Good.', wrong: '"Step" means Schritt.' },
                points: 1,
              },
              {
                id: 'ex-3-1-10',
                prompt: 'remember',
                sentence: 'Adrian must **remember** the words in the letter.',
                acceptedAnswers: ['sich erinnern', 'erinnern', 'denk dran', 'erinnere dich'],
                feedback: { correct: '"Remember" — sich erinnern.', wrong: '"Remember" means sich erinnern.' },
                points: 1,
              },
            ],
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-3-2',
            label: 'Pack B — Scene questions',
            type: 'multiple-choice',
            category: 'reading',
            theme: "Reading comprehension",
            instruction: 'Use Pack B words to answer these questions about the scene.',
            instructionDe: 'Benutze Pack B Wörter, um diese Fragen über die Szene zu beantworten.',
            maxPoints: 15,
            items: [
              {
                id: 'ex-3-2-1',
                prompt: 'Where does Adrian stand when the shadow moves?',
                promptDe: 'Wo steht Adrian, als sich der Schatten bewegt?',
                options: [
                  'In the hallway, outside the dormitory',
                  'Next to the window in the library',
                  'In front of the garden',
                  'Behind the library door',
                ],
                acceptedAnswers: ['In the hallway, outside the dormitory'],
                feedback: {
                  correct: 'Correct — in the hallway, with cold floor under his feet.',
                  wrong: 'He is in the hallway when the shadow moves at the other end.',
                },
                points: 3,
              },
              {
                id: 'ex-3-2-2',
                prompt: 'Where do they hold the two letters next to each other?',
                promptDe: 'Wo halten sie die zwei Briefe nebeneinander?',
                options: ['Under the window', 'On the stairs', 'In the garden', 'In front of the door'],
                acceptedAnswers: ['Under the window'],
                feedback: {
                  correct: 'Under the window. Good reading.',
                  wrong: 'They hold the two letters next to each other under the window.',
                },
                points: 3,
              },
              {
                id: 'ex-3-2-3',
                prompt: 'What can Adrian see outside the tall window?',
                promptDe: 'Was kann Adrian draußen vor dem hohen Fenster sehen?',
                options: [
                  'The garden, black and still',
                  'The village lights',
                  'A door in the wall',
                  'Nothing — the window is bricked up',
                ],
                acceptedAnswers: ['The garden, black and still'],
                feedback: {
                  correct: 'The garden — black, and nothing moves in it.',
                  wrong: 'Outside the tall window the garden is black and nothing moves in it.',
                },
                points: 3,
              },
              {
                id: 'ex-3-2-4',
                prompt: 'Where is the book when they come in?',
                promptDe: 'Wo liegt das Buch, als sie hereinkommen?',
                options: [
                  'On the table, under the lamp',
                  'In front of the door',
                  'Next to the stairs',
                  'On the floor by the window',
                ],
                acceptedAnswers: ['On the table, under the lamp'],
                feedback: {
                  correct: 'On the table, under the one small lamp. Correct.',
                  wrong: 'The book lies open on the table, under the lamp next to the window.',
                },
                points: 3,
              },
              {
                id: 'ex-3-2-5',
                prompt: 'What does Adrian remember when he sees the name under the photo?',
                promptDe: 'Woran erinnert sich Adrian, als er den Namen unter dem Foto sieht?',
                options: [
                  'Nothing — he has never heard the name before',
                  'That Vivienne said the name at dinner',
                  'That the name is on his letter',
                  'That he read the name on a door',
                ],
                acceptedAnswers: ['Nothing — he has never heard the name before'],
                feedback: {
                  correct: 'Right. The name is new to both of them — that is what makes it strange.',
                  wrong: 'Neither of them knows the name. Zara says: "Never heard of him."',
                },
                points: 3,
              },
            ],
          },
        },
      ],
    },

    // ── PHASE 4 — Grammar: Do / Does Questions ───────────────────────────────
    {
      id: 'phase-4',
      title: 'Grammar: Do / Does Questions',
      segments: [
        {
          kind: 'story',
          text: 'A light turns on. Vivienne Vale is standing there with a small book.\nShe looks at Adrian like a teacher looks at a student who is late.',
          textDe: 'Ein Licht geht an. Vivienne Vale steht dort mit einem kleinen Buch.\nSie schaut Adrian an wie eine Lehrerin, die einen zu spät gekommenen Schüler anschaut.',
          character: 'Vivienne',
          isSpeech: false,
        },
        {
          kind: 'story',
          text: '"Oh good. You\'re here. Pay attention. This will take two minutes."',
          textDe: '„Oh gut. Du bist da. Pass auf. Das dauert zwei Minuten."',
          character: 'Vivienne',
          isSpeech: true,
        },
        {
          kind: 'grammar',
          introText: 'Vivienne is the grammar expert at Meriwood Academy. She is precise. She does not waste words.',
          introTextDe: 'Vivienne ist die Grammatik-Expertin an der Meriwood Academy. Sie ist präzise. Sie verschwendet keine Wörter.',
          explain: {
            ruleSummary:
              'Use DO with: I / you / we / they\nUse DOES with: he / she / it',
            ruleSummaryDe:
              'Benutze DO bei: I / you / we / they\nBenutze DOES bei: he / she / it',
            examples: [
              { en: 'Do you trust me?', de: 'Vertraust du mir?' },
              { en: 'Does Adrian feel nervous?', de: 'Fühlt Adrian sich nervös?' },
              { en: 'Do they meet at midnight?', de: 'Treffen sie sich um Mitternacht?' },
              { en: 'Does the letter have a name?', de: 'Hat der Brief einen Namen?' },
            ],
          },
          proceedLabel: 'Got it',
          proceedLabelDe: 'Verstanden',
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-1',
            label: 'Grammar — Choose do/does',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Questions with do/does",
            instruction: 'Answer with "do" or "does".',
            instructionDe: 'Antworte mit "do" oder "does".',
            maxPoints: 15,
            items: [
              {
                id: 'ex-4-1-1',
                prompt: '___ you trust the voice?',
                options: ['do', 'does'],
                acceptedAnswers: ['do'],
                feedback: {
                  correct: '"Do you" — correct. "You" → do.',
                  wrong: '"You" takes "do": Do you trust the voice? Think: I / you / we / they → do.',
                },
                points: 3,
              },
              {
                id: 'ex-4-1-2',
                prompt: '___ Adrian feel nervous?',
                options: ['do', 'does'],
                acceptedAnswers: ['does'],
                feedback: {
                  correct: '"Does Adrian" — correct. "Adrian" = he → does.',
                  wrong: '"Adrian" means "he" → use "does". Does Adrian feel nervous?',
                },
                points: 3,
              },
              {
                id: 'ex-4-1-3',
                prompt: '___ they meet at midnight?',
                options: ['do', 'does'],
                acceptedAnswers: ['do'],
                feedback: {
                  correct: '"Do they" — correct. "They" → do.',
                  wrong: '"They" → use "do". Do they meet at midnight?',
                },
                points: 3,
              },
              {
                id: 'ex-4-1-4',
                prompt: '___ the letter have a name?',
                options: ['do', 'does'],
                acceptedAnswers: ['does'],
                feedback: {
                  correct: '"Does the letter" — correct. "The letter" = it → does.',
                  wrong: '"The letter" = it → use "does". Does the letter have a name?',
                },
                points: 3,
              },
              {
                id: 'ex-4-1-5',
                prompt: '___ Zara know the way?',
                options: ['do', 'does'],
                acceptedAnswers: ['does'],
                feedback: {
                  correct: '"Does Zara" — correct. "Zara" = she → does.',
                  wrong: '"Zara" = she → use "does". Does Zara know the way?',
                },
                points: 3,
              },
            ],
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-4-2',
            label: 'Grammar — Write the question',
            type: 'sentence-builder',
            category: 'grammar',
            theme: "Word order",
            instruction: 'Put the words in the correct order to write the full question.',
            instructionDe: 'Bringe die Wörter in die richtige Reihenfolge und schreibe die Frage.',
            maxPoints: 9,
            items: [
              {
                id: 'ex-4-2-1',
                prompt: 'you / trust / the voice / ?',
                tiles: ['you', 'trust', 'voice', 'the', '?', 'Do', 'Does', 'trusts'],
                correctOrder: ['Do', 'you', 'trust', 'the', 'voice', '?'],
                acceptedAnswers: ['Do you trust the voice?'],
                feedback: {
                  correct: '"Do you trust the voice?" — perfect.',
                  wrong: 'A question like this starts with "Do", before the person.',
                },
                points: 3,
              },
              {
                id: 'ex-4-2-2',
                prompt: 'Adrian / remember / the letter / ?',
                tiles: ['Adrian', 'remember', 'letter', 'the', '?', 'Does', 'Do', 'remembers'],
                correctOrder: ['Does', 'Adrian', 'remember', 'the', 'letter', '?'],
                acceptedAnswers: ['Does Adrian remember the letter?'],
                feedback: {
                  correct: '"Does Adrian remember the letter?" — correct.',
                  wrong: 'One person takes "Does", and the verb stays "remember".',
                },
                points: 3,
              },
              {
                id: 'ex-4-2-3',
                prompt: 'they / meet / in the library / ?',
                tiles: ['they', 'meet', 'in', 'library', 'the', '?', 'Do', 'Does', 'at'],
                correctOrder: ['Do', 'they', 'meet', 'in', 'the', 'library', '?'],
                acceptedAnswers: ['Do they meet in the library?'],
                feedback: {
                  correct: '"Do they meet in the library?" — well done.',
                  wrong: '"They" takes "Do", and "in" comes before the place.',
                },
                points: 3,
              },
            ],
          },
        },
        {
          kind: 'story',
          text: '"Acceptable. For now."',
          textDe: '„Akzeptabel. Vorläufig."',
          character: 'Vivienne',
          isSpeech: true,
          proceedLabel: 'Continue',
          proceedLabelDe: 'Weiter',
        },
      ],
    },

    // ── PHASE 5 — Vocabulary Pack C: Useful Expressions ──────────────────────
    {
      id: 'phase-5',
      title: 'Vocabulary Pack C: Useful Expressions',
      segments: [
        {
          kind: 'story',
          text: 'Last pack. These words will help you find out more.\n\nVocabulary Pack C: Useful Expressions — 10 words.',
          textDe: 'Letztes Pack. Diese Wörter helfen dir, mehr herauszufinden.\n\nVokabel-Pack C: Nützliche Ausdrücke — 10 Wörter.',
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
            theme: "Useful Expressions",
            instruction: 'Read the sentence. Type the German for the highlighted word.',
            instructionDe: 'Lies den Satz. Tippe die deutsche Bedeutung des hervorgehobenen Wortes.',
            maxPoints: 10,
            items: [
              {
                id: 'ex-5-1-1',
                prompt: 'shadow',
                sentence: 'A long **shadow** moves across the wall.',
                acceptedAnswers: ['Schatten', 'der Schatten'],
                feedback: { correct: 'Schatten. Correct.', wrong: '"Shadow" means Schatten.' },
                points: 1,
              },
              {
                id: 'ex-5-1-2',
                prompt: 'careful',
                sentence: 'Be **careful** — the stairs are very old.',
                acceptedAnswers: ['vorsichtig'],
                feedback: { correct: 'Vorsichtig. Good.', wrong: '"Careful" means vorsichtig.' },
                points: 1,
              },
              {
                id: 'ex-5-1-3',
                prompt: 'to explore',
                sentence: 'Vivienne wants **to explore** the old north wing.',
                acceptedAnswers: ['erkunden', 'erforschen'],
                feedback: { correct: 'Erkunden — or erforschen. Both work.', wrong: '"To explore" means erkunden or erforschen.' },
                points: 1,
              },
              {
                id: 'ex-5-1-4',
                prompt: "don't worry",
                sentence: "**Don't worry**, I have the map with me.",
                acceptedAnswers: ['keine Sorge', 'keine Angst', 'mach dir keine Sorgen'],
                feedback: { correct: '"Don\'t worry" — keine Sorge. Good.', wrong: '"Don\'t worry" means keine Sorge.' },
                points: 1,
              },
              {
                id: 'ex-5-1-5',
                prompt: 'outside',
                sentence: 'It is cold and dark **outside**.',
                acceptedAnswers: ['draußen', 'drausen'],
                feedback: { correct: 'Draußen. Correct.', wrong: '"Outside" means draußen.' },
                points: 1,
              },
              {
                id: 'ex-5-1-6',
                prompt: 'bag',
                sentence: 'Adrian puts the letter in his **bag**.',
                acceptedAnswers: ['Tasche', 'die Tasche', 'Rucksack'],
                feedback: { correct: 'Tasche — or Rucksack. Both work.', wrong: '"Bag" means Tasche or Rucksack.' },
                points: 1,
              },
              {
                id: 'ex-5-1-7',
                prompt: 'who... for?',
                sentence: '**Who** is this strange letter **for**?',
                acceptedAnswers: ['für wen', 'fuer wen'],
                feedback: { correct: '"Who... for?" — für wen. Good.', wrong: '"Who... for?" means für wen.' },
                points: 1,
              },
              {
                id: 'ex-5-1-8',
                prompt: 'visit',
                sentence: 'Zara comes for a short **visit** after dinner.',
                acceptedAnswers: ['besuchen', 'Besuch', 'der Besuch'],
                feedback: { correct: 'Besuchen — Besuch. Correct.', wrong: '"Visit" means besuchen.' },
                points: 1,
              },
              {
                id: 'ex-5-1-9',
                prompt: 'maybe',
                sentence: '**Maybe** the letter comes from the Academy.',
                acceptedAnswers: ['vielleicht'],
                feedback: { correct: 'Vielleicht. Exactly.', wrong: '"Maybe" means vielleicht.' },
                points: 1,
              },
              {
                id: 'ex-5-1-10',
                prompt: 'strange',
                sentence: 'This is a very **strange** night.',
                acceptedAnswers: ['seltsam', 'komisch', 'merkwürdig', 'merkwuerdig'],
                feedback: { correct: 'Seltsam — or komisch. Both work.', wrong: '"Strange" means seltsam or komisch.' },
                points: 1,
              },
            ],
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-5-2',
            label: 'Pack C — Speed round',
            type: 'speed-round',
            category: 'vocab',
            theme: "Useful Expressions",
            instruction: 'Speed round! I give you the German. You type the English. Fast.',
            instructionDe: 'Schnellrunde! Ich gebe dir das Deutsche. Du tippst das Englische. Schnell.',
            maxPoints: 6,
            items: [
              {
                id: 'ex-5-2-1',
                prompt: 'Schatten',
                promptDe: 'Schatten',
                acceptedAnswers: ['shadow'],
                feedback: { correct: '"Shadow" — Schatten. Fast!', wrong: 'Schatten → shadow.' },
                points: 1,
              },
              {
                id: 'ex-5-2-2',
                prompt: 'vorsichtig',
                promptDe: 'vorsichtig',
                acceptedAnswers: ['careful'],
                feedback: { correct: '"Careful" — correct!', wrong: 'vorsichtig → careful.' },
                points: 1,
              },
              {
                id: 'ex-5-2-3',
                prompt: 'draußen',
                promptDe: 'draußen',
                acceptedAnswers: ['outside'],
                feedback: { correct: '"Outside" — draußen. Good.', wrong: 'draußen → outside.' },
                points: 1,
              },
              {
                id: 'ex-5-2-4',
                prompt: 'keine Sorge',
                promptDe: 'keine Sorge',
                acceptedAnswers: ["don't worry", 'dont worry'],
                feedback: { correct: '"Don\'t worry" — correct!', wrong: "keine Sorge → don't worry." },
                points: 1,
              },
              {
                id: 'ex-5-2-5',
                prompt: 'vielleicht',
                promptDe: 'vielleicht',
                acceptedAnswers: ['maybe', 'perhaps'],
                feedback: { correct: '"Maybe" — vielleicht. Fast!', wrong: 'vielleicht → maybe.' },
                points: 1,
              },
              {
                id: 'ex-5-2-6',
                prompt: 'seltsam',
                promptDe: 'seltsam',
                acceptedAnswers: ['strange'],
                feedback: { correct: '"Strange" — seltsam!', wrong: 'seltsam → strange.' },
                points: 1,
              },
            ],
          },
        },
      ],
    },

    // ── PHASE 6 — Story Continuation + Final Challenge ───────────────────────
    {
      id: 'phase-6',
      title: 'Final Challenge',
      segments: [
        {
          kind: 'story',
          text:
            '"We cannot take the book," Adrian says. "Somebody would notice."\n\n' +
            '"Then remember it," says Zara. "All of it. Before the hallway light comes on."',
          textDe:
            '„Wir können das Buch nicht mitnehmen," sagt Adrian. „Jemand würde es merken."\n\n' +
            '„Dann merk es dir," sagt Zara. „Alles. Bevor das Licht im Flur angeht."',
          proceedLabel: 'I\'m ready for the challenge',
          proceedLabelDe: 'Ich bin bereit für die Herausforderung',
        },
        {
          kind: 'story',
          text: 'One page, one name, one night. Get it right and it is yours for good.\n\nFinal Challenge: Remember the page',
          textDe: 'Eine Seite, ein Name, eine Nacht. Mach es richtig, und es bleibt dir für immer.\n\nAbschlussaufgabe: Merk dir die Seite',
          proceedLabel: 'Start challenge',
          proceedLabelDe: 'Herausforderung starten',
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
            maxPoints: 9,
            items: [
              {
                id: 'ex-6-1-1',
                prompt: 'Adrian is ____. He doesn\'t know who wrote the letter.',
                options: ['nervous', 'quiet', 'brave', 'careful'],
                acceptedAnswers: ['nervous'],
                feedback: {
                  correct: 'Nervous — nervös. He definitely is.',
                  wrong: 'Adrian is nervous — nervös. He doesn\'t know who wrote the letter.',
                },
                points: 3,
              },
              {
                id: 'ex-6-1-2',
                prompt: 'At the end of the hallway a ____ moves.',
                options: ['shadow', 'bag', 'door', 'step'],
                acceptedAnswers: ['shadow'],
                feedback: {
                  correct: 'A shadow — Schatten. Correct.',
                  wrong: 'A shadow moves — Schatten. It turns out to be Zara.',
                },
                points: 3,
              },
              {
                id: 'ex-6-1-3',
                prompt: 'Zara says: "____ worry."',
                options: ["don't", 'no', 'not', 'never'],
                acceptedAnswers: ["don't"],
                feedback: {
                  correct: '"Don\'t worry" — keine Sorge. Perfect.',
                  wrong: 'Zara says: "Don\'t worry." — keine Sorge.',
                },
                points: 3,
              },
            ],
          },
        },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-6-2',
            label: 'Final Challenge — Grammar',
            type: 'grammar-choice',
            category: 'grammar',
            theme: "Questions with do/does",
            instruction: 'Answer with "do" or "does".',
            instructionDe: 'Antworte mit "do" oder "does".',
            maxPoints: 9,
            items: [
              {
                id: 'ex-6-2-1',
                prompt: '___ you remember the way?',
                options: ['do', 'does'],
                acceptedAnswers: ['do'],
                feedback: {
                  correct: '"Do you" — correct. You → do.',
                  wrong: '"You" → use "do". Do you remember the way?',
                },
                points: 3,
              },
              {
                id: 'ex-6-2-2',
                prompt: '___ Director Magnus Vale know we are here?',
                options: ['do', 'does'],
                acceptedAnswers: ['does'],
                feedback: {
                  correct: '"Does Director Magnus Vale" — correct. Director Magnus Vale = he → does.',
                  wrong: '"Director Magnus Vale" = he → use "does". Does Director Magnus Vale know we are here?',
                },
                points: 3,
              },
              {
                id: 'ex-6-2-3',
                prompt: '___ Vivienne give you grammar lessons?',
                options: ['do', 'does'],
                acceptedAnswers: ['does'],
                feedback: {
                  correct: '"Does Vivienne" — correct. Vivienne = she → does.',
                  wrong: '"Vivienne" = she → use "does". Does Vivienne always watch?',
                },
                points: 3,
              },
            ],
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
            instruction: 'Put the words in the correct order.',
            instructionDe: 'Bringe die Wörter in die richtige Reihenfolge.',
            maxPoints: 12,
            items: [
              {
                id: 'ex-6-3-1',
                prompt: 'Adrian / thinks / this / is / strange',
                tiles: ['strange', 'thinks', 'Adrian', 'is', 'this', 'are', 'strangely'],
                correctOrder: ['Adrian', 'thinks', 'this', 'is', 'strange'],
                acceptedAnswers: ['Adrian thinks this is strange'],
                feedback: {
                  correct: '"Adrian thinks this is strange." — perfect.',
                  wrong: '"Strange" describes "this", so it comes last, after "is".',
                },
                points: 3,
              },
              {
                id: 'ex-6-3-2',
                prompt: 'Zara / whispers / quietly / in / the / hallway',
                tiles: ['quietly', 'Zara', 'hallway', 'in', 'the', 'whispers', 'quiet', 'at'],
                correctOrder: ['Zara', 'whispers', 'quietly', 'in', 'the', 'hallway'],
                acceptedAnswers: ['Zara whispers quietly in the hallway'],
                feedback: {
                  correct: '"Zara whispers quietly in the hallway." — well done.',
                  wrong: '"Quietly" says how she whispers, so it follows the verb.',
                },
                points: 3,
              },
              {
                id: 'ex-6-3-3',
                prompt: 'Does / Adrian / trust / the / secret / letter / ?',
                tiles: ['secret', 'Does', 'letter', 'trust', 'the', 'Adrian', '?', 'Do', 'trusts'],
                correctOrder: ['Does', 'Adrian', 'trust', 'the', 'secret', 'letter', '?'],
                acceptedAnswers: ['Does Adrian trust the secret letter?'],
                feedback: {
                  correct: '"Does Adrian trust the secret letter?" — correct.',
                  wrong: '"Does" opens the question, and "secret" goes in front of "letter".',
                },
                points: 3,
              },
              {
                id: 'ex-6-3-4',
                prompt: 'The / shadow / is / next to / the / window',
                tiles: ['window', 'The', 'is', 'next to', 'shadow', 'the', 'are', 'in'],
                correctOrder: ['The', 'shadow', 'is', 'next to', 'the', 'window'],
                acceptedAnswers: ['The shadow is next to the window'],
                feedback: {
                  correct: '"The shadow is next to the window." — perfect.',
                  wrong: '"Next to" needs the place straight after it.',
                },
                points: 3,
              },
            ],
          },
        },
        {
          kind: 'story',
          text:
            'Zara puts the yearbook back exactly where it was, open at the same page.\n\n' +
            'They walk back along the hallway together. As they reach the dormitories, they say good night and slip into their rooms.\n\n' +
            'Adrian lies in his bed with the letter under his pillow.\n' +
            'Tom Middleton. Top of his year. Twenty years ago.\n' +
            'A thousand questions, and not one answer.\n' +
            'This night Adrian stays awake for a long time before he finally falls asleep.',
          textDe:
            'Zara legt das Jahrbuch genau dorthin zurück, wo es lag, offen auf derselben Seite.\n\n' +
            'Sie gehen zusammen den Flur zurück. An den Schlafsälen sagen sie gute Nacht und schlüpfen in ihre Zimmer.\n\n' +
            'Adrian liegt in seinem Bett, den Brief unter dem Kopfkissen.\n' +
            'Tom Middleton. Der Beste seines Jahrgangs. Vor zwanzig Jahren.\n' +
            'Tausend Fragen, und nicht eine Antwort.\n' +
            'In dieser Nacht bleibt Adrian noch lange wach, bevor er endlich einschläft.',
          proceedLabel: 'See my score',
          proceedLabelDe: 'Mein Ergebnis sehen',
        },
      ],
    },
  ],
}

export default mission1
