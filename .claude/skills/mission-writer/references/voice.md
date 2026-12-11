# Voice — the sentence, in two layers

Prose is checked against this file before a draft is shown. `story.md` governs
what happens and how much of the page it gets; this one governs sentences.
**Contents**

- **Part 1 — the inspiration's style, measured.** 1 cadence · 2 architecture ·
  3 lexis · 4 dialogue and the no-script rule · 5 interior voice · 6 warmth ·
  7 assertiveness · 8 humour · 9 punctuation
- **Part 2 — Rowling: what to take, what to refuse.** one pair of eyes ·
  a group introduced by talking · the ordinary world first · telling the child
  how a line was meant · names and nouns · a reason to turn the page · one warm
  set-piece — then the five refusals


**Part 1 — the inspiration's style, measured.** Nine facets, each measured on
the German inspiration text and turned into a rule. This is where the house
cadence, lexis and punctuation come from.

**Part 2 — what to take from J.K. Rowling, and what to refuse.** The nine
facets give the sentence. They say nothing about whose eyes a scene is seen
through, how a group of five is made distinct, or how much a child who finds
reading hard needs to be told. Part 2 is that layer — and it is also where the
one serious collision is handled, because several of Rowling's own habits would
wreck Part 1 if copied.

---

# Part 1 — the inspiration's style, measured

## What was measured

The German edition of the inspiration series (J. J. Arcanjo, German by Maren
Illinger, Schneiderbuch 2023; original *Crookhaven*). Corpus: the publisher's
own free preview — the first four chapters, 186 paragraphs, 6 852 words, 593
sentences — read through the retailer's sample reader. Publisher age
recommendation: 10+. Marketing promises "kurze Kapitel" and "Lesesog", and the
numbers below show how that is actually built.

**Licence note.** The edition's imprint page forbids use of the text for
training generative models. Reading it to describe its style is not that, but
the rule for the skill follows from it anyway: the skill carries *patterns in
our own words and our own examples*, never excerpts from the book. Nothing in
this file is copied prose beyond the single short line quoted under facet 7.

---

## 1 — Cadence: short median, wide spread, a short sentence as the punch

Mean sentence 11.6 words, median 10. The spread is the point: p10 = 3 words,
p90 = 22, longest 47. Nearly a quarter of all sentences (23.8 %) run five words
or fewer; 40 % are eight or fewer; only 6.6 % reach 25.

The pattern is not "short sentences". It is a long, information-carrying
sentence followed by a very short one that lands the feeling or the judgement:
*Kein Mantel. Lockere Hose. Perfekt.* — *Komisch.* — *Oje.* — *Oder?*

**Rule.** Target a median of about 10 words with a real tail. Every paragraph
of narration earns at least one sentence of one to four words, and it comes
*after* the long one, never before. Never write three medium sentences in a row.

## 2 — Architecture: short chapters, medium paragraphs, an object at the end

Chapters in the sample run 974–2 276 words. Paragraphs average 37 words, median
27, and 28 % are twelve words or shorter. Every chapter ends on a withheld
concrete thing, not on a summary: a stranger at a train window, a white card
drawn from a shirt pocket, a locked place with someone waiting inside it.

**Rule.** The cold open and the closing scene each end on an object, an image or
a named event the child cannot yet explain — never on a feeling and never on a
line of explanation. An event qualifies when it is concrete and still ahead of
the child: *the competition starts after breakfast*, *tonight is Halloween
night*, *the party is on Friday*. It is the same move one level down from the
teaser, at the end of every scene.

## 3 — Lexis: concrete, short, specific; abstractions almost absent

Mean word length 5.09 characters; only 2.9 % of words are twelve characters or
longer, which for German is deliberately low. Compounds are kept short and
picturable (*Bahnsteig*, *Putzhandschuhe*, *Würstchen-Sandwich*), and the
frequent content words are objects and body parts, not states: *Tasche*,
*Finger*, *Fenster*, *Gesicht*, *Fahrkarte*, *Bahnsteig*.

Detail is sensory and oddly exact — grease collecting at the bottom of a
plastic bag, damp you can smell, a tap that is cold with fifty per cent
probability. Specific beats expressive.

**Rule.** For `textDe`, prefer the short picturable compound over the official
one, keep nouns countable and visible, and give one exact detail per panel
instead of one adjective. Emotion vocabulary stays child-sized (*sehr wütend*,
not *außer sich*) — the developmental guardrail and the author's own practice
agree here.

## 4 — Dialogue: action beats carry it, speech verbs barely exist

Thirty per cent of paragraphs open with speech. In 6 852 words, *sagte* appears
five times, *fragte* seven, *flüsterte* not at all. Attribution is done instead
by a beat of physical action in its own tiny sentence: *Gabriel nickte.* —
*Grandma schnupperte.* — *Gabriel erstarrte.* Dialogue is colloquial and
contracted (*Nee*, *gibt's*, *Hab dich schon ein paar Wochen nicht gesehen*)
while the narration around it stays standard German.

**Rule.** At most one *sagte* per scene; otherwise a body does something and
then speaks. Keep the split register: spoken German may contract and clip, the
narrator's German may not. (This is the German counterpart of the existing
"bodies and small actions, not adjectives" rule.)

**A panel is never written as a script.** `Wren: "…"` / `Wesley: "…"` down the
page is the shape a scene takes when the dialogue was written before anybody's
body was. Mission 4's middle scene shipped like that: eleven consecutive lines,
one action beat in the whole panel, and the moment that mattered — a child
standing on two other children's crossed hands in the dark — got one sentence.
Quoted prose with beats is the house form, in every mission.

One exception, and it is not this: a stage direction in brackets after a line
of speech, as Mission 1's listening scene uses, is read as chrome by
`speakableChunks` and is fine.

## 5 — Interior voice: present tense, first person, unmarked

The narration is Präteritum and strictly limited to the protagonist — reviewers
notice that the reader never knows more than he does. Thoughts break out of it
into present-tense first person with no quotation marks at all: *Geld. Besser
gesagt, dass ich keins hatte …* — *Oh Mann, ich muss dringend zum Frisör.* In
print these are italic; the tense switch does the work by itself.

**Rule.** Our story panels are present tense throughout, so we cannot borrow the
contrast as a tense switch. Take the *function* instead: one unquoted,
unattributed thought-line per scene, kept to a fragment, placed immediately
after the thing that triggered it. Never summarise what a character feels around
it.

## 6 — Warmth: enacted through objects and insults, never stated

Nowhere in the sample does the text say that two people are fond of each other.
It shows a boy spending his last money on a sausage sandwich for his
grandmother, and a café owner ordering the sausage burnt on purpose because she
likes it that way. Affection is carried by trading insults ("die alte Ziege" /
"der fette Oger") and by one soft address word (*mein Lieber*) that lands
because everything around it is dry.

**Rule.** Warmth is a favour plus a prop, never an adjective. A scene that wants
to feel warm gives one character something small that another character wanted.
Teasing between the twins is allowed to be affectionate for the same reason —
and the repair rule still applies when it stops being affectionate.

## 7 — Assertiveness: flat statement, no hedging, maxims in threes

The narrator never softens a claim: no *vielleicht*, no *irgendwie*, no
reassurance to the reader. Authority speaks in short imperatives, and the
series' moral code is a triad of imperative plus counter-clause, of which the
third is *"Stehle. Aber bestehle niemals die Bedürftigen."* The German handles
rhetorical set pieces the same way, with a tricolon and a spoken hesitation in
the middle ("ein Zuhause für die Vergessenen, ein Zufluchtsort für die
Verlorenen und, ja, ein Übungsplatz …").

**Rule.** Vale and the Academy's institutional copy get the triad: three
parallel clauses, the third one longer and carrying the twist. House lines never
hedge. Assertive does not mean loud — see facet 9: the exclamation mark is
almost never used for it.

## 8 — Humour: deadpan, specific, never aimed at the protagonist

Jokes are built from exaggerated but precise comparison (a man who really does
look like an ogre, only shorter, broader and considerably hairier) and from
statistical absurdity (the fifty-per-cent-cold tap). The protagonist jokes to
defuse danger and the narrator notes that he is nervous while doing it. The
antagonist's menace is deliberately small — flicked pebbles, not blows.

**Rule.** One deadpan aside per scene, built by over-specifying an ordinary
thing. The joke is never at the expense of the child who is learning, and the
threat in a scene stays at pebble scale: locked doors, dark corridors, nobody
hurt.

## 9 — Punctuation and typography: the ellipsis does the emotional work

Across 6 852 words: 66 question marks, 26 ellipses, 17 en dashes, 13 exclamation
marks (almost all inside shouted dialogue), 11 colons, **zero** semicolons, zero
em dashes. Commas run 7.2 per 100 words — German-normal, not clause-heavy.
Dialogue uses guillemets »…«; thought is unquoted. The ellipsis marks a
sentence that trails off, a swallowed excuse, or a realisation arriving late.

**Rule.** Speech marks are the one thing we do *not* copy: all five shipped
missions use straight `"…"` in both `text` and `textDe`, the German panel
mirroring the English one line for line, and a mission that switched to »…«
would read as a different app. Everything else transfers. The ellipsis is the
one piece of
emotional punctuation we allow ourselves; the exclamation mark is reserved for
someone actually shouting, and the semicolon does not appear. Questions are the
engine — the narration may ask the reader's question out loud (*Oder?*), and in
our missions this is exactly what makes a child read the next panel.

---

## Where Part 1 fits the shipped missions

The existing tone spec ("secretive adventure, warm core") and the four
developmental guardrails are unchanged by any of this — the measurements mostly
tell us *how* to hit them. Two places where the inspiration and our house rules
must not be confused:

- **Tense.** The book is Präteritum; our panels are present tense, always. Facet
  5 is adapted, not copied.
- **Reading level.** The book is written for a German-native 10-year-old. Our
  English is A1–A2 for a German-native child, so facets 1 and 3 apply in full to
  the German (`textDe`, grammar panels) and in a simplified form to the English:
  same cadence, smaller vocabulary.

---

# Part 2 — J.K. Rowling: what to take, and what to refuse

## How solid this is, which matters

Part 1 is measured: a corpus, a word count, a sentence count. **Part 2 is not,
and must not be presented as if it were.** There is no peer-reviewed
stylometric study of the Harry Potter prose that reports sentence-length or
function-word rates. What exists:

- **Authorship stylometry on her adult crime novel** (Patrick Juola, 2013) —
  word-length distributions, the hundred commonest words, character 4-grams,
  word bigrams. Rigorous, and about *identity*, not craft. It tells us nothing
  we can write with.
- **One quantitative craft figure, secondhand:** Ben Blatt's count puts her
  adverb rate near 140 per 10 000 words, against roughly 80 for Hemingway.
  Reported at second hand, so treat the ratio as the finding, not the digits.
- **Craft commentary** — writing magazines, critics, fan scholarship — which
  agrees closely on a handful of structural habits. Consensus, not measurement.

So Part 2 is **patterns with their sources named**, at a lower evidentiary grade
than Part 1. Where the two disagree, Part 1 wins: it was measured on the book
this series is actually modelled on.

No prose from the books is quoted anywhere in this skill, and none should be.
The patterns below are described in our own words, with our own examples.

## Seven things worth taking

### 1. One pair of eyes

The series is third-person limited and almost never leaves Harry: the reader
sees what he sees, learns what he learns, and is surprised when he is. This is
the most commonly noted structural fact about the books, and it is the one our
drafts most often lose.

**Adrian Finch is ours** — `cast.md` already calls him "the one it happens to".
Make it a rule: *a story panel never knows something Adrian cannot see or hear.*

Mission 6's try-outs panel is the model of getting it right by accident: Zara's
fingers moving and the guitar case are told as what *Adrian notices on the way
out*, not as facts the narrator hands over. That is why the bonus question
works — the child noticed it with him.

A panel where no child is present (a poster on a door, an empty hall) is
narration, and stays flat and factual. It does not get a thought in it.

**Flat narration is still not the narrator talking to the player.** "Good.
First, *you* need to know the words of the night." / "The garden house door is
in front of *you*." — that is a second voice the story does not have, and it
appeared in two of the five shipped missions. The pack intros that work are
in-world: Vivienne folds the list and says learn the words first, Zara warns
him he will ask what a pumpkin is in the middle of the scary part. Vocabulary
is introduced by somebody who is in the scene.

### 2. A group is introduced by talking, not by description

Rowling's most-cited piece of economy: a family of several children becomes
distinct over a page of dinner-table dialogue, with no paragraph describing any
of them. Who interrupts whom, who corrects, who is ignored — the reader sorts
them out and is never told.

Our cast is five. **No character gets a description paragraph.** They are
distinguished by who speaks first, who finishes someone else's sentence, and
who says nothing until it matters. The swap test in `cast.md` is the negative
form of this rule; this is the positive one.

### 3. The ordinary world first, in concrete detail

Each book opens in a dull, specific, domestic world before anything strange is
allowed in. The strangeness lands because the ordinary was real first.

The author arrived at this independently: his Mission 6 cold open is rain outside for
two days, lessons, homework, and nobody exploring anything. **One short panel of
ordinary school life before the mission starts is worth having** — and in our
case it also shows the Academy as a place where children simply go to school.

### 4. Tell the child how a line was meant — once per panel

This is the useful half of her most criticised habit. Her dialogue tags
routinely name the emotion the line already carries. Critics call that
redundant, and by adult literary standards they are right.

But the defence is the one that matters for us: for a child who finds reading
hard, that confirmation is a handrail. It tells them they read the line
correctly, and it keeps them in the book.

**For our reader the argument is stronger still.** A nine-year-old reading
English as a foreign language cannot infer tone from syntax they have not
learned yet. Irony, understatement and a dry aside are exactly what they will
miss. So:

- At the moment that matters, name the feeling plainly — *proudly*, *her
  thoughts are racing*, *the happiest of them all*. The author's Mission 6 edits are
  all of this kind.
- **Budget: one per panel, at the peak.** Not one per line of dialogue.
- Put it in the **narration**, not in a speech tag — see the refusals below.

`story.md` Part 3 §3 reaches the same rule from the other direction. Where a
draft has only behaviour at the peak, it is wrong, and this is why.

### 5. Names and nouns carry the world

Her invented vocabulary is concrete, pronounceable and funny, and the world is
built out of nouns rather than explanation.

For us: a mission's world is a prop, a room and a rule — the midnight letter,
the hidden room, the crossed-out name on a poster. **Never an abstraction.** It
also has to survive a German nine-year-old saying it out loud.

### 6. Every chapter ends with a reason to turn the page

The chapter hook is relentless in those books, and we already have the slot for
it: `complete.nextMissionTeaser`, plus the one thread each closing scene leaves
open (`story.md` Part 2). Rowling's discipline is the standard to hold it to —
an image, a question, never a summary.

### 7. One warm set-piece that is not the plot

A sport, a sweet shop, a feast: a scene with its own rules that the plot does
not need, and that readers remember best. It is where a world stops being a
set.

Ours are the vocabulary-pack scenes — a try-out, a shopping trip, a dressing-up
night. **They are not filler to get to the exercises.** They are the part a
child will remember, and the twins' joke belongs in one of them.

## Five things to refuse

An agent told "write like Rowling" would do all five. They are listed so that
it does not.

1. **Adverb-laden speech tags.** Her rate is roughly twice Hemingway's;
   Part 1 facet 4 measured the opposite in our inspiration text — speech verbs
   barely exist there, and action beats carry the dialogue. Keep facet 4. Take
   the *reassurance* of §4 above and spend it in narration instead.
2. **Participial pile-ups** — "Saying X, he did Y, crossing the room." Even
   admirers name this as her tic. A learner parses it badly and it fights the
   ten-word median. One clause, one action.
3. **Long subordinate chains.** Her sentences run long and nest. Ours are read
   aloud by a child, sometimes by a synthetic voice, one utterance per line.
   Facet 1 governs.
4. **The omniscient aside.** No narrator who knows more than the children,
   no wink over the reader's head — `story.md` Part 3 §2 cuts those anyway.
5. **Escalating danger.** Her series grows dark on purpose and ends up
   somewhere our tone spec forbids outright: stakes are secrets, locks and
   darkness, never danger, and nobody is ever hurt or genuinely frightened.
   Take the architecture, never the stakes.

## The two layers together, in one line

**The inspiration text gives the sentence; Rowling gives the architecture.**
Short measured cadence, concrete lexis, action beats, an object at the end of
the scene — from Part 1. One pair of eyes, a group made distinct by talking, the
ordinary world first, one plainly named feeling, a hook on the way out — from
Part 2. Where they collide, Part 1 wins.
