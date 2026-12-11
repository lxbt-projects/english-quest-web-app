# Copy & UX Writing, English Quest Web

Project-specific. Replaces the generic starter file for this project only.

Load when: writing or reviewing any user-facing string, and always when
deciding how German appears next to English.

Canonical owner: this file for the model, `AGENTS.md` ("Bilingual UI")
for the component-level contract. The audience is German-speaking
Gymnasium Grade 5 students, age 10 to 12.

## The bilingual model

The app is in English. German is a scaffold, not a second interface
language. The shipped mission components already encode a consistent
logic; these rules name it so the hub follows the same one.

There are two methods, plus one deliberate absence.

**Method A, always paired.** English first, German directly below in
italic grey. Used where not understanding the German would stop the child
from acting. Today: grammar rule text (`introTextDe`, `ruleSummaryDe`),
mission titles and subtitles, and the gating line on a locked mission row.

**Method B, reveal on demand.** English shown, German behind a control
the child chooses to press — "Auf Deutsch zeigen" at panel scale, the ⓘ
`BilingualTooltip` at line and word scale. Used where the English text is
itself the learning material. Today: story panels (`textDe`) and
exercise instructions (`instructionDe`).

**English only.** Feedback messages after an answer. The child has
already acted, the strings are short, and a translation at that moment
teaches nothing.

### rule/copy-no-global-language-switch

- **Scope:** the whole app.
- **Rule:** there is no global EN/DE toggle anywhere in the chrome.
  German is reached only through Method A pairing or Method B reveal.
- **Why:** a global switch would let a child run an English learning app
  entirely in German, which defeats the product. It also creates a third
  bilingual pattern competing with the two that already exist in the
  missions.
- **Exceptions:** none.
- **Source:** accepted, design review of 13 Sep 2026. The author: "remove the
  EN/DE, the app is in English."
- **Bad:** an EN/DE control in the hub header and in the mission header.
- **Good:** the character's speech has an "Auf Deutsch zeigen" reveal;
  nothing else offers a language choice.

### rule/copy-method-follows-whether-german-unblocks-an-action

- **Scope:** any new string, on any surface.
- **Rule:** pair the German (Method A) when not understanding the string
  would stop the child from doing the right thing. Use reveal (Method B)
  when the English is the thing being learned. Leave German out when the
  string neither blocks nor teaches.
- **Why:** this is the logic the mission components already follow;
  stating it stops each new screen from re-deciding it. Pairing every
  string would double the vertical height of the mission list and bury
  the content.
- **Exceptions:** exercise instructions, see
  `rule/copy-exercise-instructions-reveal-german`.
- **Source:** accepted, derived from the shipped conventions documented
  in `AGENTS.md` ("Bilingual UI") and confirmed in the design review of
  13 Sep 2026.
- **Bad:** "Done / Fertig", "Replay / Nochmal", "All missions / Alle
  Missionen" pinned to every row and header.
- **Good:** a locked row reads "Mission 4 — The Hidden Room" with "Finish
  Mission 3 to open" paired in German, because that string is the gate. The "Done"
  marker on a finished row stays English, because nothing depends on
  reading it.

### rule/copy-exercise-instructions-reveal-german

- **Scope:** the instruction line above an exercise (`instruction` /
  `instructionDe`), on every exercise type.
- **Rule:** the English instruction is shown; the German sits behind the
  ⓘ `BilingualTooltip` beside it. It is not paired below the line.
- **Why:** the instruction is short, repeats across the mission, and is
  itself English the child is meant to read. Pairing it put a grey German
  sentence above every single question — the scaffold became the loudest
  thing on the screen, and a child who no longer needs it cannot turn it
  off. The ⓘ keeps the help one press away for the child who does, and
  the reveal control is one the app already teaches in story panels.
- **Exceptions:** an instruction that gates something the child cannot
  recover from would be paired. None exists today.
- **Source:** accepted, 12 Nov 2026. Raised as a finding in the design
  review of 12 Nov 2026 (finding 8) on the grounds that it contradicted
  `rule/copy-method-follows-whether-german-unblocks-an-action`; the author
  confirmed the tooltip is deliberate and the rule is what changes.
- **Bad:** every question carrying "Ich zeige dir das englische Wort.
  Schreibe die deutsche Bedeutung." in grey italic under the instruction,
  for all nine items of the pack.
- **Good:** "I show you the English word. Type the German meaning." with
  an ⓘ next to it that reveals the German on press.

### rule/copy-character-speech-uses-method-b

- **Scope:** the Hub's character column, for every character and every
  progress state, and the Director's opening speech on the Welcome
  surface.
- **Rule:** the character's speech is narrative, so it follows the story
  panel pattern: English shown, German behind "Auf Deutsch zeigen".
- **Why:** the speech is the same kind of text as a story panel, and
  making it the same interaction means the child learns one control
  rather than three. It also keeps the column short by default.
- **Exceptions:** none.
- **Source:** accepted, design review of 13 Sep 2026. The author: "I like the
  expandable German for the text on the left."
- **Bad:** the opening speech shown in both languages stacked, pushing
  sign-up and name selection below the fold.
- **Good:** the Director's welcome in English with a reveal control,
  matching `StoryPanel`.
- **Note:** `StoryPanel` resets `showGerman` via `useEffect([text])` on
  each new panel. The character column should reset the same way when the
  speaker or the progress state changes, or a child who revealed German
  once will find the column already expanded on their next visit.

### rule/copy-messenger-line-never-promises-a-locked-row

- **Scope:** any character line that refers to a mission.
- **Rule:** an imperative pointing at a mission ("this is your next
  mission, go") may only ship when that mission is genuinely open in the
  same state. Otherwise the line promises without instructing.
- **Why:** the character is the app's voice of authority. A child who
  follows an instruction and finds a locked row learns that the character
  can be ignored.
- **Exceptions:** none.
- **Source:** accepted, design review of 13 Sep 2026, alongside
  `rule/nav-messenger-brings-the-unlock`.
- **Bad:** Vivienne's arrival line shipping before Mission 3 data exists.
- **Good:** end-of-content copy that anticipates without pointing, for
  example "You cleared the Director's jobs. Mine aren't ready yet."

### rule/copy-character-voice-uses-contractions

- **Scope:** character speech only, not instructions or UI chrome.
- **Rule:** characters speak with contractions. "You're late", not "You
  are late".
- **Why:** the uncontracted form reads as a textbook, which is the
  register the story framing exists to escape. It also models natural
  spoken English, which is the target skill.
- **Exceptions:** the Director's formal register may drop contractions
  deliberately where the stiffness is the characterisation. That is a
  choice per character, recorded in
  `docs/product/characters.md`, not a default.
- **Source:** proposed, from the design review of 13 Sep 2026. Not yet
  confirmed by the author.
- **Bad:** "You are late. This is your next mission."
- **Good:** "You're late. This is your next mission. Go."

### rule/copy-naming-ip-policy

- **Scope:** every user-facing string, identifier, filename, and commit
  message.
- **Rule:** never use the inspiration series’ German title (the exact string
  is recorded in `.git/info/private-words`, never in the repository). Use "the
  Academy", "Meriwood Academy", or "academy for master thieves".
- **Why:** the name is copyright-protected and is inspiration only.
- **Exceptions:** none.
- **Source:** accepted, restated from the Naming and IP Policy in
  `AGENTS.md`. Recorded here because it is a copy rule and this is the
  file a copy review loads.
- **Bad:** any direct use of the protected name.
- **Good:** "Welcome to the Academy".

### rule/copy-plain-language

- **Scope:** any user-facing copy.
- **Rule:** no internal field or status names in the UI, and no register
  above the target reading level. The intro copy is the first English a
  child meets and must not be harder than the mission content that
  follows it.
- **Why:** the shipped welcome speech ("possesses heart and cleverness",
  "step through doors most will never see") sits above the level of the
  mission titles it introduces, which inverts the difficulty curve at the
  exact moment a child decides whether this is for them.
- **Exceptions:** a deliberately ornate line from a character whose
  register is the point, provided a Method B German reveal is available.
- **Source:** accepted for the field-name half, carried from the generic
  starter rule. The reading-level half is proposed, raised in the design
  review of 13 Sep 2026 and not yet resolved against a stated CEFR
  target.

## Open decisions

- **Target level for chrome and narrative.** No CEFR level is recorded
  anywhere in the repo. Until one is, "too hard" is a matter of taste
  rather than evidence.
- **Whether status words are ever paired.** The rule above says pair only
  gating strings. This has not been tested with a real child.
- **Returning-visit lines for the Director.** Three of the four character
  column states have no copy written yet, and the resume line is the one
  a child will see most often.

## Coverage gaps

- Tone difference between a wrong-answer message and an encouragement
  message: undocumented.
- Whether German ever appears in `MissionComplete` score labels or the
  CSV export: undocumented.
- Audio. Several designs assume a "hear it again" control; no copy or
  behaviour convention exists for it.
