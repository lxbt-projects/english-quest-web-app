# Characters — Meriwood Academy

> **Naming policy:** The school is called **Meriwood Academy** ("the Academy"). Use this name in all UI, copy, code, prompts and assets.

This is the single source for the characters: who they are, what job they do for learning, and how they speak. When a character changes, change it here. The PRD (§4.3) links here instead of keeping its own copy. Mission types (archetypes) live in PRD §8.3, not here.

The trick behind the cast: every character stands for one learning feeling, so the story carries the lesson.

**No character has a stated age, and none should get one.** A child reading themselves into the cast is worth more than a number, and a number only ever matches some of them.

---

## Adrian Finch — The Player

- **Role:** Main character. The story is told from his perspective; he *is* the student.
- **Learning role:** Player Character. Asks the questions the child is thinking ("What does that mean?").
- **Personality:** Curious, a little scared, tries to be brave. Loves stories, mysteries and vocabulary. Hates grammar, which makes him a source of humour.
- **Voice:** Inner monologue, questions, reactions.
- **Sample lines:** "Not grammar again..." / "What does that mean?"
- **In the app:** Cold opens, story hooks, reflecting the child's feelings back at them. Appears in every mission.

---

## Director Magnus Vale — The Quest Giver

- **Role:** Principal of Meriwood Academy. Mysterious mentor. Never use his first name in-world.
- **Learning role:** Quest Giver. Hands out missions, explains the rules of the mission, motivates.
- **Personality:** Calm, precise, always seems to know more than he says. Never panics. A mentor with secrets (plot-twist potential).
- **Voice:** Low-key authority, short clear sentences.
- **Sample lines:** "You're ready." / "This is your mission." / "Good. Very good."
- **In the app:** The Welcome speech on a child's first entry, the Hub's character column while Missions 1 and 2 are open, mission briefings and mission-complete lines.

---

## Vivienne Vale — The Grammar Queen

- **Role:** Director Magnus Vale's daughter. The brains of the operation.
- **Learning role:** Grammar Coach and strategy hints. Always appears when grammar is the focus.
- **Personality:** Slightly snobbish, very precise, dry humour. Finds Adrian's grammar mistakes mildly offensive, but explains grammar in a way that is dry yet funny.
- **Appearance:** Long straight golden-blonde hair with a blunt fringe, large round
  dark-rimmed glasses, fair skin, freckles. Dark navy hooded cloak over a grey hoodie.
- **Voice:** Short, exact, unimpressed.
- **Sample lines:** "No. That is incorrect." / "Adrian. Really." / "Acceptable. For now."
- **In the app:** Grammar panels, corrections, strategy hints for puzzles. Co-star of Mission 2. Takes over the Hub's character column once Missions 1 and 2 are done.

---

## Wren & Wesley — The Twins

- **Role:** Twin brothers. Tech chaos agents.
- **Learning role:** Comic relief and puzzle missions. Bring tech riddles, codes and secret messages, which suit reading-comprehension tasks.
- **Personality:** Finish each other's sentences. Argue constantly but always agree in the end. Find everything funny.
- **Voice:** Fast, overlapping, enthusiastic.
- **Sample lines:** Wren: "I think it's the wall—" / Wesley: "No, it's definitely the floor—" / Both: "...or maybe both?"
- **In the app:** Puzzle missions and listening scenes with fast dialogue. Lead of Mission 4. Drawn as one shared portrait, not two heads side by side.

---

## Zara "Flash" Bell — The Action Expert

- **Role:** Speed specialist. Cool and quiet.
- **Learning role:** Speed and reflex challenges: speed rounds (vocab blitz), timing challenges, action scenes.
- **Personality:** Few words, extremely competent, quiet power. Makes Adrian feel he can do it too.
- **Appearance:** East Asian. Straight black hair in a high ponytail, warm light-tan
  skin, dark eyes. Charcoal hooded thief's jacket with buckles, fingerless gloves.
- **Voice:** Short sentences.
- **Sample lines:** "Follow me." / "Don't think. Move." / "You can do this."
- **In the app:** Speed rounds, action and listening scenes. Introduced in Mission 1's corridor, and with Adrian for the whole of that mission's middle scene; tells the legend in Mission 5.

---

## Tom Middleton — the secret

Added 6 Dec 2026. Not an active cast member and not a speaking part: he reaches
the child as a name, a photograph and handwriting.

Tom Middleton — a student at the Academy twenty years ago. Top of his year in
every subject, according to the yearbook left open at his photo in Mission 1.
The hidden room on the third floor was his bedroom, and his notebook was found
on the desk in it (Mission 4). Nobody in the Academy has said his name out
loud. Why Director Magnus Vale is pointing the children at him is not known to
them, or to us, yet.

He is a secret they have to find out about, not an active cast member: he
appears as a name, a photograph and handwriting. What is in the notebook, and
whether he is ever met, is open.

- **Needs no colour** in `src/utils/characterColors.ts` and no portrait entry
  in `src/utils/characterPortraits.ts` — both of those are for speakers. The
  day he says a line, he needs both.
- **Open:** what happened to him. It belongs in the series bible before another
  mission touches him, or the missions will start contradicting each other.

---

## Group dynamics

| Character | Brings to the group |
| --- | --- |
| Adrian | Heart and underdog |
| Vivienne | Brains and conflict (the snob) |
| Wren & Wesley | Chaos and humour |
| Zara | Quiet power |
| Director Magnus Vale | Mentor with secrets |

These pairings create dialogue on their own, which is what keeps children reading.

---

## Characters by mission

Mission numbers and titles follow the web app (`src/data/mission-*.ts`).

| Mission | Main characters | On the Hub |
| --- | --- | --- |
| 1 — The Midnight Letter | Adrian (player), Zara (from the corridor on), Vivienne (grammar), Tom Middleton (a name in a yearbook) | Introduced by Director Magnus Vale |
| 2 — That's What Friends Are For | Adrian, Vivienne (co-star) | Introduced by Director Magnus Vale |
| 3 — Your First Competition | Adrian, Zara, Director Magnus Vale, Vivienne (grammar) | Vivienne's column, once Missions 1 and 2 are done |
| 4 — The Hidden Room | Adrian, Wren & Wesley (lead), Director Magnus Vale (briefing), Vivienne (grammar), Tom Middleton (a name on a notebook) | Vivienne's column |
| 5 — A Special Night | Adrian, Zara (tells the legend), Wren & Wesley, Vivienne, Director Magnus Vale | Vivienne's column |

Appearance is recorded only where the cast would otherwise drift: the five portraits in
`public/characters/` are the picture a child actually sees, and Vivienne and Zara were
redrawn on 20 Nov 2026 so those five are not one face five times. Prompts and the
re-cut steps: `designs/portrait-regeneration-prompts.md`.

Director Magnus Vale also gives the Welcome speech on a child's first entry, before any mission. Character colours in the app: `src/components/StoryPanel.tsx`.
