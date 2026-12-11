# States, English Quest Web

New surface file, split out of the general gap list on 13 Sep 2026.

Load when: designing or reviewing what a mission row, the character
column, or a mission segment looks like in any condition other than the
happy path.

Canonical owner: this file. State names here are the user-facing
vocabulary; see `glossary.md` for how they map to code.

## Rules

### rule/state-four-mission-states

- **Scope:** every row in the hub's mission list.
- **Rule:** a mission is in exactly one of four states: open, in
  progress, done, locked. There is no separate "new" state.
- **Why:** a fifth state would have to be cleared by something, and
  nothing in the app currently marks a mission as seen. Newness is
  already carried by a mission being the only open one, and by the
  emphasis treatment in `rule/nav-missions-keep-their-order`.
- **Exceptions:** none.
- **Source:** accepted, design review of 13 Sep 2026. The author: "mission
  states: open, in progress, done, locked (no new)."
- **Shipped shape, 1 Nov 2026.** Each state is carried by three things —
  the row's frame, a badge above the title, and the action box:

  | State | Frame | Badge above the title | Action box |
  |---|---|---|---|
  | open | amber frame, amber title | — | Start |
  | in progress | amber frame, amber title | In progress | Continue |
  | done | plain frame, grey title | Done | Play again |
  | locked | plain frame, grey title | — | Locked, inert |

  Badges name only the two states a child cannot otherwise tell apart at
  a glance. Open and locked are already distinguished by the frame and by
  the action box, so a badge there would be noise.
- **Bad:** a "New" badge that persists because nothing ever dismisses it.
- **Good:** Mission 3 is open, framed and bold; that is what makes it
  read as new.

### rule/state-done-missions-stay-replayable

- **Scope:** completed mission rows.
- **Rule:** a done mission keeps a way back into it. It is de-emphasised,
  not inert.
- **Why:** repetition is the point in a language product, and a child who
  liked Mission 1 has no other route back to it. An inert row also
  removes the only visible reward for having finished.
- **Exceptions:** none identified yet.
- **Source:** accepted, design review of 13 Sep 2026, alongside the author's
  decision that done rows use regular weight and lower prominence.
- **Shipped 1 Nov 2026:** a done row keeps the same amber action box as
  every other row, reading **Play again**, with a Done badge above the
  title. "Play again" was kept over reusing "Start", because "Start" on a
  finished mission reads as new work (1 Nov 2026).
- **Bad:** completed rows become unclickable grey text.
- **Good:** completed rows show a done marker plus a quiet replay
  affordance.
- **Open:** whether a replay rescores, and what a replay does to the
  score row and CSV export in `MissionComplete`.

### rule/state-state-is-shown-where-the-eye-already-is

- **Scope:** mission rows in the hub's list.
- **Rule:** a row's state is shown at its left edge, above the title —
  not only in the action column at the far right. The action box's label
  follows the state too, but it is never the only place the state is
  named.
- **Why:** a child scanning the list reads down the left edge. State in
  the right-hand column means crossing the row and back for every entry,
  and on a narrow column the badge and the title end up on different
  visual lines anyway.
- **Exceptions:** open and locked rows carry no badge
  (`rule/state-four-mission-states`); their state is already carried by
  the frame and the action box.
- **Source:** accepted, 1 Nov 2026: "move the badges Done, In
  Progress to the left ahead of the mission title", refined the same day
  to sit above the title rather than beside it.
- **Bad:** a Done pill tucked next to the Play again button, three
  columns away from the mission it describes.
- **Good:** DONE above "Mission 1 — The Midnight Letter", both flush
  left.

### rule/state-character-column-never-repeats-the-welcome

- **Scope:** the hub's character column.
- **Rule:** the full welcome speech belongs to the Welcome surface and is
  never shown on the Hub. Every Hub state, including nothing-started,
  gets its own shorter line.
- **Why:** re-greeting a returning child is the fastest way to make the
  app feel like it is not paying attention, and it buries the one thing
  that changed.
- **Exceptions:** none.
- **Source:** accepted, design review of 13 Sep 2026.
- **Bad:** the Director's four-sentence welcome on every visit.
- **Good:** one sentence that acknowledges where the child got to and
  points at the next row.
- **Amended:** by the author's review comment adding the Welcome surface. The
  rule's effect is unchanged; the speech now has a home rather than being
  a Hub state.

### rule/state-messenger-handover-happens-in-the-debrief

- **Scope:** the moment a new character takes over the column.
- **Rule:** a new character is introduced in the mission complete screen
  of the mission that triggered the unlock, then occupies the hub's
  column afterwards. The hub is not where the child first meets them.
- **Why:** a new character arriving is the most interesting event in the
  flow. Discovering it as a layout difference on a page already seen
  spends it for nothing.
- **Exceptions:** none identified yet.
- **Source:** proposed, from the design review of 13 Sep 2026. **Parked
  15 Sep 2026** by the author as an idea to explore later; until then the Hub is
  where a new character first appears.
- **Bad:** Vivienne silently replaces Magnus on the hub after Mission 2.
- **Good:** Vivienne appears at the end of Mission 2, then is who the
  child returns to.

### rule/state-leaving-mid-mission-is-silent

- **Scope:** exiting a mission before completion.
- **Rule:** leaving saves and returns to the hub with no confirmation
  dialog. The mission row then reads as in progress.
- **Why:** confirmation dialogs asking a ten-year-old whether they are
  sure are a poor pattern at this age, and losing several answered items
  is a worse outcome than an accidental exit that can be undone by
  clicking the row again.
- **Exceptions:** none identified yet.
- **Source:** proposed, from the design review of 13 Sep 2026. Not yet
  confirmed by the author. No longer blocked on persistence: the local mission
  tracker was decided 14 Sep 2026 (see `navigation.md`).
- **Bad:** "Are you sure you want to leave? Your progress will be lost."
- **Good:** exit returns to the hub; the row shows in progress and
  resumes where the child stopped.

### rule/state-resume-at-start-of-current-segment

- **Scope:** re-entering a mission that is in progress.
- **Rule:** the mission resumes at the start of the segment the child was
  on when they left. If that segment is an exercise, the partial answers
  given in it are thrown away and the child does the full exercise again.
  Answers from segments already completed are kept.
- **Why:** resuming mid-exercise would mean saving the item position, the
  retest queue, and half an exercise's results. Resuming per segment keeps
  the saved state small and stops a half-finished exercise from being
  counted twice in the score.
- **Exceptions:** none.
- **Source:** accepted, 14 Sep 2026.
- **Bad:** the child resumes on item 5 of 8 and items 1 to 4 are scored
  again after a replay of the exercise.
- **Good:** the child left on item 5 of 8 of "Pack A — Exercise 1",
  returns, and starts that exercise at item 1 with its earlier partial
  answers discarded.

### rule/state-back-button-in-mission-header

- **Scope:** the mission surface, every segment type.
- **Rule:** each mission screen shows a simple back control, a back arrow
  with the label "Back", at the top of the screen next to the mission's
  progress tracker. Every press is written to the mission tracker as a
  history entry (see the mission tracker decision in `navigation.md`).
- **Why:** a child must never get stuck in a mission. The visual design is
  deliberately minimal for now; alternatives are explored later.
- **Exceptions:** none.
- **Source:** accepted as the interim design, 14 Sep 2026. The author: "I
  will explore design alternatives later."
- **Bad:** a bare chevron with no label, or no back control on exercise
  segments.
- **Good:** "← Back" at the top of every story, grammar, and exercise
  screen, beside the progress tracker, and a `back` row in the tracker for
  each press.
- **Decided 30 Oct 2026 (version B of the mock-up review):** the header
  carries **two** controls, both always active and both deliberately quiet
  (small, grey, never competing with the exercise). "← Back" steps to the
  previous screen; "All missions" leaves for the Hub. See
  `rule/state-back-is-read-only` for what Back does to an answered exercise.

### rule/state-back-is-read-only

- **Scope:** every backward move inside a mission.
- **Rule:** stepping back opens an earlier screen in read-only review. Points
  already earned are locked: nothing can be re-answered and no score changes.
  An answered exercise is shown as a list of its items with the child's own
  answer, the correct answer where they were wrong, and the points given.
  "Back to my mission" returns to the live position.
- **Why:** it gives a child who read too fast a way to look again, without the
  scoring question a re-playable Back would raise. Review is the only safe
  backward move that needs no rule about rescoring.
- **Exceptions:** none.
- **Source:** accepted, 30 Oct 2026: "the back button brings you back but
  only in read mode, earned scores are locked."
- **Bad:** stepping back into a flashcard and answering it again for new points.
- **Good:** stepping back shows "letter → your answer: Brief · correct · 1/1",
  with no input.

### rule/state-an-exercise-scores-only-when-finished

- **Scope:** scoring and saving.
- **Rule:** an exercise counts only when every item in it has been answered.
  Leaving part-way through discards that exercise's answers, and the child
  plays it again in full on the next visit. Segments already finished keep
  their points. The running total in the header still counts the exercise in
  play, so a child sees points as they earn them.
- **Why:** it is the only rule that makes resume, Back and the saved sheet
  agree with each other, and it removes any chance of counting an item twice.
- **Exceptions:** none.
- **Source:** accepted, 30 Oct 2026: "if half of the mission is completed
  but not all answers, no scores are applied and the child has to do the full
  task again."
- **Bad:** leaving after 4 of 8 flashcards and keeping those 4 points.
- **Good:** leaving after 4 of 8 saves nothing for that exercise; the Hub shows
  the mission in progress and it restarts at item 1.

## Open decisions

### Backward movement inside a mission — CLOSED 30 Oct 2026

Decided: a quiet two-control header (version B) plus read-only review, i.e.
option 3 from the list below, reached through a drawn comparison of the
three versions. The rules above are
the standing guidance; the history is kept here.

Raised 13 Sep 2026. Partially decided 14 Sep 2026: a back control ships
now (`rule/state-back-button-in-mission-header`) and resume behaviour is
settled (`rule/state-resume-at-start-of-current-segment`). The author: "agree
on Back navigation across the current mission but unsure about the
design." The options below stay on file as the design alternatives to
explore later.

The hard constraint is scoring. `useMissionFlow` tracks score internally
via `getRunningTotal()` and exposes only `advanceSegment` and
`submitAnswer`. Any backward move across an already-answered exercise
either rescores it, which corrupts the total, or must be explicitly
read-only.

Options on the table:

1. **Exit only.** No in-mission back. The labelled exit plus resume is
   the whole answer. Cheapest, no reducer change, no scoring risk. Does
   not help a child who misread one story panel.
2. **Back across narrative segments only.** Story and grammar segments
   step backward freely; exercise segments do not. Matches the segment
   discriminated union cleanly, since `story` and `grammar` carry no
   score. Needs a `retreatSegment` action and a rule for what happens
   when the previous segment is an exercise.
3. **Full back, exercises read-only.** Any segment can be revisited;
   answered exercises render in a reviewed state showing the child's
   answer and the correct one, with no re-entry. Most useful for
   learning, most work, and needs an answered-items record the reducer
   does not currently keep.
4. **Clickable phase dots.** The `ProgressBar` already shows phase dots;
   completed phases become jump targets. Reuses existing chrome, but
   jumping by phase is a coarse unit and the dots are currently
   presentational only, which `AGENTS.md` states explicitly.

**In review 30 Oct 2026:** three concrete versions are drawn against the
updated design (Back A / B / C, and a comparison). The author asked for both moves to exist: step back one
screen, and leave the mission for the Hub. A = one adaptive control,
B = two controls always visible with Back greyed during exercises,
C = exit always plus Back only on story and grammar screens.
Recommendation there: C.

Earlier recommendation, superseded by that review: option 2 for the first pass,
because it solves the real complaint (a story panel read too fast)
without touching scoring, and it leaves option 3 open later.

### Other open items

- Whether a replayed mission overwrites the original score row and CSV
  export.
- Whether an in-progress mission shows how far in it got, and in what
  unit (phase, percentage, items answered).
- What the hub shows when every mission in the registry is done and no
  unlock exists. This is the end-of-content state. Since 15 Sep 2026 it
  is reachable as soon as Missions 1 and 2 are done, because Mission 3 has
  no content yet. Copy approved 15 Sep 2026 in
  `designs/hub-copy-draft.md` (Vivienne's "not ready yet" line and the
  "Coming soon" row).
- The Welcome surface's own states: in particular what a child sees if
  they abandon it before name selection completes, and whether a
  half-finished setup resumes or restarts.

## Coverage gaps

- Error states. There is no network layer, but a malformed mission data
  file or a failed CSV export has no designed behaviour.
- Loading states. Content is bundled, so there is nothing to load today.
  Revisit if mission data is ever fetched.
- Empty states beyond the two named above.
