# Navigation & Page Structure, English Quest Web

Project-specific. Replaces the generic starter file for this project only.

Load when: reviewing, shaping, or hardening navigation, information
architecture, entry points, mission selection, or movement between the
hub and a mission.

Canonical owner: this file, together with `AGENTS.md` and the
"Implementation Decisions Made During Development" table in
`README.md`. Where this file and `AGENTS.md` disagree on a user-facing
behaviour, this file wins and `AGENTS.md` should be updated to match, per
the CRITICAL note in `AGENTS.md`.

Product context that constrains every rule below: static React SPA, no
backend, no auth, no router. Mission selection lives in `App.tsx` and is
mirrored to `?mission=<id>`. Entering a mission `pushState`s, so the
browser's own Back button leaves the mission for the Hub rather than the
app; leaving clears the parameter.

The Welcome surface carrying sign-up and name selection is a planned
change to that architecture, not a description of it. Until the scope of
"sign-up" is settled (see Open decisions), treat every rule that depends
on knowing which child is playing as provisional.

## Rules

### rule/nav-three-surfaces

- **Scope:** the whole app.
- **Rule:** there are exactly three user-facing surfaces. **Welcome**,
  reached only on a child's very first entry, carrying the Director's
  opening speech, sign-up, and name selection. **Hub**, the landing
  surface on every entry after that, with the character column and the
  mission list. **Mission**. A child passes through Welcome once; from
  then on the app opens on the Hub.
- **Why:** first entry has jobs no later visit has, and they need room:
  establishing who the child is, and setting up the story before any
  mission choice would mean anything. Keeping them on their own surface
  stops the Hub from carrying onboarding that is dead weight from visit
  two, and stops the Welcome from showing a mission list the child has no
  basis to choose from yet.
- **Exceptions:** the mission complete screen is a terminal state of the
  Mission surface, not a fourth surface. Returning to Welcome after setup
  is an explicit reset, not ordinary navigation.
- **Source:** accepted, review comment on this file. Overrules the
  two-surface rule proposed in the design review of 13 Sep 2026, which
  had folded the welcome speech into the Hub's character column.
- **Bad:** a returning child landing on a page with the full welcome
  speech and a name field.
- **Good:** first run is Welcome, then Hub, then Mission; every later run
  opens on the Hub.
- **Open:** what happens if a child abandons Welcome partway, before name
  selection completes.

### rule/nav-character-slot-tracks-progress

- **Scope:** the hub's left column.
- **Rule:** the character column is a pure function of mission progress.
  It has four states: nothing started (Director Magnus Vale, a short line
  picking up from the Welcome surface, never the welcome speech again),
  mission in progress (Magnus, short resume line), some but not all
  missions done (Magnus, points at the remaining one), all current
  missions done (the next messenger, currently Vivienne, brings the
  unlock). The column shows, top to bottom: the speaker's portrait, their
  name, one line, and the "Auf Deutsch zeigen" reveal. One line, said
  once — no heading repeating its opening words.
- **Why:** the character is the product's main motivational device and
  the only element that can change without restructuring the page. It is
  also the cheapest way to make a return visit feel different from a
  first visit.
- **Exceptions:** none.
- **Source:** accepted, design review of 13 Sep 2026. The author: "I like the
  proposed character slot as a mission state."
- **Amended 1 Nov 2026:** portraits added, and the bold heading above the
  line removed because it repeated the line's first words ("You're late."
  over "You're late. Mission 3 is…"). See `hub-copy-draft.md`, decisions
  16 and 17.
- **Bad:** re-showing the first-visit welcome to a child on their fourth
  session, or a heading that says again what the line is about to say.
- **Good:** a returning child sees a one-sentence resume line, never the
  full welcome again.

### rule/nav-messenger-brings-the-unlock

- **Scope:** unlocking any new mission.
- **Rule:** finishing the currently open set of missions reveals the next
  real mission as open, and a new character arrives to deliver it. The
  locked rows move down to guard the mission after that. This is the
  standing pattern for every future unlock, not a one-off for Vivienne.
- **Why:** a character who points at a door that does not open breaks
  trust the first time a child clicks. Tying the arrival to a real unlock
  makes the reward legible without any explanatory copy.
- **Exceptions:** when no further mission content exists, the messenger's
  line must promise without instructing. Never an imperative pointing at
  a locked row.
- **Source:** accepted, design review of 13 Sep 2026. The author confirmed
  Vivienne's arrival is the unlock and that this is the dynamic for any
  next mission.
- **Bad:** Vivienne says "this is your next mission, go" above a row
  labelled Locked.
- **Good:** Vivienne arrives, Mission 3 is open, Mission 4 and More
  missions sit below it locked.

### rule/nav-missions-keep-their-order

- **Scope:** the hub's mission list.
- **Rule:** missions stay in mission-number order. A newly unlocked
  mission does not move to the top. Attention is pulled with visual
  emphasis instead: an active frame and a bold title on the newly open
  mission, regular weight and reduced prominence on completed ones.
- **Why:** reordering the list breaks the spatial memory a child builds
  across sessions, and a numbered curriculum that reorders itself reads
  as unstable. Emphasis achieves the same attention without moving
  anything.
- **Exceptions:** none.
- **Source:** accepted, design review of 13 Sep 2026. The author: the new
  mission "should stay in order (meaning 3rd place) with a graphic
  element to pull attention to it."
- **Bad:** sorting the list so the active mission is always row one and
  completed missions sink below it.
- **Good:** Mission 1 done, Mission 2 done, Mission 3 open and framed,
  Mission 4 locked, More missions locked, in that fixed order.

### rule/nav-locked-rows-state-their-condition

- **Scope:** any locked row in the mission list.
- **Rule:** a locked row stays fully readable — number, title, and its
  one-line teaser, in both languages — and carries a Locked chip in the
  action column. It names its condition in words when the condition is
  not simply "finish the mission before this one": that is the planned
  "More missions" row, which reads "Finish Mission 5 to open". Dimming
  alone is never a state.
- **Why:** a lock with no stated condition reads as broken rather than as
  a goal. Once every row is a real mission in a fixed, strictly ordered
  list, the condition is the same sentence on every row, and repeating it
  five times teaches nothing while pushing the teaser — the part that
  makes the row a goal — out of sight.
- **Exceptions:** none. "Readable" is the floor: a row that shows only
  the word Locked still breaks this rule.
- **Source:** accepted, design review of 13 Sep 2026. **Amended 1 Nov
  2026** to match the shipped Hub, once Missions 1–5 all had content and
  unlocking became purely positional. The original wording required the
  condition on every locked row and was written when locked rows were
  placeholders for missions that did not exist.
- **Bad:** a greyed row reading only "Locked".
- **Good:** "Mission 4 — The Hidden Room · A room nobody knows." with a
  greyed Locked chip; and "More missions · Finish Mission 5 to open".

### rule/nav-one-action-box-per-row

- **Scope:** the action column of every row in the mission list.
- **Rule:** every row ends in one box of the same size, whatever the
  row's state. It reads **Start** (open), **Continue** (in progress),
  **Play again** (done), or **Locked**. The Locked one is inert — not a
  button, not clickable, no hover — and the other three are the same
  amber button.
- **Why:** a column of boxes that change size and shape by state makes
  the list read as several different kinds of thing, and the child's eye
  has to re-find the action on every row. A locked row that renders a
  working button is worse than inconsistent: before this rule shipped, a
  locked mission offered a live "Start" that did nothing, which is the
  broken-feeling the locking model exists to avoid.
- **Exceptions:** none.
- **Source:** accepted, 1 Nov 2026, reviewing the shipped Hub:
  "the buttons on the all missions hub are not standardized in size,
  always say start instead of locked when being locked". "Play again" was
  confirmed over a fourth state-less "Start" in the same review.
- **Bad:** a small outline button on done rows, a large filled one on
  open rows, and a pill chip on locked ones.
- **Good:** four identical boxes down the column, three amber and one
  grey.

### rule/nav-gating-enforced-not-decorated

- **Scope:** mission entry by any route, including `?mission=<id>`.
- **Rule:** a locked mission must be unreachable, not merely un-clickable
  in the list. The registry lookup in `App.tsx` checks progress before
  mounting `MissionFlow` and falls back to the hub when the requested
  mission is locked.
- **Why:** mission selection is mirrored into a URL parameter and links
  are shareable, so visual gating in the list is bypassed by editing the
  address bar or reusing an old link. A lock that can be walked around is
  not a lock.
- **Exceptions:** the `?dev=1` preview path is explicitly exempt.
- **Source:** accepted, derived from the mission-selection mechanism
  documented in `AGENTS.md` (App Entry Flow) plus the locking model
  agreed 13 Sep 2026.
- **Bad:** `?mission=mission-4` mounts Mission 4 while the hub shows it
  as locked.
- **Good:** `?mission=mission-4` on a fresh profile lands on the hub with
  Mission 4 still locked.

### rule/nav-exit-is-labelled-and-always-visible

- **Scope:** the mission surface.
- **Rule:** a mission always shows a persistent exit that names its
  destination ("All missions"), in the same header position on every
  segment type.
- **Why:** this is a desktop app, so the browser back button is not a
  guaranteed escape. Without a labelled exit a child who wants to stop
  has no move that is not closing the app.
- **Exceptions:** none. The mission complete screen has its own return
  action and does not need a second one.
- **Source:** accepted, design review of 13 Sep 2026. The author: "Navigation
  back is missing and should persist to prevent getting stuck."
- **Bad:** a bare left-chevron icon, or no exit at all on exercise
  segments.
- **Good:** "All missions" with a back arrow, pinned left in the mission
  header, present on story, grammar, and exercise segments alike.

### rule/nav-progress-is-the-path-indicator

- **Scope:** the mission surface.
- **Rule:** hub, mission, segment is three levels deep, so the mission
  header must show position as well as an exit. The existing
  `ProgressBar` (phase dots plus item counter) satisfies this. Do not add
  a literal breadcrumb trail.
- **Why:** a path indicator is required past two levels, but a clickable
  breadcrumb chain is an adult convention and would read as navigation a
  ten-year-old is expected to operate.
- **Exceptions:** none.
- **Source:** accepted, combining the generic depth rule with the
  `ProgressBar` contract in `AGENTS.md`.
- **Bad:** "Meriwood Academy > The midnight letter > Phase 3".
- **Good:** "All missions" on the left, mission title centred, "step 3 of
  7" underneath, progress bar below the header.

## Decisions

### Decision: progress and answer history live in a local mission tracker

Status: accepted, 14 Sep 2026.

Scope: identity ("sign-up"), progress persistence, answer history.

Decision: no accounts, no authentication, no data-protection layer. A
child is identified only by the profile name picked on the Welcome
surface. Progress and the full answer history are saved per profile name
in a lightweight mission tracking sheet inside the project's `results/`
folder on the author's machine. `results/` is gitignored, so tracker data never
reaches the repository.

Rationale: the app runs only on the author's local machine and is used only by
The author's own children, so accounts and data-protection handling solve a
problem this setup does not have. A sheet in a local folder is readable
without any tooling.

Evidence: The author, 14 Sep 2026: "no need for data-protection or auth as it
is only on my local machine with my kids."

What gets written to the tracker:

- every submitted answer
- every press of the in-mission Back button
  (`rule/state-back-button-in-mission-header`)
- mission resume and mission complete (proposed, needed so the Hub can
  derive mission states and locks)

Consequences:

- Diverges from the PRD: FR-9.7.1 / FR-9.7.2 (guest mode, progress only
  in the browser session, no registration flow) and §6.3 (progress lost
  on reload is acceptable). Recorded in the `README.md` decisions table;
  the PRD itself still states the old behaviour.
- A web page cannot write into a project folder on its own. Saving to
  `results/` needs a small local process next to the app (proposed: a
  Vite dev-server middleware, no new dependency). The tracker therefore
  only works when the app runs locally (`npm run dev` / `npm run
  preview`); a static deploy cannot save progress.
- "Shown only on very first entry" (`rule/nav-three-surfaces`) means
  first entry per profile name, not per device.

Exceptions: the `?dev=1` preview path does not write to the tracker.

Assumptions: several children share one machine, each under their own
profile name.

Open decisions:

- **Sheet format: decided 30 Oct 2026.** CSV (opens in Numbers and
  Excel), one file per profile under `results/profiles/`, one appended row
  per event with timestamp, profile, profile id, mission, phase, segment,
  item, event, answer given, correct, points. The author: "a csv on my machine in
  separated folder within the project but excluded from committing."
- **Companion state file: decided 31 Oct 2026 — yes, and it is the one in
  charge.** Two files per child: `<id>-<name>.json` drives the app, and
  `<id>-<name>.csv` is an append-only log the app never reads during play.

  Decided against a real sign-up arriving later. The author, 31 Oct 2026: "in the
  near future, I will add a sign up for users which requires
  authentication etc. Hence, what you build now should have this in mind."
  A JSON record is already the shape a server returns, so that move is a
  change of address rather than a rewrite; a login system also has to hold
  nested, typed data that a row of text cannot carry. And on a server, a
  log-only design would mean downloading a child's whole history on every
  page load just to decide which missions are unlocked — a cost that grows
  every month they play, where a state record stays a fixed size.

  The log is kept rather than dropped because it holds what the state file
  throws away — back presses, replayed exercises, timing — because it is
  the readable artefact the tracker was asked for on 14 Sep, and because it
  is an independent record a lost or damaged state file can be rebuilt
  from. Verified 31 Oct 2026 by deleting a state file mid-mission: the
  rebuilt file was identical to the deleted one.

  Drift is handled by direction, not by hope: only one file is ever read,
  and `/record` writes both in a single request. The state file is written
  to a temporary name and renamed into place, so a crash leaves the whole
  old file or the whole new one, never half of one.

  What this costs: two event types exist only to make the replay possible
  — `created` (brings a child's files into being, so a child who has not
  played yet still exists) and `segment` (confirms a segment finished in
  full, so `rule/state-an-exercise-scores-only-when-finished` is decidable
  from the log alone). The sheet stays narrow because the facts that never
  change — which exercise an item belongs to, what it is worth — are looked
  up in the mission data by item id rather than written into every row.

  Consequence: a hand edit to the sheet is **not** picked up, because the
  app reads the state file; it would only take effect if that file were
  lost and rebuilt. An answer to an item later removed from a mission can
  no longer be scored, and is skipped. Renaming a column breaks old sheets;
  appending one at the end does not, because the reader maps by header name.

  Superseded: on 30 Oct 2026 the sheet alone was briefly the source of
  truth. The shape that answers both "one source of truth" and "ready for
  sign-up" is one *authoritative* file plus a derived log, not one file.
- How a child switches profile from the Hub, and what happens when two
  children pick the same name. Mocked up and critiqued in review.

### Decision: mission order, unlocks, and who introduces each mission

Status: accepted, 15 Sep 2026.

Scope: the Hub's mission list and character column.

Decision:

- Locks are enabled. The mission tracker provides the persistence they
  need.
- Missions 1 and 2 are both open the first time a child reaches the Hub.
- Mission 3 opens when Missions 1 and 2 are both done. Every later mission
  opens when the one before it is done.
- Director Magnus Vale holds the character column while Missions 1 and 2
  are open and introduces both. Vivienne takes over once both are done and
  brings Mission 3 (content to come). Wren & Wesley bring Mission 4, "The
  Hidden Room".

Rationale: two open missions give a child variety on the first visit
instead of a single path they are immediately stuck in.

Evidence: The author, 15 Sep 2026: "the kid should have variety and not be
immediately trapped."

**Updated 1 Nov 2026.** Missions 1–5 all have content, so the list is one
list of five real missions plus the planned "More missions" row. Mission 3
is "Your First Competition" (not "Your First Test"), Mission 4 is "The
Hidden Room", Mission 5 is "A Special Night". Unlocking is positional:
Missions 1 and 2 open from the start, and every later mission opens when
all before it are done. The end-of-content state for Mission 3 is retired.

Consequences:

- ~~Mission 3 has no content yet, so a child who finishes Missions 1 and 2
  reaches the end-of-content state straight away.~~ Retired 1 Nov 2026;
  Mission 3 ships. Vivienne's line still follows
  `rule/copy-messenger-line-never-promises-a-locked-row`.
- In `rule/nav-character-slot-tracks-progress`, "some but not all
  missions done" now means exactly one of Missions 1 and 2.
- Copy for every state: `designs/hub-copy-draft.md` (approved 15 Sep
  2026).
- Character canon updated in
  `docs/product/characters.md`.

### Decision: desktop is the only supported surface

Status: accepted, 15 Sep 2026.

Scope: the whole app.

Decision: English Quest Web targets desktop and laptop browsers only,
matching PRD §6.1. Tablets are not designed for or tested.

Consequences: the elements that break on tablets were listed up front, so
a later move to tablets can be estimated rather than discovered.

### Decision: mission rows always show number and title

Status: accepted, 15 Sep 2026.

Scope: every row in the Hub's mission list, in every state.

Decision: a row always reads `Mission N — Title`, including locked rows,
whose title stays visible as a teaser. "More missions" is its own locked
row below the last real mission. (Titles as shipped 1 Nov 2026: Mission 3
is "Your First Competition", Mission 4 "The Hidden Room", Mission 5 "A
Special Night".) The profile name appears only in the Director's handover line
right after Welcome; all other Hub copy is generic.

Rationale: a visible title makes a locked row a goal rather than a blank.
Using the name once confirms the chosen name is linked without repeating
it in every line.

Evidence: The author, review of `designs/hub-copy-draft.md`, 15 Sep 2026.

### Decision: Hub chrome — badges, action boxes, portraits

Status: accepted, 1 Nov 2026, reviewing the shipped Hub.

Scope: the Hub's profile strip, mission rows, and character column.

Decision:

- Every mission row ends in one action box of a single size:
  `rule/nav-one-action-box-per-row`.
- The Done and In progress badges sit on their own line **above** the
  mission title, flush left with it, rather than beside the action box.
- The profile strip drops its "Who is playing" label. The name chips and
  the trailing "Playing as <name>" already say what the strip is.
- The character column leads with the speaker's portrait, cut from the
  artwork in `designs/UI_Inputs/` by `scripts/make-portraits.py` into
  `public/characters/`. A portrait fades out at its edge instead of
  sitting in a frame, so it melts into the panel; Wren & Wesley are one
  picture, not two heads side by side.

Rationale: state and title read together at the left edge, and the action
column becomes one scannable column instead of four different shapes. The
portrait gives the column the face the copy has always assumed.

Consequences:

- A character with no portrait file renders no portrait rather than a
  placeholder box, so adding a voice never ships an empty frame.
- Zara and Wren are brown-haired in the current artwork; blond variations
  need a new sheet, which is a re-run of the script and no code change.

## Open decisions

- **Backward movement inside a mission.** Partially decided 14 Sep 2026:
  an interim back control ships now and resume behaviour is settled. Its
  destination and its relation to the "All missions" exit are still
  open. See `states.md`.
- **Whether missions are ordered.** Decided 15 Sep 2026: Missions 1 and 2
  open from the start, Mission 3 after both, then one after another. See
  the decision above.
- **What "sign-up" means.** Decided 14 Sep 2026: a profile name only, no
  account. See the mission tracker decision above.
- **Progress persistence.** Decided 14 Sep 2026: the local mission
  tracker in `results/`. See the decision above.
- **Multiple children on one machine.** Confirmed 14 Sep 2026: yes, one
  profile name per child. Profile switching from the Hub is still
  undesigned.
- **Re-entering Welcome.** Nothing currently routes back to it. Whether
  that is a settings action, a reset, or impossible is undecided.

## Coverage gaps

- Deep-link structure beyond `?mission=<id>`: no convention for linking
  to a phase or segment.
- What the hub shows if a mission data file is added but has no content:
  undefined.
- Keyboard navigation and focus order: not reviewed on any surface.
