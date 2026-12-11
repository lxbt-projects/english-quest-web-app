# Craft — vocabulary, grammar, scoring, data contracts

Mined from the review records. Run this as a checklist against your own output.

## Vocabulary

- **30 words per mission in three packs**, and no word drilled twice — not
  inside a mission and not across missions. The bible holds the list; check it
  before choosing a word, not after.
- **Every pack word appears in a story panel or an exercise.** A word that
  appears nowhere is cut or placed.
- **Citation form.** German nouns capitalised (`Schlüssel`), German verbs and
  adjectives lowercase (`klettern`, `mutig`), English lowercase. Verbs ship
  with "to" on the card (`to invent`, not `invented` — a past form on a card
  pre-empts the answer when the mission teaches past forms). Nouns ship bare
  (`pumpkin`, not `a pumpkin`).
- **Casing lives in `acceptedAnswers`**, never in component logic. The first
  entry is what "Correct answer: …" shows.
- **German alternatives belong in `acceptedAnswers`**, not in the feedback
  text. `evaluateAnswer()` already handles umlaut spellings (`schluessel` =
  `Schlüssel`) and one typo in words of five letters or more, so do not list
  near-misses by hand.
- **Pack names are themes.** The pack's name is its `theme` on the Dashboard,
  so it says what the pack is about ("Clothes and Bargains"), never "Pack B
  words".
- **Carrier sentences** (packs B and C) wrap the tested word in `**…**` in the
  `sentence` field. `prompt` keeps the bare word — it is what the missed-word
  list, the retest list and the tracker sheet are keyed on. Review them in
  `tasks/mission-input/mission-N-sentences.md` and copy back with
  `python3 scripts/apply-sentences.py N`. Pack A and the speed rounds have no
  sentences.

## Grammar

- **Chosen against German interference**, not at random: preposition stranding
  ("who are you waiting for"), *can* vs *do/does*, regular vs irregular past.
  Name the German parallel in the rule box where one exists — the concept
  transfers and only the list has to be learned — and state the error
  explicitly ("an irregular verb never takes -ed: not *goed*, not *telled*").
- **Exactly one defensible answer** per multiple-choice and grammar-choice
  item. Where two are right, both go in `acceptedAnswers` and the feedback
  names both.
- **Never a telling order.** Components shuffle, so the data may list the
  answer first — but no feedback or instruction may say "the first one".
- Check the bible's grammar list first: a mission does not re-teach a point
  that is already taught. Re-using it as *practice* inside a final challenge is
  fine and good.

## Structure

Seven phases, `phase-0` … `phase-6`, as in Missions 3 and 5:

| Phase | Content |
| --- | --- |
| 0 | Cold open |
| 1 | Vocabulary Pack A: `<pack name>` — flashcards + fill-the-gap |
| 2 | The middle scene + comprehension (+ bonus question) |
| 3 | Vocabulary Pack B: `<pack name>` — flashcards + multiple choice |
| 4 | Grammar: `<focus>` — rule box + two exercises |
| 5 | Vocabulary Pack C: `<pack name>` — flashcards + speed round |
| 6 | Final Challenge — two or three grouped exercises, then the outro |

Ids: exercise `ex-<phase>-<n>`, item `ex-<phase>-<n>-<i>`, both 1-based within
the phase. Item ids are unique **inside** a mission only — every mission has an
`ex-5-1-5`, which is why aggregation dedupes per mission.

### A newline in a story panel is a line break *and* a pause

`\n` inside `text` / `textDe` does two things: `StoryPanel` renders it as a
hard line break, and `speakableChunks` makes it an utterance boundary with a
measured silence after it. So a newline in the middle of a sentence shows the
child a broken line and reads aloud with a pause in the wrong place.

**One line per sentence, or per speaker turn.** Never wrap a long sentence by
putting a newline in it. This bites the German hardest, because `textDe` is
written after the English is already laid out and the sentences come out a
different length. To keep the source readable, break the string literal
instead and leave the newline out:

```ts
'The school party is on Friday, with a band ' +
'live on stage, and underneath, in smaller letters: anybody can perform.\n\n' +
```

Missions 5 and 6 were both written with wrapped sentences and repaired on
4 Dec 2026. Check a new panel by splitting the rendered string on `\n`: every
non-empty line should end a sentence.

### Decoy tiles in a sentence-builder

`SentenceBuilder` is built for spares: the bank may hold tiles that belong in
no correct sentence, "Check sentence" is live as soon as one tile is placed,
and a wrong build gets ordinary wrong-answer feedback. So decoys are a data
change, never a code change.

| Field | Holds |
| --- | --- |
| `tiles` | the word bank the child sees — the answer's words **plus any decoys** |
| `correctOrder` | the answer, and only the answer. It is what "Correct answer" shows and what the shuffle checks against |
| `acceptedAnswers` | the sentence `evaluateAnswer` matches |
| `prompt` | an internal label; never rendered by the component |
| `feedback.wrong` | **why** it was wrong — never the sentence again |

`FeedbackBox` already prints `Correct answer: …` straight from `correctOrder`
whenever a build is wrong, so the child is shown the right word order without
the mission data doing anything. That makes `feedback.wrong` the one place
they are told *why*, and spending it on "The correct sentence is …" says the
same thing twice and teaches nothing. Write the rule the item is testing, in
the house style — English, double-quoted words, one sentence:

> "Nobody" counts as one person, so the verb takes an -s: "wants".
> The past of "go" is "went", and "yesterday" goes at the end.
> Comparing two people takes "louder" and "than".

Quoting single words out of the answer is the point; quoting the whole answer
is the boilerplate. `missionTiles.test.ts` fails a mission whose wrong-feedback
contains the answer end to end.

**Every sentence-builder item carries at least one decoy** — two is the norm.
A bank that holds exactly the answer's words can be solved by using them all
up, which tests tidiness rather than English: the child who has placed four of
five tiles knows the fifth without reading anything.
`src/data/missionTiles.test.ts` enforces this for every registered mission, so
a new mission fails the suite until its banks have spares.

A decoy is a word the child might plausibly reach for, and the mission's own
grammar lesson is where to find it:

| The lesson | The decoy |
| --- | --- |
| do/does questions | the other auxiliary, and the inflected verb (`Does` / `trusts`) |
| negation | the other contraction (`don't` beside `doesn't`) |
| simple past | the present form (`tells` beside `told`), or `tomorrow` |
| comparatives | the superlative, and `as` or `more` |
| indefinite pronouns | the wrong pronoun (`something` in a question) |
| prepositions | the wrong one (`at` for `in`) |
| adjective vs adverb | the other form (`quiet` beside `quietly`) |

Two rules make the difference between a trap and a trick:

- **A decoy must not make a second sentence that is also right.** `when` beside
  `if`, or `about` beside `for` after `asked`, builds English just as good as
  the answer and is then marked wrong — that teaches the child to distrust the
  exercise. Say the decoy sentence out loud before you keep it.
- **A decoy must not differ from an answer word in case alone.** Two tiles
  reading `The` and `the` look like a bug, not a choice. The test checks this.

Where the answer needs a word twice, the bank needs it twice; the test counts
tiles, not distinct words. The edit file's **Tiles (the word bank)** column is
where the author writes them, slash-separated; carrying them over means editing
`tiles` and nothing else.

## Scoring

Default per the input template: 1 point a flashcard, 1 a speed-round word, 3 an
item, 4 a comprehension item, 3 for the bonus. **Totals are not fixed** —
shipped missions run 131 to 154 — so compute them and let the test prove them.

`src/data/missionTotals.test.ts` checks, for every registered mission:

- item points sum to `complete.maxPoints` (non-bonus only)
- score-table rows sum to the same number
- bonus points match `complete.bonusPoints`
- item ids are unique
- every regular row matches an exercise label exactly, or is the prefix before
  ` — ` of a grouped sub-exercise
- every bonus row's label ends `— Bonus question` and has a bonus item

Grouped rows are how the Final Challenge gets one line in the table while
running as three exercises: row `Final Challenge`, exercises `Final Challenge —
Past tense mix`, `… — Vocab under pressure`, `… — The last sentence`.

## The consequence table — Mode B's real work

A change on the left is not done until everything on the right has been
re-read.

| Changed | Also touch |
| --- | --- |
| a story scene | **grep the data for the scene's own nouns before you touch it** — see below; then its comprehension questions; any grammar or exercise item quoting it; the German panel; the learning summary if it names the scene |
| a story scene's **tense** | any grammar exercise drilling that tense **on that scene** — Mission 5's Final Challenge drills the simple past on the dressing-up panel, so the facts in it (who wore what, when they met, where they stopped) have to survive the rewrite or five items break |
| **an event that is a pack word's only home** | keep the word and change the event around it, rather than cutting the word — see "The cheap repair" below |
| a pack word | flashcard, carrier sentence (`sentence`), fill-gap or multiple-choice item, speed round, the story panel that uses it, the learning summary's word count, the bible's word list |
| a German meaning | `acceptedAnswers` (all spellings), the feedback lines that quote it, the speed-round prompt |
| a point value | the exercise's `maxPoints`, the score-table row, `complete.maxPoints` / `bonusPoints`, the review record's table |
| a Tiles cell | `tiles` only. Never `correctOrder` or `acceptedAnswers` — a decoy is not part of the answer |
| an exercise label | the score-table row (exact match or ` — ` prefix), the review record |
| a character's first appearance | `StoryPanel.tsx` colour, `Hub.tsx` `PORTRAITS` if they speak on the Hub, `docs/product/characters.md`, the bible |
| the teaser | `complete.nextMissionTeaser` only — never `hub-copy-draft.md`, which no longer carries teasers |
| a mission becoming the last one | the "More missions" condition and blurb in `designs/hub-copy-draft.md` *then* `src/data/hubCopy.ts`; `guideLines.afterDone` for the mission before it |
| anything at all | `npx tsc -b`, `npx vitest run`, the review record's changelog, the bible |

### Before rewriting a scene: grep for its nouns

"Its comprehension questions" is the obvious consequence and not the whole
one. When Mission 1's middle scene moved from a garden to a library, the
rewrite reached **eleven** items across four exercises: the comprehension
block, Pack B's scene questions, a final-challenge vocabulary item, two
sentence-builders (tiles and `correctOrder` together, decoys untouched) and a
carrier sentence — which also lives in `mission-N-sentences.md` and goes stale
there silently.

So before rewriting a scene, list its concrete nouns and grep the mission for
each one. The nouns are what the exercises quote. A scene about a garden is
load-bearing wherever the word "garden" appears.

### The cheap repair

When a scene has to change because it breaks a rule, the first draft of the
fix is usually "cut the thing that broke the rule". That is almost always the
expensive version, because the thing is holding up vocabulary and exercises.

Mission 3's closing excluded a team from the competition in front of the whole
school — a guardrail break (`story.md` Part 1 §1). But `to exclude` is a Pack C
word with a flashcard, a carrier sentence and a speed-round slot, and two
Final Challenge items quote the event. Cutting it would have reached the
learning summary's word count and the bible.

**Keep the word; move what broke the rule.** The judges now take that team
into the room behind the stage and close the door. Same word, same two items,
guardrail fixed, nothing else touched.

Ask it as a question: *what is the smallest change that fixes the rule?* It is
usually a change to who is watching, where a scene happens, or what somebody
says about it — not to what happens.

## Files and commands

```bash
npx vite-node scripts/make-edit-file.ts -- 1 2 3 5   # regenerate edit files (never 4)
python3 scripts/apply-sentences.py 3                 # carrier sentences back into data
npx tsc -b                                           # NOT tsc --noEmit: the root config is references-only
npx vitest run
npm run dev                                          # preview on 5173; ?dev=1&mission=…&phase=…&segment=…
```

`make-edit-file.ts` overwrites. Only run it once any pending edit has been
copied back into the data file, and never for Mission 4 (hand-written).

## Review record

One per mission, `tasks/mission-input/mission-N-review.md`, and it carries:
what was invented versus given, every English error silently fixed in the author's
prose, the grammar rationale, the score table, open questions (struck through
and marked **Settled** when they are), and anything noticed while wiring it up
that belongs to the app rather than the mission.

State in it, every time, that the German is the agent's and is the first thing
to check.
