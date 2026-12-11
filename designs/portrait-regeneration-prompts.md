# Portrait regeneration — Vivienne and Zara

Why: the five portraits in `public/characters/` all read as the same light-skinned,
dark-haired type. Vivienne becomes blonde and Zara East Asian, so the cast a child
sees on the Hub is not one face five times.

These portraits cannot be edited into shape. They are painted artwork: Vivienne's
dark hair mass is the same near-black as the hood behind it, so a recolour either
misses the mass or eats the hood, and ethnicity is not a colour filter at all.
Both need to be generated again and re-cut.

## Style to match

Painterly digital illustration, warm cinematic children's-book character portrait.
Head and upper body, three-quarter view, soft rim light, rich shadows, square 1:1,
1024×1024. Compare `public/characters/adrian.png` for the house look.

## Vivienne — the Grammar Queen

> A 12-year-old girl with long straight golden-blonde hair and a blunt fringe, large
> round dark-rimmed glasses, fair skin, faint freckles, a slight knowing half-smile,
> precise and a little unimpressed. She wears a dark navy hooded cloak over a grey
> hoodie, hood up. An open book in one hand, a small glowing lantern in the other,
> warm amber light on her face, dim stone corridor behind.

Her father, Director Magnus Vale, is white-haired, so blonde fits the family.

## Zara "Flash" Bell — the Action Expert

> A 12-year-old East Asian girl, straight black hair in a high ponytail with loose
> strands, warm light-tan skin, dark almond eyes, a calm confident half-smile. Dark
> charcoal hooded thief's jacket with buckles, fingerless gloves, hood down on her
> shoulders, one hand gripping a climbing rope. Moonlit stone wall behind, cool blue
> light with a warm key light on her face.

## After generating

1. Put the new artwork in `designs/UI_Inputs/` (gitignored — artwork, not code).
2. Re-measure the crop boxes in `scripts/make-portraits.py`. Measure each panel's
   solid interior: a box reaching past it pulls the white around it in as a pale
   halo. Do not nudge the existing numbers by eye.
3. `python3 scripts/make-portraits.py`, then check the Hub at the column's real
   size — a portrait that works at 512 can turn to mud at 96.
