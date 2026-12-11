# Hub & Welcome copy

**What this is.** The copy the child reads on the two surfaces outside a
mission: Welcome and the Hub. It describes the **shipped state** — what is in
`src/data/hubCopy.ts` today — plus the casting overview the missions are
written against. Change copy here first, then in `hubCopy.ts`.

**What is no longer here.** End-of-mission teasers. They are authored per
mission in `tasks/mission-input/mission-N-input.md`, section 0, and ship in
`src/data/mission-N.ts` (decision 11).

How to read this file:

- `{name}` = the child's profile name. It appears **only** in the handover
  line right after Welcome; every other line stays generic (decision 1).
- Mission rows always show number and title, `Mission N — Title`, in every
  state, locked included (decision 2).
- Character speech (Welcome speech, character column) uses the **reveal**
  pattern: English shown, German behind "Auf Deutsch zeigen"
  (`rule/copy-character-speech-uses-method-b`).
- Mission titles, descriptions, and lock conditions are **paired**: German
  always visible below the English
  (`rule/copy-method-follows-whether-german-unblocks-an-action`).
- Status and action words (Done, In progress, Start, Continue, Play again,
  Locked) are
  English only. They label a state, they do not carry meaning a child needs
  German for.
- Target: short sentences a Grade 5 learner can read
  (`rule/copy-plain-language`).
- Voices follow `docs/product/characters.md`. The Director speaks in short, calm lines.
  Vivienne is dry and often uncontracted ("That is incorrect"), which is her
  character and an exception to the proposed contractions rule.

---

## 1. Welcome surface (first entry per child)

| Where / state | Mission | Character | English | German |
|---|---|---|---|---|
| Welcome speech (shipped) | — | Director Magnus Vale | Welcome to Meriwood Academy. Tonight, you step through doors most will never see — into a school of secrets, skill, and shadow. A true master thief is not merely swift of hand, but possesses heart and cleverness. The mystery begins now. If you are ready, pick your mission. Before you start: what is your name?| Willkommen zur Meriwood Academy. Heute Nacht tretet ihr durch Türen, die die meisten nie sehen werden — in eine Schule der Geheimnisse, des Könnens und der Schatten. Ein wahrer Meisterdieb ist nicht bloß flink mit den Händen, sondern besitzt Herz und Klugheit. Euer erstes Rätsel beginnt jetzt. Wählt eure Mission. Noch etwas: Wie heißt du? |
| Name field label | — | — | Your name | Dein Name |
| Name field button | — | — | Enter the Academy | Die Akademie betreten |
| After the name is entered: handover to the Hub (**the only line with `{name}`**) | — | Director Magnus Vale | Good. Very good, {name}. Your first missions are waiting. | Gut. Sehr gut, {name}. Deine ersten Missionen warten. |
| Returning child picks a name | — | Director Magnus Vale | Back again. Which one of you is it? | Schon wieder da. Wer von euch ist es? |
| Button for a child who is not on the list | — | — | Someone new | Jemand Neues |

---

## 2. Missions at a glance

Casting, continuity, and the one line each mission shows on its Hub row. The
short description is the exact shipped string (`missionBlurbs` in
`hubCopy.ts`); everything else in this table is reference, not copy to lift.

"Introduced by" is the Hub voice on that mission's row and in the character
column. "Acting" is read from the mission data, and is often someone else: the
Director hands out Missions 1 and 2 but never appears in either scene.

| # | Title (EN / DE) | Short description (on the Hub row) | Introduced by | Acting |
|---|---|---|---|---|
| 1 | The Midnight Letter / Der Mitternachtsbrief | A letter under the bed. No name on it. / Ein Brief unter dem Bett. Kein Name darauf. | Director Magnus Vale | **Adrian**, **Zara** (the library), **Vivienne** (grammar). The Director as closing voice only — "Well done. Mission 1 complete." |
| 2 | That's What Friends Are For / Dafür sind Freunde da | One shopping list. One shop. And Vivienne. / Eine Einkaufsliste. Ein Laden. Und Vivienne. | Director Magnus Vale | **Adrian**, **Vivienne** throughout. |
| 3 | Your First Competition / Dein erster Wettbewerb | One day, every talent. Show us what you can do. / Ein Tag, alle Talente. Zeig uns, was du kannst. | Vivienne | **Adrian** and **Zara** compete, **Director Magnus Vale** opens the games, **Vivienne** for grammar. Director hand a map to Adrian. |
| 4 | The Hidden Room / Der versteckte Raum | A room nobody knows. / Ein Raum, den keiner kennt. | Wren & Wesley | **Adrian** with the map accompanied by **Wren & Wesley**, **Vivienne** for grammar. |
| 5 | A Special Night / Eine besondere Nacht | One night a year, nobody walks alone. / Eine Nacht im Jahr geht niemand allein. | Zara | **Zara** leads, with **Adrian** and **Wren & Wesley** in the scene, **Vivienne** for grammar. |
| 6 | The Missing Member / Das fehlende Mitglied | One place left in the band, and two days. / Ein freier Platz in der Band, und zwei Tage Zeit. | Vivienne | All five: **Adrian** notices, **Wren & Wesley** try out loudly, **Vivienne** organises and teaches the grammar, **Zara** plays. The Director watches from the door. |

**Continuity notes**

- The Director is the Academy's voice on the Hub but is barely in the
  missions. He appears on stage exactly once, at the start of Mission 4.
- Vivienne is in every shipped mission, always as the grammar teacher, and
  introduces Mission 3 — the first mission that is hers.
- Zara appears in Missions 1, 3, 5 and 6, and introduces Mission 5.
- Adrian is in every mission but has never introduced one.
- Mission 6 is the first mission all five are in from the first panel to the
  last. Vivienne introduces it on the Hub: she is the one who counts the days
  and the empty chairs.

**Row chrome (English only, shipped).** Every row carries the same action box,
whatever its state:

| State | Badge, above the title | Action box |
|---|---|---|
| Not started, open | — | Start |
| Started, not finished | In progress | Continue |
| Finished | Done | Play again |
| Earlier mission not finished | — | Locked (greyed, not clickable) |

Rows that are only planned (no data file) keep their own line below Mission 6:
**More missions** / **Weitere Missionen** · Finish Mission 6 to open. /
Schließe Mission 6 ab, um sie zu öffnen.

---

## 3. Character column on the Hub

One state is shown at a time. Precedence: **in progress > the ladder of
finished missions > nothing started**. The line is the Director's unless
noted. "Shipped" means the state has a code path in `guideLines`.

Wired on 14 Nov 2026: the column used to read only Missions 1 and 2, so a
child who finished Mission 3 still saw Vivienne announcing Mission 3. It now
walks the whole order, and each finished mission hands over to the guide who
introduces the next one.

Every state in the table is approved and wired. The Academy opens with the
Director and closes with him too: the last line is the only one that points
at no mission, because there is none left to point at.

| State | Character | English | German | Shipped |
|---|---|---|---|---|
| Nothing started | Director Magnus Vale | Two missions are ready for you. Pick one. There is no wrong door. | Zwei Missionen warten auf dich. Such dir eine aus. Es gibt keine falsche Tür. | yes |
| Mission 1 in progress | Director Magnus Vale | The midnight letter is still waiting. Finish what you started. | Der Mitternachtsbrief wartet noch. Bring zu Ende, was du angefangen hast. | yes |
| Mission 2 in progress | Director Magnus Vale | Vivienne is still in the shop. She does not like waiting. | Vivienne ist noch im Laden. Sie wartet nicht gern. | yes |
| Mission 1 done, Mission 2 not | Director Magnus Vale | Good. Very good. You are back. Now go shopping. Vivienne is waiting. | Gut. Sehr gut. Du bist zurück. Jetzt geh einkaufen. Vivienne wartet. | yes |
| Mission 2 done, Mission 1 not | Director Magnus Vale | You survived the shop. And Vivienne. Impressive. But there is still something waiting under your bed. | Du hast den Laden überlebt. Und Vivienne. Beeindruckend. Aber unter dem Bett liegt noch etwas für Dich. | yes |
| Missions 1 and 2 done | Vivienne | You're late. Mission 3 is your first competition. Let's see how brave you are. | Du bist spät dran. Mission 3 ist dein erster Wettbewerb. Zeig, wie mutig du bist. | approved 4 Dec 2026 |
| Mission 3 in progress | Vivienne | You stopped halfway. Keep going. | Du hast mittendrin aufgehört. Mach weiter. | yes |
| Mission 3 done, Mission 4 open | Wren & Wesley | Wren: There is a hidden room nobody could find… Wesley: Can you? | Wren: Es gibt einen versteckten Raum, den niemand finden konnte … Wesley: Findest du ihn? | yes |
| Mission 4 done, Mission 5 open | Zara | I don't like scary pumpkins. Do you? | Ich mag keine gruseligen Kürbisse. Und du? | yes |
| Mission 4 done, Mission 5 in progress | Zara | Are you also scared like me? | Hast Du auch solche Angst wie ich? | yes |
| Mission 5 done, Mission 6 open | Vivienne | The band is one member short and the party is on Friday. | Der Band fehlt ein Mitglied, und die Party ist am Freitag. | approved 4 Dec 2026 |
| Everything done | Director Magnus Vale | Every mission is done. Rest. The Academy will have more for you. | Alle Missionen sind geschafft. Ruh dich aus. Die Akademie hat noch mehr für dich. | yes |

---

## 4. Decision log

| # | Date | Decision |
|---|---|---|
| 1 | 15 Sep 2026 | `{name}` appears only in the handover line right after Welcome. Everything else stays generic. |
| 2 | 15 Sep 2026 | Mission rows always read `Mission N — Title`, locked rows included. |
| 3 | 15 Sep 2026 | Vivienne handing over on the end-of-mission screen: parked as an idea. The Hub is where she appears. |
| 4 | 15 Sep 2026 | "More missions" is its own locked row below the last real mission. |
| 5 | 15 Sep 2026 | Mission 2 German uses real umlauts in `mission-2.ts`. |
| 6 | 15 Sep 2026 | German title for Mission 4: "Der versteckte Raum". |
| 7 | 15 Sep 2026 | Character-column precedence: in progress > one done > nothing started. |
| 8 | 31 Oct 2026 | Mission 4 ships as a real mission row with its own short description, not a planned row. |
| 9 | 31 Oct 2026 | **No teaser names the next mission** by number or title, in any mission. A teaser that names a mission goes stale the moment the order changes — which is what happened when The Hidden Room moved from 3 to 4. |
| 10 | 1 Nov 2026 | Missions 1–5 all ship, so the Hub list is one list in mission order; the "Coming soon" end-of-content line for Mission 3 is retired. |
| 11 | 1 Nov 2026 | **Teasers leave this file.** Each mission's end-of-mission teaser is authored in its own `tasks/mission-input/mission-N-input.md` (section 0) and ships in `src/data/mission-N.ts`. Missions 1 and 2 predate the template, so their approved teasers live only in their data files. |
| 12 | 1 Nov 2026 | **One action box per row**, same size in every state: Start, Continue, Play again, or a greyed Locked chip. A locked row no longer offers "Start". A finished row keeps "Play again" (decision 3 of 15 Sep 2026), because "Start" on a finished mission reads as new work. |
| 13 | 1 Nov 2026 | **Status badges move left**, onto their own line above the mission title, so a child scans state and title in one go instead of crossing the row to the action box. |
| 14 | 1 Nov 2026 | Speed round gives **10 seconds** per word, up from 5. |

| 15 | 1 Nov 2026 | **The "Who is playing" label goes.** The name chips, and "Playing as <name>" at the end of the strip, already say what the strip is. |
| 16 | 1 Nov 2026 | **The character column shows the line only.** It used to carry a bold heading above the line, which repeated the line's first words ("You're late." over "You're late. Mission 3 is…"). The heading field is gone from `hubCopy.ts`. |
| 17 | 1 Nov 2026 | **Character portraits appear above the line**, cut from the character sheet in `designs/UI_Inputs/` by `scripts/make-portraits.py` into `public/characters/`. Head and shoulders, as on the sheet, fading out at the edge instead of sitting in a frame, so the portrait melts into the panel. Wren & Wesley show two, overlapped and smaller. |
| 18 | 14 Nov 2026 | **The character column follows the whole mission ladder.** `getGuideState` read only Missions 1 and 2, so a child who finished Mission 3 still saw Vivienne announcing it. Each finished mission now hands over to the guide who introduces the next one. |
| 19 | 14 Nov 2026 | **"Everything done" copy approved**: Director Magnus Vale — "Every mission is done. Rest. The Academy will have more for you." Drafted by Claude when wiring the ladder made the state reachable, approved the same day. The column is now complete: no state is left unwritten. |
| 20 | 20 Nov 2026 | **"Playing as <name>" becomes a Dashboard button.** Decision 15 kept that label as what says who is playing; the amber profile chip (with `aria-pressed`) already does, so the slot at the end of the strip is worth more as the way into the cross-mission results. The Dashboard is the adult view and is not gated. `hubChrome.playingAs` is unused from this date. |
| 21 | 5 Dec 2026 | **Guides also speak inside a mission, on the phase-beat card** — four lines each, English only, with the speaker named in their own colour. This **amends decision 3**: that one parked Vivienne handing over on the *end-of-mission screen*, and that screen is still unchanged, as is the Hub as the place a mission is introduced. The lines ship in `src/data/mission-N.ts` (`beatLines`). Mission 1 and 2 are both Director Magnus Vale, so their lines lean on the letter and on the shop to keep the two from sounding identical. |

**Open**

- **Zara and Wren still have brown hair.** The art they are cut from gives
  every character brown hair; blond variations need new artwork on the sheet.
  Drop a new sheet in `designs/UI_Inputs/`, point `scripts/make-portraits.py`
  at it, and the Hub picks the new heads up with no code change.
- ~~A locked mission row shows its short description, not the condition that
  opens it.~~ Settled 1 Nov 2026:
  `rule/nav-locked-rows-state-their-condition` was amended to match, and
  `rule/nav-one-action-box-per-row` was added. See
  `designs/references/navigation.md`.
