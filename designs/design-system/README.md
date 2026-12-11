> **A teenage thief-academy where English is the cipher.**
> Story-based English learning for German-speaking Gymnasium students in
> Grade 5 (age 10 to 12). In the app the school is called **Meriwood
> Academy**; missions read like a detective story, grammar is the lockpick,
> vocabulary the key ring.

This system describes the web app as it ships (`english-quest-web`, React +
Tailwind 4). Every token, size and state here is copied from the component
code. Use it to build new screens, mock-ups and slides that look like the
app, and to check that new code matches it.

> **Copyright note.** The thief-academy mood was inspired by an existing
> illustrated children's book series. Its title is trademarked and must never
> appear in the product, marketing copy or design files, not even as a
> subtitle, easter egg or placeholder. The files in `assets/inspiration/` are
> for visual mood only; don't ship them.

## How to use this system

- Load `tokens.css`. The stylesheet behind the original demos
  (`bundle.css`) is not part of this text-only snapshot; each component
  README lists its own classes, which all start with `eq-`.
- Name tokens, never raw values: card fill is `anthracite`, page is `navy`,
  the main action is `amber-500`.
- Colour names follow Tailwind (`slate-400`, `amber-500`) because the app uses
  those classes directly. Hex surfaces that the code writes inline
  (`bg-[#16213e]`) have role names (`anthracite`, `panel`, `well`).
- Read a component's card before using it. The previews are static HTML
  renditions of the React components, not the components themselves.

## Content fundamentals

The app is in English. German is a scaffold, never a second interface
language. The narrator and guide is **Director Magnus Vale**; copy is in the
voice of the Academy's cast, not the school's.

### Voice and tone

- **In-world over instructional.** Say *"Mission 1: The Midnight Letter"*,
  never "Lesson 1: Vocabulary". Say *"I'm ready"*, never "Click to continue".
  The child is an apprentice thief, not a pupil.
- **Short, declarative sentences** at the reading level. The Mission 1 cold
  open: *"It is midnight. The dormitory is quiet. Adrian wakes up."*
- **Warm, specific feedback.**
  Correct: *"Adrian nods. Ruhig — leise. Both work."*
  Wrong: *"\"Quiet\" means ruhig or leise."*
- **Dry humour from the cast.** Vivienne is precise and impatient
  (*"Acceptable. For now."*); the Director is dry (*"You survived the shop.
  And Vivienne. Impressive."*).
- **Praise is never louder than the result.** "Perfect" is earned by the
  score (90% and up), not by an empty list of missed words.
- **British English:** "practise" (verb), "colour", "favourite".
- **I and you, never we.** *"I show you the English word. Type the German
  meaning."* Never "Let's learn…".
- **The child's name appears once:** in the Director's hand-over line after
  the name form (*"Good. Very good, Mia. Your first missions are waiting."*).

### The bilingual rules

There is no global EN/DE switch anywhere. German reaches the child in one of
two ways, chosen by one test: does not understanding this string stop the
child from acting?

| Method | When | Where today | How it looks |
|---|---|---|---|
| **A, always paired** | The German unblocks an action | Grammar intro and rule, mission titles and blurbs, lock conditions, the name label, "Enter the Academy", Mission Complete texts | English first, German directly below in `german` (14px italic, `slate-500`) |
| **B, reveal on demand** | The English is the learning material | Story panels, the Director's welcome, the Hub guide line, exercise instructions | English shown; German behind "Auf Deutsch zeigen" (panel scale) or the BilingualTooltip "i" (line scale) |
| **English only** | Neither blocks nor teaches | Feedback lines, status words (Done, In progress, Locked), header links, buttons inside exercises | No German |

German is always smaller and dimmer than the English above it. A reveal
resets when the panel or speaker changes.

### Casing and punctuation

- Mission titles are Title Case as written in the data ("The Midnight
  Letter"); the Hub shows them as "Mission 1 — The Midnight Letter".
- Buttons and sentences are sentence case: "Enter the Academy", "Back to all
  missions", "Continue my mission".
- Uppercase is reserved for `eyebrow` and `tag` styles: section titles, status
  pills, the speaker tag, "Bonus".
- German nouns keep their capitals (Brief, Geheimnis, Mitternacht).

### Emoji and glyphs

No emoji. The glyphs in the app are functional:
`✓` and `✗` in FeedbackBox, `⚡` only around the Speed Round eyebrow and on its
Go button, `→` and `←` on Continue and Back, and the letter "i" in the
BilingualTooltip. No 🎉, 🔥 or smileys.

## Visual foundations

Candle-lit dark academia for kids: warm amber on cold navy. Mysterious and
inviting, never gothic.

### Colour

- **Always dark.** The page is `navy`. Cards are `anthracite`. Outer panels
  (Welcome card, profile bar) are `panel`; the word bank is `well`.
- **Colour carries meaning:**
  - Amber = the child's way forward and what they earned: the wordmark,
    primary buttons (`amber-500`), open Hub rows (`amber-400` border on
    `row-open`), points (`amber-400`), grammar (`amber-700` border, `amber-600`
    button), the "Auf Deutsch zeigen" link (`amber-300`).
  - Cyan = the story: story and exercise prompt borders (`cyan-800`), the
    story button (`cyan-600`), input focus (`cyan-500`), the current phase dot
    (`cyan-400`), "Looking back", the tooltip.
  - Green = right, red = wrong. Only on answer states and the Continue
    button inside FeedbackBox. Never on a call to action elsewhere.
  - Emerald = finished: done phase dots, the Done pill, correct review entries.
  - Character colours belong to one character each (StoryPanel badge and
    speech border): Adrian `blue-700`, Director Magnus Vale `purple-700`,
    Vivienne `rose-700`, Zara `emerald-700`, Wren `orange-600`, Wesley
    `teal-600`. Never reuse them for other UI.
- **Text on dark:** `white` for headings and prompts, `slate-200` for
  reading text, `slate-300` for narration, `slate-400` for muted text,
  `slate-500` for German lines and meta.
- **No gradients.** Flat fills only; no blue-purple gradients, no glass or blur.
- **Opacity tints** are used for soft fills: `amber-500` at 10% (active
  profile), `emerald-500` at 15% (Done pill), `cyan-950` at 30% (review
  banner). In CSS write them as `color-mix(in oklab, var(--token) N%, transparent)`.

### Contrast (checked, kept exact)

The code has a few pairs under WCAG AA. They stay as they are here so the
system matches the app; the token notes flag each one:
`slate-500` German lines on `anthracite` (3.3:1) and `navy` (3.6:1);
`white` on `cyan-600` (3.6:1), `amber-600` (3.2:1), `orange-600` (3.6:1) and
`teal-600` (3.7:1); `amber-200` on `amber-700` in the Bonus pill (4.0:1);
`slate-600` input borders on `anthracite` (2.1:1). The simplest fixes:
German lines in `slate-400` (6.1:1), and one step darker fills under white
text (`cyan-700` is 5.3:1).

### Type

- One family: **Inter** (400, 500, 600, 700) from Google Fonts, falling back
  to `system-ui`. The `body` style (16px, line height 1.6) is the default.
- The grammar rule is the only monospace text: the system mono stack
  (`font-mono`), `rule` style, `amber-300`.
- Weights do the hierarchy: 700 for titles, scores and tags, 600 for buttons
  and labels, 500 for options and header links, 400 for reading text.
- Use the styles in `tokens.json`: `wordmark`, `stamp`, `score`,
  `speed-prompt`, `question`, `word`, `row-title`, `speech`, `body`, `button`,
  `label`, `small`, `german`, `rule`, `eyebrow`, `tag`, `meta`.

### Layout

- **One centred column per surface.** Missions use `width-exercise` (672px);
  the Welcome card `width-welcome` (768px); the Hub `width-hub` (1024px).
- The page has `space-12` top and bottom padding and `space-4` sides. The
  wordmark sits on top with `space-10` below.
- **Mission screens stack in one order:** MissionHeader, ProgressBar
  (`space-8` below), the instruction line with its tooltip, the exercise card,
  its buttons, then FeedbackBox.
- **The Hub** is two columns from 640px: the CharacterColumn (210 / 250 /
  300px) and the mission list, `space-6` apart, under the ProfileBar. The
  list never drops below the fold. Desktop is the supported surface.
- Buttons sit below a card, never inside it, except in FeedbackBox, Hub rows,
  the Welcome form and story or grammar panels, whose proceed button ends the
  card.

### Spacing, radii, borders, shadows

- Cards breathe: `space-8` padding for story, grammar and prompt cards,
  `space-10` for the Welcome card and the Mission Complete header.
- Radius: `radius-xl` (12px) for every card, input, option and row;
  `radius-lg` (8px) for buttons and tiles; `radius-2xl` only on the Welcome
  card; `radius-full` for pills and dots; `radius-md` only for the Hub
  speaker tag.
- Borders are 1px. 2px is reserved for answer options, choice buttons, the
  SentenceBuilder answer row, blanks and the Welcome name input.
- Shadows are rare: `shadow-welcome` on the Welcome card, `shadow-popover` on
  the tooltip, `ring-open` around an open Hub row, and the one-time
  `glow-correct` pulse. No inner shadows.

### States

- **Hover** goes brighter: `amber-500` to `amber-400`, `cyan-600` to
  `cyan-500`; options and tiles take a `cyan-500` border on `cyan-950`.
- **Press:** scale 0.95 on word tiles and GrammarChoice buttons only.
- **Focus:** inputs get a 2px ring in their surface accent (`cyan-500`,
  `amber-500` in FillTheGap, `amber-400` in Speed Round). Continue gets a 2px
  white ring at 70% outside a 2px `slate-950` offset, and takes focus itself.
- **Disabled:** 40% opacity and `not-allowed` cursor.
- **Locked:** an uppercase "Locked" chip on 60% `slate-800`, with the reason
  in the row text.

### Motion

Subtle and quick, from `src/index.css`:
`fadeInUp` 0.35s on every screen; `popIn` 0.3s on a correct FeedbackBox;
`shake` 0.4s on a wrong one; `correctGlow` 0.6s (`glow-correct`);
`timeoutFlash` 1.4s on the Speed Round timeout; 300ms width change on the
phase dots; a linear 1s step on the countdown ring. Easing is `ease`. No
bounces, no long delays.

## Imagery

- **Portraits** (`assets/portraits/`) are what the app shows: five heads cut
  from the night cast sheet (`assets/illustrations/night_cast.png`) by
  `scripts/make-portraits.py`, 512px, each fading to transparent at a rounded
  square edge so it sits on the CharacterColumn card with no frame.
  Director Magnus Vale, Vivienne, Wren & Wesley (one picture), Zara, Adrian.
- The style is warm and painterly: dark cloaks, candlelight, expressive eyes.
  Never glossy, never flat vector. When in doubt, night over day.
- Portraits are decorative (`alt=""`, `aria-hidden`): the speaker tag next to
  them carries the name.
- `assets/illustrations/` holds the earlier concept art (a sunny and a night
  cast, and a welcome scene). Its file names use earlier character names; the
  app does not show these files.

## Iconography

There is no icon set, icon font or logo file. The brand speaks through the
portraits. What the app draws:

- The text glyphs listed under Emoji and glyphs.
- One inline SVG: the Speed Round countdown ring (two 16px-radius circles,
  stroke 3).
- The wordmark is text: "Meriwood Academy" in `wordmark`, `amber-400`.

If an icon is ever needed, add the set to the codebase first, then bring it
in here. Don't draw a crest or a mark from scratch.

## Gaps

- The app has no light theme; this system has one theme, `night`.
- Motion and the `hover`/`focus` timing are described above but have no token
  family.
- `@theme` in `src/index.css` also declares `surface` (#0f3460), `gold`,
  `correct`, `wrong`, `cyan`, `text` and `muted`. No component uses them (the
  code uses Tailwind palette classes instead), so they are not tokens here.
- `WelcomeScreen.tsx` (radial amber glow, mission tiles) is superseded and not
  rendered; it is not described here.
- `ui_kits/web-app/`, `colors_and_type.css` and the specimen pages under
  `preview/` are the earlier version of this system (character names and
  fonts from before Meriwood Academy). They are kept for reference and are
  not the source for tokens.
