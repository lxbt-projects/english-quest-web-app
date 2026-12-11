# Mission Input Template — English Quest Web

Copy this file to `tasks/mission-input/mission-N-input.md` and fill it in.
Everything marked **[required]** must be there before I can build the mission data file.
Everything marked *[optional]* I will draft for you and you review it.

Write German wherever the form asks for it. If you leave a German field empty, I write it and mark
it `TODO-DE` in my summary so you can check it.

---

## 0. Mission identity **[required]**

| Field | Your input | Notes |
|---|---|---|
| Mission number | `3` | becomes `mission-3`, file `src/data/mission-3.ts` |
| English title | | shown as `Mission 3: <title>` |
| German title | | |
| Mission type | | Secret Message / Escape Room / The Test / Chase Scene |
| Leading characters | | from: Adrian Finch, Director Magnus Vale, Vivienne Vale, Wren & Wesley, Zara. New names need a colour in `StoryPanel.tsx` — say so. |
| Grammar focus | | e.g. "can / can't + do/does questions" |
| Teaser for the next mission *[optional]* | EN: <br> DE: | one line, shown on the complete screen. **This file is where the teaser lives** — `hub-copy-draft.md` no longer carries teasers (decision 11), so write it here and I ship it in `mission-N.ts`. **Never name the next mission** by number or title (decision 9) — hint at it instead, so it survives a reorder |

---

## 1. Story framing **[required]**

Give me the story in whatever prose you like — I split it into the story panels myself.
The structure I need to fill is: one cold-open scene, one short intro scene per vocabulary pack,
one bigger middle scene (the "listening"/puzzle scene), one scene before the grammar block,
and one closing scene before the final challenge.

### 1a. Cold open **[required]**
What happens, who speaks, what is the mission the student is being given?

```
<your text; German translation optional>
```

### 1b. Middle scene **[required]**
The scene that the comprehension questions are about. 4–8 sentences with 3–4 facts that are
clearly checkable (who did what, what was found, what the warning was).

```
<your text>
```

### 1c. Closing scene **[required]**
How the mission ends, before the final challenge.

```
<your text>
```

### 1d. Small connective scenes *[optional]*
One or two sentences each, for the moment before Pack A / Pack B / Pack C / the grammar block.
Leave empty and I write them in the voice of the leading characters.

```
before Pack A:
before Pack B:
before Pack C:
before grammar:
```

---

## 2. Vocabulary **[required]**

Three packs, 8–10 words each (missions 1–3 use 10/10/10 or 8/10/10). One row per word.

`type` tells me how the word is drilled; leave it empty and I follow the mission-1/2 default
(Pack A = flashcards + fill-the-gap, Pack B = flashcards + multiple choice, Pack C = flashcards + speed round).

**Each pack's name is also its theme** on the Dashboard's by-theme pane, so make it say what the
pack is about — "Clothes and Bargains", "Results and Fair Play" — rather than "Pack B words".
Packs B and C additionally get a carrier sentence per word; I draft those into
`mission-N-sentences.md` for you to edit.

### Pack A — <pack name EN> / <pack name DE>

| EN word or phrase | DE meaning(s) | also accept (DE variants) | example sentence for fill-the-gap *[optional]* |
|---|---|---|---|
| | | | |
| | | | |

### Pack B — <pack name EN> / <pack name DE>

| EN word or phrase | DE meaning(s) | also accept | multiple-choice distractors *[optional]* |
|---|---|---|---|
| | | | |

### Pack C — <pack name EN> / <pack name DE>

| EN word or phrase | DE meaning(s) | also accept | |
|---|---|---|---|
| | | | |

**Casing matters** (the app shows "Correct answer: …" verbatim): German nouns capitalised
(`Schlüssel`), German verbs/adjectives lowercase (`klettern`, `mutig`), English words lowercase.
Umlauts and ß are normalised automatically (`schluessel` = `Schlüssel`), and single typos in words
of 5+ letters are accepted — you do not need to list those variants.

---

## 3. Grammar block **[required]**

| Field | Your input |
|---|---|
| Rule in one or two lines, English | |
| Same in German | |
| 4–6 example sentence pairs (EN / DE) | |
| The 2–4 words the student picks between | e.g. `can` / `can't` / `do` / `does` |
| Theme name for the Dashboard | e.g. `Simple past`, `Prepositions in questions`. Reuse an existing mission's theme where the topic is the same, so the two missions show as one row. |

Then 5–7 gap sentences for the choice exercise *[optional — I draft them from the rule and your vocab]*:

| Sentence with `___` | correct word | why (one line, for the feedback) |
|---|---|---|
| | | |

And 3–4 sentences for the drag-the-tiles exercise *[optional]*:

| Target sentence EN | DE translation |
|---|---|
| | |

---

## 4. Comprehension questions for the middle scene *[optional]*

Three questions plus one bonus. Leave empty and I write them from section 1b.

| Question | correct answer | 3 wrong options | bonus? |
|---|---|---|---|
| | | | |

---

## 5. Scoring *[optional]*

Default, matching missions 1–3 (I compute the totals and the score table myself):

- flashcards: 1 point per word
- speed round: 1 point per word
- everything else: 3 points per item
- comprehension: 4 points per item, bonus question 3 points, flagged separately

Tell me here only if you want to deviate, or if you have a fixed score table from a teaching script
that I must match exactly.

---

## 6. Source script

If a teaching script for this mission already exists under
`docs/source-material/missions/`, name it here and say whether it is
binding (I follow its wording and score table) or just inspiration.

```
script:
binding? yes / no
```

---

## 7. Phase beat lines **[required]**

The card between two phases shows the points for the phase just finished plus
**one line underneath, spoken by this mission's guide** — whose name is shown
above it. A child meets this card six times per mission, so these four lines
are seen more often than anything a character says on the Hub.

Decided 5 Dec 2026: **each mission has its own guide's lines**, English
only, speaker named. The lines for the shipped missions are in
their data files (`beatLines` in `src/data/mission-N.ts`) — read a couple
before writing these, so a new mission sounds like the others.

The guide is normally whoever introduces this mission on the Hub
(`designs/hub-copy-draft.md`, section 2). Keep each line to a two-second read.

**The one hard rule:** the "weak phase" line grades **the phase, not the
child** (PRD §9.10, rule 3). No "not your best work", no "you need more
practice", and never an offer to replay a single phase — only a whole mission
can be replayed, through the Hub.

Leave this empty and the mission falls back to neutral chrome with no speaker,
which works but wastes the character.

```
guide:
all correct:
mostly correct (70–89%):
weak phase (below 70%):
story-only phase, nothing to score:
```

---

## 8. Anything else

Open questions, jokes you want kept, words you want re-used from an earlier mission, things to avoid.

```
```

---

### Reminder for me, not for you
- Never use the protected name; use "the Academy" / "Meriwood Academy".
- Append the mission to `missions` in `src/App.tsx`.
- Score-table labels must match exercise labels (or be the prefix before ` — ` for grouped rows);
  `maxPoints` sums non-bonus points only.
- Run `npx tsc -b` (not `--noEmit`: the root tsconfig is references-only and checks nothing)
  and `npx vitest run`, then QA per `TESTING.md`.
- Check the new words, props and grammar against `tasks/mission-input/series-bible.md`, and update it.
