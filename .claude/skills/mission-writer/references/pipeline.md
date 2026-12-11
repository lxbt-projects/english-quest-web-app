# Pipeline — the order of work

Do not start at the exercises. The exercises are the last thing that can be
written, because every one of them depends on a scene that must exist first.

## Mode A — premise to shipped mission

### 0. Survey what exists, and decide what must be different
Before inventing anything, write down — for yourself — what the five (or six,
or seven) shipped missions already are, and where the next one has to differ.

**Vary at least two of these against the mission immediately before it:**

| Axis | Shipped so far |
| --- | --- |
| Time of day | M1 midnight · M2 morning · M3 all day · M4 night · M5 lunch → night |
| Place | dormitory and library · a shop in the village · the hall and the sports ground · a dark corridor · the road and the village |
| Mood | mystery · comedy of manners · competition nerves · puzzle tension · fear turned into company |
| Who leads | Adrian alone · Adrian + Vivienne · Adrian + Zara · the twins · Zara |
| Challenge | follow an instruction · choose well · compete · solve a mechanism · take part in a custom |
| Archetype (PRD §8.3) | A–E; a new kind of mission needs a new archetype row |

Two night missions in a row, or two puzzles in a row, is the failure this step
exists to catch. After a night out, put the next mission in daylight. After a
mechanism, make the problem a person.

**Then decide how it connects.** List the open threads from the bible (§2 and
§3) and say, in one line each, which this mission picks up and which it leaves
alone. A thread that is picked up is *used*, not merely mentioned.

If making it work would mean **changing an earlier mission's ending**, that is
The author's decision and it is asked before any drafting — with both options
spelled out: carry the thread forward here, or rewrite the earlier ending.

### 1. Ground yourself
Read `AGENTS.md`, the series bible, the input template, and the two nearest
shipped missions (3 and 5 for the standard shape, 4 for a different score
table). Note what the bible forbids: words, props, revelations, grammar. How to
read it is the last section of this file.

### 1b. Align with the author before writing anything — blocking
**No mission data is written until the author has picked the story.** Put this in
front of them first, in `tasks/mission-input/mission-N-input.md` and in the
message:

- **Two or three story variations**, a short paragraph each, each one saying
  what makes it special, which open thread it uses, and where the grammar
  lives in the plot. Not three skins on one plot — three different shapes.
- **The vocabulary**: The author's must-have words exactly as given, plus the ones
  you would add to fill the three packs, marked as yours. Any English
  corrections to the given words are listed, not applied silently at this
  stage — the list is how the author learns what changed.
- **The grammar focus**, and the one German-interference error it fixes.
- **The open questions** that change the shape of the mission, including any
  question about an earlier mission's ending.

Then stop and wait. Drafting 1 100 lines of data against a premise the author has
not chosen wastes their review, not your time — and the review is the scarce
thing.

Once a variation is picked, fill the rest of the input file from it and carry
on. The input file is the record of what was agreed, and the review record
later says where the draft departed from it.

### 2. Spine
Three lines, written before any prose:
- **Cold open** — who gives the mission, and what is withheld.
- **Middle scene** — the three or four checkable facts the comprehension
  questions will test.
- **Closing scene** — what is answered, and the one thread left open.

Check the spine against `story.md` before continuing. A spine whose stakes are
danger, or whose hero acts alone, is rewritten here, where it is cheap.

### 3. Cast and registers
Who is in it, and what each is for — one line per character, naming the one
thing they do in this mission. Registers are fixed and specific: read
`cast.md`. A character you cannot give a job to is not in the mission.

A new character needs the author's agreement, a colour in `StoryPanel.tsx`, and a
bible entry.

### 4. Packs
Three packs of 8–10 words, each hanging off its section: Pack A off the cold
open, Pack B off the middle scene, Pack C off the closing scene and the final
challenge. Each pack is named for what it is about — that name becomes its
Dashboard theme. Check every word against the bible's no-repeat list, and give
every word a German citation form (`craft.md`).

### 5. Grammar block
One point, chosen against German interference, not yet taught (bible). Write
the rule in English and German, four to six example pairs, and — first — the
scene where a character gets it wrong and is corrected in one line
(`story.md` Part 1 §4).

### 6. Scenes
Now write the prose: cold open, one short intro scene per pack, the middle
scene, the scene before the grammar block, the closing scene, the outro.
Present tense, one image per panel, `voice.md` for the sentences, `cast.md`
for who says what and how, and **`story.md` Part 3 for where the words go** —
name each panel's one moment before you write it, and answer that part's four
questions before moving on. Everything is seen through Adrian's eyes
(`voice.md` Part 2 §1). Run the swap test as you write, not afterwards. German for
every panel as you go, not afterwards.

### 7. Exercises
Flashcards, fill-the-gap, comprehension (+ bonus), multiple choice, the two
grammar exercises, the speed round, the final challenge. Every item quotes
something that now exists. Carrier sentences for packs B and C.

### 8. Completion screen
Stamp, learning summary (word count must match the words listed), teaser (no
mission number, no title, one image), score table computed from the items.

### 9. Files
`mission-N-edit.md`, `src/data/mission-N.ts`, `mission-N-review.md`. Register
in `src/App.tsx`. Hub blurb in `designs/hub-copy-draft.md` then
`src/data/hubCopy.ts`; move the "More missions" condition forward;
`guideLines.afterDone` for the mission before it; portraits and colours for any
new speaker.

### 10. Prove it
Run the blocking checks in `SKILL.md`, then `npx tsc -b` and `npx vitest run`.
Preview the new exercises with `?dev=1&mission=mission-N&phase=…&segment=…`.

### 11. Update the bible
Words, props, knowledge, grammar, character introductions — the table at the
end of this file says what goes where. A drafting run that does not update the
bible is not finished.

## Mode B — edit file to shipped data

1. `npx vite-node scripts/make-edit-file.ts -- N` into a scratch copy (never
   for Mission 4), and diff the author's edit file against it.
2. Classify each diff: prose, word, German, points, structure. Prose changes
   are the ones with consequences.
3. Apply to `src/data/mission-N.ts`.
4. Walk the consequence table in `craft.md` for each change. This is the step
   that has failed before — a moved scene whose questions stayed behind, a
   grammar item quoting a sentence that no longer exists.
5. Fix English errors in the author's prose silently; list every one in the review
   record.
6. `npx tsc -b`, `npx vitest run`.
7. Changelog into `mission-N-review.md`, numbered, each entry saying what
   changed and why, with "(your call, <date>)" where it was the author's decision.
8. Update the bible.

## Mode C — review shipped missions, propose, then install

The mode the skill was missing. It is not Mode A (nothing is being invented)
and it is not Mode B (there is no edit file yet): The author asks what is wrong with
what already ships, and the answer turns into rewrites he approves before any
of it lands.

The expensive mistake in this mode is **discovering mid-install that an
exercise depends on the panel you just rewrote**. Steps 3 and 4 exist to make
that discovery happen while it is still free.

### 1. Read all the prose at once, before judging any of it
```bash
npx vite-node scripts/dump-panels.ts         # every panel, in play order
npx vite-node scripts/check-panels.ts        # the mechanical checks
```
Patterns are the point of this mode, and a pattern is invisible one mission at
a time. Two missions ending on the same sentence, five cold opens all ending on
dialogue, the set-pieces all drifting into the past — none of that is findable
by reading Mission 3 carefully.

### 2. Write the findings down before writing any fix
One record, cross-mission section first, then per mission, then "if only five
things get fixed". Name the rule each finding comes from, so the author can wave any
of them off without re-arguing the rule. Separate a **guardrail break** (Part 1
of `story.md` — it gets rewritten) from a **craft finding** (everything else —
it gets offered).

Do not fix anything yet. A finding the author disagrees with is cheaper than a
rewrite he has to undo.

### 3. Cost every proposed rewrite before proposing it
For each scene you want to change, walk the consequence table in `craft.md`
**now**, and put the cost in the proposal beside the panel:

- grep the scene's concrete nouns across the mission (`craft.md`, "Before
  rewriting a scene")
- check whether a grammar exercise drills a tense **on** that scene
- check whether a pack word's only home in the story is the thing you want to
  cut — if so, reach for the cheap repair instead

A proposal that says "this closing breaks a guardrail, and fixing it costs one
grammar item and nothing else" gets a decision. One that says "this closing
breaks a guardrail" gets a question.

### 4. Propose, in full, and stop
Write every replacement panel out — not a description of it — in one file the author
can edit in place. Where a change forces a structural choice (where a door
opens, whether a scene keeps its gate), give the options and recommend one.
Then wait. This is the same rule as step 1b, for the same reason.

### 5. Install, mission by mission
Apply the author's edits exactly as written; fix English errors in his prose silently
and list every one. Then per mission: the panel, its German, and every
consequence from step 3, before moving to the next mission. Finishing one
mission at a time is what keeps the consequence list honest.

### 6. Prove it, then record it
`npx tsc -b`, `npx vitest run`, `check-panels.ts`, and open the app on at least
one rewritten panel — the tests do not read prose. Then one changelog for the
whole pass (not one per mission, when the change crossed missions), pointers
into it from each mission's review record, the bible, and
`make-edit-file.ts` for 1, 2, 3, 5 **after** the data is updated.

## When something is unclear

Ask once, in the review record's "Open questions", and ship the mission with
your best choice made and marked. Do not block a whole mission on a pack name.

---

## Continuity — the series bible

`tasks/mission-input/series-bible.md`. It exists because the continuity
failures all had the same shape: a fact that no single mission file could
contradict, because it lived in a different one. A word drilled twice. Vale's
map handed over twice. An age on the Hub with no mission behind it.

### Read it before drafting

Four of the seven sections are blocking checks, not background:

| Section | Blocks |
| --- | --- |
| 1 — Words already drilled | choosing a pack word that is already drilled |
| 2 — Props and their custody | handing over a prop that has already changed hands, or inventing a second one of the same thing |
| 3 — Who knows what | revealing something a character already knows, or having them act on something they do not |
| 6 — Grammar already taught | re-teaching a point; re-using it as practice is fine |

Sections 4 (facts outside the missions), 5 (voice and Hub handovers) and 7
(timeline) are read for consistency and updated when a mission changes them.

### Update it after every run

A drafting or edit run that does not update the bible is not finished. What
changes, and where:

- a new pack → section 1, with the German citation form, and the running count
- a new object that someone keeps, or a change of custody → section 2
- anything a character learns on the page → section 3
- a new Hub blurb, condition or claim → section 4
- a new speaker, or a new `afterDone` handover → section 5
- the mission's grammar point and theme string → section 6
- where the mission sits in story time → section 7

Keep the tables; do not turn them into prose. They are read by an agent under
time pressure, and a table is checkable.

### Regenerating section 1

```bash
npx vite-node scripts/bible-words.ts            # the tables, ready to paste
npx vite-node scripts/bible-words.ts -- --dupes # just the duplicate check
```

It prints section 1 from the flashcard exercises of the registered missions and
does not write the bible, because every other section is hand-written. Paste it
over section 1 and leave the rest.

It also lists every word drilled twice. Two are known and shipped — *meet* and
*excited* — and it marks those; anything else it marks as a bug.

### When the bible and a mission disagree

The data file wins and the bible is stale. Fix the bible, and say so in the
review record — a disagreement usually means a previous run skipped step 11 above.

### What does not belong in it

Anything a mission file answers on its own: the score table, the exercise
shape, the German of a single item, the prose. The bible is cross-mission
memory, not a second copy of the missions.
