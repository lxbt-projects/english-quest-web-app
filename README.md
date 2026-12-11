# English Quest

A story-based English learning web app for German-speaking kids aged 10–12.

---

## What is it?

English Quest turns school vocabulary and grammar into missions, following an
unlikely group of friends at the mysterious Meriwood Academy.

Kids practise vocabulary, grammar, reading and listening comprehension as they
follow the adventures of characters they get to know along the way. A dedicated
mission-writing skill helps turn new school vocabulary into new adventures,
while a progress dashboard helps kids and parents understand what they have
mastered and what needs a little more practice.

## Why I built it

English Quest started with a challenge at home: two kids who enjoyed reading
adventure book series but were bored by learning a new language through
vocabulary lists and exercise sheets. Generic language learning apps offer a
more engaging experience, but do not necessarily cover the vocabulary and
grammar kids need for the next school test.

That led me to combine both and build English Quest — from the initial product
concept and UX design through to the technical implementation and the content
itself.

---

## The learning experience

Kids explore the secrets of Meriwood Academy, meet recurring characters and
unlock new missions as they progress.

### Learning in context

Vocabulary and grammar are introduced through situations and conversations in
each mission. Recurring characters guide kids through the exercises, combining
language practice with reading and listening comprehension.

<p align="center">
  <img src="docs/screenshots/hero.jpg" width="54%" alt="The Welcome screen: pick a name, with the academy artwork behind it">
  <img src="docs/screenshots/hub.jpg" width="39.7%" alt="The mission hub: six missions with their status, and the guide who speaks to you">
</p>

### Interactive exercises

Six exercise formats — flashcards, sentence building, multiple choice, fill the
gap, grammar choice and a timed speed round — bring variety to the learning
experience and let kids practise what they have learned in different ways.
Watching the kids actually use the app challenged several of my initial design
decisions and changed how the exercises work. Every sentence-builder word bank
now carries a decoy, for example, because with exactly the right tiles on the
table the puzzle can be solved without truly understanding the English. And a
wrong answer gets both: the correct sentence, and a line saying *why* it was
wrong.

<p align="center">
  <img src="docs/screenshots/flashcard.jpg" width="49%" alt="A vocabulary card: the tested word highlighted inside an English sentence">
  <img src="docs/screenshots/speed-round.jpg" width="49%" alt="The speed round: a German word, a text box and a ten-second countdown">
</p>

<p align="center">
  <img src="docs/screenshots/sentence-builder.jpg" width="49%" alt="Building a sentence from a word bank, with decoy tiles that belong in no correct sentence">
  <img src="docs/screenshots/grammar-choice.jpg" width="49%" alt="A grammar exercise: pick the helper verb that fits the sentence">
</p>

### Feedback as a learning opportunity

Immediate feedback helps kids understand *why* they made a mistake, rather than
simply revealing the correct answer. The answer checker accommodates minor
spelling mistakes, keeping the focus on learning the language.

<p align="center">
  <img src="docs/screenshots/feedback-wrong.jpg" width="49%" alt="A wrong answer: the rule behind it, then the correct answer">
  <img src="docs/screenshots/feedback-correct.jpg" width="49%" alt="A right answer, with its encouragement opener and the points earned">
</p>

### Gamification

Points, in-character encouragement, visible progress and unlockable missions
are designed to motivate kids to keep going and discover what happens next.

<p align="center">
  <img src="docs/screenshots/phase-card.jpg" width="49%" alt="The phase card: points earned so far, with the guide's portrait and her line">
  <img src="docs/screenshots/mission-complete.jpg" width="49%" alt="Mission complete: the score table, what you learned, and words to practise">
</p>

### Progress dashboard

Kids and parents can track progress across missions, topics and exercise types,
see what is going well, and identify what needs further practice.

<p align="center">
  <img src="docs/screenshots/dashboard.jpg" width="70%" alt="The dashboard: per-mission scores, a breakdown by exercise type and by theme, and a list of vocabulary to retest">
</p>

---

## Behind the scenes

English Quest is built as a lightweight, client-side web application. The
architecture separates educational content from application logic, so a new
mission can be added without touching the core app.

**Modular architecture.** Each mission is structured TypeScript data combining
story segments, grammar lessons and exercises. A shared mission engine manages
the learning flow and renders reusable components. A central design system
keeps the experience consistent across missions.

**AI-assisted content creation.** A dedicated mission-writing skill turns new
vocabulary and grammar topics into new adventures while maintaining a
consistent storyline, distinct character personalities and a common learning
structure.

**Automated testing.** Tests validate scoring consistency, content integrity
and the sentence-building exercises, helping ensure that a new mission works
as intended before anyone plays it.

**Text-to-speech.** Browser-native speech synthesis brings the stories to life,
with natural pauses between dialogue and narration, and no individually
recorded audio files to maintain.

**Progress tracking.** Individual profiles, persistent mission progress and an
event-based answer history power the dashboard.

**Privacy by design.** Learning progress and answer history are stored locally
in the browser. The app requires no API keys and no external AI services to
run, and sends nothing anywhere.

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | React 18 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 |
| State | React hooks — `useReducer` for the mission flow |
| Audio | Browser-native speech synthesis |
| Tests | Vitest |
| Storage | `localStorage` |

No backend, no state library, no UI library.

---

## Getting started

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Then open the local address Vite prints, normally <http://localhost:5173>.

### Additional commands

| Command | What it does |
|---------|--------------|
| `npm run build` | Production build (type-check, then bundle) |
| `npm run verify` | Build, lint and a full test run |
| `npm test` | Vitest in watch mode |
| `npx vitest run` | A single test run |
| `npx tsc -b` | Type-check only |

---

## Credits and inspiration

The premise — a boarding academy for teenagers — was inspired by several
children's book series. No text, artwork or names from them appear here, as a
matter of policy. The story, the characters and all of the writing are
original.

Character artwork was generated for this project.

## Licence

The code is MIT — see [LICENSE](LICENSE). That covers the application code,
the build configuration, the scripts, the tests and the mission-writing
skill: take the engine, the exercise components, the answer checker or the
whole mission pipeline and do what you like with them.

The stories, translations, vocabulary, interface copy, characters and the
artwork in `public/` are not licensed for reuse. All rights reserved.
