# Welcome

The first surface per child: the Director's greeting, then either a name form (first visit) or a pick list of names already on this machine.

**Source:** `src/components/Welcome.tsx`. Copy in `welcomeCopy`, `src/data/hubCopy.ts` (mirror of `designs/hub-copy-draft.md`).

## Props
- `profiles: Profile[]`: empty on a child's very first entry.
- `onPickProfile(id)`, `onCreateProfile(name)`.

## Anatomy

**Full-bleed since 24 Nov 2026.** There is no card. The background artwork *is* the screen, so Welcome renders its own title and `App.tsx` returns it early, outside the app shell's header and padding. It is the only surface that does either, and the only one built for a portrait tablet.

- Background: a `<picture>` with one composed image per orientation — `media="(orientation: portrait)"` picks the portrait file, the landscape `<img>` carries a `srcSet` of two widths. The browser downloads one. Portrait is separately composed, not a crop of the landscape. `object-fit: cover`, centred.
- Scrim: a soft radial pool of `#101026` behind the copy, fading to nothing at the edges. Not a full wash — both compositions already frame a dark, near-flat centre, and washing the screen only dulls the lantern, the books and the door. The pool matters because `cover` crops differently on every device and can pull the frame inwards.
- Title: "Meriwood Academy" in amber, `display` scale, with a thin amber rule beneath it. Part of the composition, not the app header.
- Speaker pill: "Director Magnus Vale", `tag` style at `tracking-wider`, `white` on `purple-700`, `radius-full`. There is deliberately **no character portrait** on this screen (24 Nov 2026); it may return to the first-visit state later.
- Speech: `speech` in `slate-100`, one paragraph per line of the copy. German behind an `eq-link` "Auf Deutsch zeigen" / "Auf Deutsch ausblenden" (Method B).
- Name form: label "Your name" with "Dein Name" beside it in italic; a 224px input with a 2px `amber-500` border on `field` (focus `amber-300`, `maxLength` 24, autofocus); primary "Enter the Academy" with "Die Akademie betreten" under it (Method A: the German unblocks the action).
- Returning: "Back again. Which one of you is it?" with the German paired, then one `eq-profile--lg` per name and a dashed `eq-profile--add` "+ Someone new". Typing happens only behind "Someone new", so "Kid A" and "Kdi A" can never become two children.
- Layout: controls stack and centre by default, and sit side by side only where there is real horizontal room. Headings wrap. The screen scrolls when the copy outgrows the viewport rather than clipping. Sized in `svh`, so a mobile toolbar hiding does not resize it.

## Don't
- No card, `panel` fill, border or drop shadow on this screen. That treatment was removed, not restyled.
- No mission tiles or Start button here. Missions live on the Hub. (The superseded `WelcomeScreen.tsx`, with its radial amber glow and mission tiles, is not rendered anywhere.)
- Don't give the name buttons a filled `eq-btn`, and don't reach for the Hub's mission-row action box. They are `eq-profile--lg`: a pill with a 28px initial disc and the name at 16px. Both mistakes were made and reverted on 24 Nov 2026.
- Don't stretch the buttons to the viewport width in portrait. Stacked, yes; full-bleed, no.
- Don't hard-code the artwork's filenames in the component. They live in one module (`src/data/welcomeBackground.ts` in the web app).

## Superseded 24 Nov 2026

The card this component used to be: `width-welcome`, `radius-2xl`, `panel` fill, `purple-900` border at 70%, `shadow-welcome`, padding `space-10` (`space-8` below 640px) — at the time, the only card with a drop shadow. The background art pack replaced it.

## About the preview card

`preview.html` still renders the panel treatment, because a card in a grid cannot show a full-bleed screen. Read it for the speaker pill, the speech, the name form and the profile pills — all current — and not for the frame around them.
