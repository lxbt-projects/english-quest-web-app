---
name: mission-writer
description: Draft a new English Quest mission end to end, carry the author's edits from a mission-N-edit.md file back into the shipped data, or review the missions that already ship and rewrite what is weak. Use whenever a mission is being written, revised, re-scored, re-voiced or judged — "write mission 6", "I edited mission 3", "review missions 1-5", "what is wrong with the opening scenes", "add a vocabulary pack", "change the grammar focus", "fix the teaser" — and for anything that touches src/data/mission-N.ts, tasks/mission-input/, the series bible, or a mission's score table. Use it even when the request sounds like plain editing or feedback on a story, because the story, the vocabulary and the exercises are one object here and changing a scene reaches its exercises. Not for app code, Hub or Welcome copy, or the Dashboard.
---

# Mission writer

Three jobs, one pass each:

| Mode | When | Pipeline |
| --- | --- | --- |
| **A — draft** | a new mission, from as little as a premise | `pipeline.md`, Mode A |
| **B — apply an edit file** | the author has edited `mission-N-edit.md` | `pipeline.md`, Mode B |
| **C — review and rewrite** | "what is wrong with missions 1–5?" — audit what ships, propose, install what he approves | `pipeline.md`, Mode C |

All three end with the same artefacts in agreement — the edit file, the data
file, the review record — plus a green `npx tsc -b` and `npx vitest run`.

**Modes A and C both stop and wait**, A after the story variations (step 1b),
C after the proposed panels (step 4). Drafting against a premise the author has not
picked, or rewriting a scene he would have kept, wastes his review — and the
review is the scarce thing, not your time.

The missions already work. Four things cost the author time, in this order:

1. **A premise he never picked.** Mode A's step 1b exists for this.
2. **Flat scenes** — correct prose spent on the wrong things. He rewrote all
   nine panels of Mission 6's first draft, and every check in this file passed.
   `story.md` Part 3 is the fix.
3. **Consequences not followed** — a moved scene whose questions stayed behind.
   The consequence table in `craft.md` is the fix, and it is wider than it
   looks: a scene's nouns, a drilled tense, a pack word with only one home.
4. **Being told what is wrong without being told what it costs.** A finding
   priced in the same breath ("one grammar item and nothing else") is a
   decision he can make; an unpriced one is a question he has to send back.

## Scripts — run these rather than writing them

```bash
npx vite-node scripts/dump-panels.ts -- 1 4   # every story panel, in play order (--de for German)
npx vite-node scripts/check-panels.ts         # the mechanical story checks; exit 1 on errors
npx vite-node scripts/bible-words.ts          # series bible §1, and every word drilled twice
```

They were throwaways three times before they were kept, so reach for them
first. `check-panels.ts` settles the checks a regex can settle — line breaks
inside sentences, panels written as scripts, narration talking to the player,
past-tense drift, a closing sentence reused by two missions — which is what
frees your attention for the ones it cannot see: whether a panel's one moment
has the most words in it, whether a line passes the swap test, whether the
German is any good.

A clean run is not a finished mission. It means the cheap mistakes are gone.

## Five references, and what each decides

| File | Decides |
| --- | --- |
| `references/pipeline.md` | the order of work, both modes, and the series bible |
| `references/story.md` | what may happen, what each section owes, where a panel's words go |
| `references/voice.md` | the sentence: nine measured facets, plus what to take from Rowling |
| `references/cast.md` | how each of the five speaks, and the swap test |
| `references/craft.md` | vocabulary, grammar, scoring, data contracts, the consequence table |

Read first, every time: `AGENTS.md` (the naming/IP policy and the privacy guard
are not negotiable), `tasks/mission-input/series-bible.md` (what is already
drilled, held, known and taught), and
`tasks/mission-input/MISSION-INPUT-TEMPLATE.md`.

An existing mission is the best reference there is: Missions 3 and 5 are the
structural template (134 + 3 bonus, seven phases), Mission 4 when the score
table is different, **Mission 6 for prose the author has already passed his hand
over.**

## Mode C — review what ships, propose, install

Full pipeline in `pipeline.md`. The shape: read **all** the prose at once
(`dump-panels.ts`) before judging any of it, because the findings worth having
are patterns across missions and a pattern is invisible one mission at a time.
Write the findings down before writing any fix. Price every proposed rewrite
against the consequence table *before* proposing it. Write the replacement
panels out in full, in a file the author can edit in place — then stop. Install what
comes back, mission by mission, consequences with each one.

A guardrail break (`story.md` Part 1) is rewritten and shown as a rewrite.
Everything else is offered, with the rule it comes from named, so he can wave
any of it off without re-arguing the rule.

## Mode A — draft a new mission

Input can be as little as a premise. Everything not given is invented, and
everything invented is listed in the review record so the seams are visible.

**Two things happen before a single line of mission data is written**
(`pipeline.md` steps 0 and 1b, both blocking):

1. **Survey and vary.** Read what the shipped missions already are, and differ
   from the one before on at least two axes — time of day, place, mood, who
   leads, kind of challenge. Then say which open thread from the bible this
   mission uses and which it leaves alone.
2. **Align with the author.** Two or three story variations, the vocabulary (his
   must-have words plus yours, marked), the grammar focus — in
   `mission-N-input.md` and in the message. Then wait. A premise the author has not
   picked is not a premise. If the mission needs an earlier mission's ending
   changed, ask that too, with both options.

Output: `mission-N-edit.md`, `src/data/mission-N.ts` registered in
`src/App.tsx`, `mission-N-review.md`. Then the Hub blurb
(`designs/hub-copy-draft.md` first, then `src/data/hubCopy.ts`), the "More
missions" condition, the `guideLines.afterDone` handover from the mission
*before* it, any new speaker's colour and portrait, and the bible.

Follow `pipeline.md` step by step. Do not start at the exercises.

## Mode B — apply an edit file

The mode that failed most often by hand, so it is a checklist, not judgement.
Full version in `pipeline.md`; the short form:

1. `npx vite-node scripts/make-edit-file.ts -- N` into a scratch copy (**never
   for Mission 4**) and diff the author's file against it.
2. Apply each change to `src/data/mission-N.ts`.
3. **Follow every consequence** — `craft.md`, "Consequence table". A changed
   scene reaches its comprehension questions, its carrier sentences and any
   grammar item quoting it.
4. Fix English errors in his prose silently; list every one in the review record.
5. `npx tsc -b`, `npx vitest run`, changelog, bible.

Carrier sentences are edited in `mission-N-sentences.md`, never in the edit
file, and copied back with `python3 scripts/apply-sentences.py N`.

## Blocking checks — run against your own output before showing it

A draft that fails any of these is rewritten, not explained.

1. **Guardrails** (`story.md` Part 1): no shame, no audience, no humiliation;
   conflict repaired inside its own scene; praise names effort, never talent;
   every grammar point modelled wrong by a character first. Emotion vocabulary
   child-sized — *very angry*, not *furious*.
2. **Story** (`story.md` Parts 2–3): stakes are secrets, locks and darkness,
   never danger; nobody goes anywhere alone without a line saying who went with
   them (which is not the same as needing all five — a two-hander is a shape);
   present tense in every panel, and **the set-pieces are where drafts drift
   into the past**; one image per panel; one mission, one lack. Every panel's one moment that matters has the most words
   and the most concrete detail in it; no prop earns words unless it carries
   plot or feeling; no sentence explains the one before it; one plainly named
   feeling at the peak. Answer Part 3's four questions panel by panel.
3. **Voice** (`voice.md`): median sentence ~10 words with short punch lines;
   action beats, not speech verbs; concrete nouns; one deadpan aside per scene;
   a scene ends on an object or a named event, the mission's last panel on the
   feeling. One pair of eyes — no panel knows more than Adrian can see or hear,
   and no panel talks to the player ("you need to know the words of the
   night"). No adverb-laden speech tags, no participial pile-ups, no omniscient
   aside (Part 2's refusals), no panel written as a script (`Wren:` / `Wesley:`).
4. **Cast** (`cast.md`): every line passes the swap test — give it to another
   character and it must stop working. Nobody got a description paragraph. The
   twins got a joke, Vivienne arrived with her point, Zara's lines stayed short,
   Vale said less than anyone and left, Adrian asked the child's question.
5. **Continuity** (`pipeline.md`, "Continuity"): no word drilled twice
   anywhere; no prop handed over twice; nothing revealed that is already known;
   no fact invented that contradicts the Hub; **no closing sentence reused from
   another mission's closing** — two missions once ended on "proud, and very,
   very tired". The bible is updated before the run is called finished.
6. **Data contracts** (`craft.md`): score-table labels match exercise labels,
   `maxPoints` sums non-bonus points, item ids unique inside the mission, every
   pack word appears somewhere, the learning summary's stated count matches the
   words listed. Every sentence-builder bank holds at least one decoy, drawn
   from the mission's own grammar lesson, and no decoy builds a second sentence
   that is also correct English. No sentence-builder's `feedback.wrong` repeats
   the answer — the app already prints it — so each one says why instead.
7. **IP**: the protected name appears nowhere — prose, identifiers, file names,
   review records, commit messages.
8. **Agreed**: the story variation, the vocabulary and the grammar focus are
   the ones the author picked, and the input file records them. A draft built on an
   unagreed premise fails this however good it is.
9. **Tests**: `npx tsc -b`, `npx vitest run` and `check-panels.ts` all green.
   `src/data/missionTotals.test.ts` is the proof that the scoring agrees, and
   `src/data/missionTiles.test.ts` the proof that the word banks are solvable,
   carry decoys, and are not given away by their own feedback.

## German

Draft all German yourself and say plainly in the review record that the German
is yours and is the first thing to check. Never leave it out, never present it
as verified. Story German sits behind "Auf Deutsch zeigen", grammar German sits
under the English, status words stay English.

## What this skill does not touch

App code, the Dashboard, the progress and tracker files, Welcome/Hub layout.
A mission change that seems to need one of those is a finding for the review
record, not an edit.
