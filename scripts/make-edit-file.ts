/**
 * Writes `tasks/mission-input/mission-N-edit.md` from `src/data/mission-N.ts`:
 * everything a child reads or answers, in play order, with an empty "Your edit"
 * column beside it. You edit the markdown; the data file is updated from it.
 *
 *   npx vite-node scripts/make-edit-file.ts -- 1 2 3 5 6
 *
 * Regenerating overwrites the file, so copy out any edit you have not handed
 * back yet. `mission-4-edit.md` was written by hand and is never touched here.
 */
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import mission1 from '../src/data/mission-1'
import mission2 from '../src/data/mission-2'
import mission3 from '../src/data/mission-3'
import mission5 from '../src/data/mission-5'
import mission6 from '../src/data/mission-6'
import type { Exercise, Mission, Phase, PhaseSegment } from '../src/types/mission'

const MISSIONS: Record<string, Mission> = {
  '1': mission1,
  '2': mission2,
  '3': mission3,
  '5': mission5,
  '6': mission6,
}

/** Markdown table cells cannot hold a pipe or a line break. */
function cell(text: string | undefined): string {
  if (!text) return ''
  return text.replace(/\|/g, '\\|').replace(/\n+/g, ' ')
}

function block(text: string | undefined): string {
  return '```\n' + (text ?? '').trim() + '\n```'
}

const NOTES = 'Notes:\n```\n\n```'

const isVocabDrill = (exercise: Exercise) =>
  exercise.type === 'flashcard' || exercise.type === 'speed-round'

function* segmentsOf(phases: Phase[]): Generator<[number, Phase, PhaseSegment]> {
  for (const [phaseIndex, phase] of phases.entries()) {
    for (const segment of phase.segments) yield [phaseIndex, phase, segment]
  }
}

function header(mission: Mission, number: string): string {
  const { complete } = mission
  const total = `${complete.maxPoints}${complete.bonusPoints ? ` + ${complete.bonusPoints} bonus` : ''}`
  const phaseRows = mission.phases
    .map((phase, index) => `| ${index} | ${cell(phase.title)} | |`)
    .join('\n')

  return `# Mission ${number} — Story & Vocabulary, for editing

**What this is.** Everything a child reads or answers in ${mission.title}, lifted out of
\`src/data/mission-${number}.ts\`, in the order it appears in play. Edit it directly in this file. I copy
your edits back into the mission data file and re-run the tests.

**Generated** from the mission data by \`scripts/make-edit-file.ts\`. Regenerating overwrites this
file, so tell me before you start a round and I leave it alone.

**How to edit.**
- Write into the **Your edit** column, or overwrite the text in place — whichever is easier. Don't
  worry about formatting, quotes or line breaks; I normalise those.
- Leave anything you are happy with untouched. I diff this file against the current data, so
  untouched text means "keep as is".
- Delete a row or a whole block to cut it. Add a row to add a word. Point totals follow the item
  count, so if you add or cut items I resync \`maxPoints\`, the score table and the mission test.
- \`DE\` lines are what the child sees when they press "Auf Deutsch zeigen" (story) or as the grey
  italic hint (exercises). German nouns capitalised, verbs and adjectives lowercase.
- **German accepted** is every spelling the answer checker takes; the first one is what the app
  shows as "Correct answer". One typo in words of 5+ letters and ae/oe/ue for umlauts are handled
  automatically — you do not need to list those.
- Feedback lines ("Yes. 'Run' means rennen.") are not in this file — I regenerate them to match
  whatever you change. If you want a specific wording, put it in the **Notes** box of that block.
- Anything you are unsure about: write it as a question in the Notes box instead of guessing.

**Fixed by the code, not editable here:** the six exercise types (flashcard, fill-gap,
multiple-choice, grammar-choice, sentence-builder, speed-round), and the order
story → exercise → story inside a phase.

---

## 0. Identity

| Field | Current | Your edit |
|---|---|---|
| English title | ${cell(mission.title)} | |
| German title | ${cell(mission.titleDe)} | |
| Stamp (EN) | ${cell(complete.stamp)} | |
| Stamp (DE) | ${cell(complete.stampDe)} | |
| Total points | ${total} | |

Phase titles, shown in the mission header:

| # | Current | Your edit |
|---|---|---|
${phaseRows}
`
}

function storyPart(mission: Mission): string {
  const blocks: string[] = []
  let n = 0

  for (const [phaseIndex, , segment] of segmentsOf(mission.phases)) {
    if (segment.kind === 'exercise') continue
    n += 1

    if (segment.kind === 'story') {
      const who = segment.character ? ` · ${segment.character}` : ''
      const button =
        segment.proceedLabel || segment.proceedLabelDe
          ? `\nButton: \`${segment.proceedLabel ?? ''}\` / \`${segment.proceedLabelDe ?? ''}\`\n`
          : ''
      blocks.push(
        `## S${n} · Phase ${phaseIndex}${who}\n\n` +
          `EN:\n${block(segment.text)}\n\n` +
          `DE:\n${block(segment.textDe)}\n` +
          button +
          `\n${NOTES}`,
      )
      continue
    }

    const examples = segment.explain.examples
      .map((example, index) => `| ${index + 1} | ${cell(example.en)} | ${cell(example.de)} |`)
      .join('\n')
    blocks.push(
      `## S${n} · Phase ${phaseIndex} · The grammar panel\n\n` +
        `English and German are shown together here, not behind a button.\n\n` +
        `Intro line — EN: \`${segment.introText}\`\n` +
        `Intro line — DE: \`${segment.introTextDe}\`\n\n` +
        `Rule — EN:\n${block(segment.explain.ruleSummary)}\n\n` +
        `Rule — DE:\n${block(segment.explain.ruleSummaryDe)}\n\n` +
        `Examples:\n\n| # | English | German |\n|---|---|---|\n${examples}\n\n${NOTES}`,
    )
  }

  return (
    `# Part 1 — The story\n\n` +
    `${n} panels, in play order. Each has an English text, a German text, and the label on the ` +
    `button that leaves the panel.\n\n` +
    blocks.join('\n\n')
  )
}

function vocabPart(mission: Mission): string {
  const blocks: string[] = []

  for (const [, , segment] of segmentsOf(mission.phases)) {
    if (segment.kind !== 'exercise' || !isVocabDrill(segment.exercise)) continue
    const exercise = segment.exercise
    const typed = exercise.type === 'flashcard' ? 'German accepted' : 'English accepted'
    const shown = exercise.type === 'flashcard' ? 'English' : 'German shown'

    // A flashcard pack may carry a carrier sentence per item, with the tested
    // word in **bold**. It gets its own column: without one the sentences
    // would be invisible in the file you review, and a regeneration would
    // look as if they had never been written.
    const hasSentences = exercise.items.some(item => item.sentence)

    const rows = exercise.items
      .map((item, index) => {
        const prompt = exercise.type === 'flashcard' ? item.prompt : (item.promptDe ?? item.prompt)
        const cells = [`${index + 1}`, cell(prompt)]
        if (hasSentences) cells.push(cell(item.sentence ?? '—'))
        cells.push(cell(item.acceptedAnswers.join(', ')), '')
        return `| ${cells.join(' | ')} |`
      })
      .join('\n')

    const headers = hasSentences
      ? `| # | ${shown} | Sentence | ${typed} | Your edit |\n|---|---|---|---|---|`
      : `| # | ${shown} | ${typed} | Your edit |\n|---|---|---|---|`

    blocks.push(
      `## ${exercise.label} (${exercise.items.length} × ${exercise.items[0]?.points ?? 1} pt, ${exercise.type})\n\n` +
        `Instruction — EN: \`${exercise.instruction}\`\n` +
        `Instruction — DE: \`${exercise.instructionDe}\`\n\n` +
        `${headers}\n${rows}\n\n${NOTES}`,
    )
  }

  return (
    `# Part 2 — The vocabulary\n\n` +
    `The words the child is drilled on. **English** is what the flashcard shows; the accepted ` +
    `column is every spelling the answer checker takes, first one shown as "Correct answer".\n\n` +
    blocks.join('\n\n')
  )
}

function exercisePart(mission: Mission): string {
  const blocks: string[] = []
  let n = 0

  for (const [, , segment] of segmentsOf(mission.phases)) {
    if (segment.kind !== 'exercise' || isVocabDrill(segment.exercise)) continue
    const exercise = segment.exercise
    n += 1

    const points = exercise.items.map(item => item.points)
    const head =
      `## E${n} · ${exercise.label} (${exercise.items.length} × ${Math.max(...points)} pt, ${exercise.type})\n\n` +
      `Instruction — EN: \`${exercise.instruction}\`\n` +
      `Instruction — DE: \`${exercise.instructionDe}\`\n`

    if (exercise.type === 'multiple-choice') {
      const questions = exercise.items
        .map((item, index) => {
          const correct = item.acceptedAnswers[0]
          const options = (item.options ?? [])
            .map(option => (option === correct ? `- **${option}**` : `- ${option}`))
            .join('\n')
          const bonus = item.isBonus ? ` *(bonus, ${item.points} pt)*` : ''
          const de = item.promptDe ? `\n*${item.promptDe}*` : ''
          return `**${index + 1}. ${item.prompt}**${bonus}${de}\n${options}`
        })
        .join('\n\n')
      blocks.push(
        `${head}\nThe answer is marked **bold**; the others are the wrong options. Options are ` +
          `shuffled in the app, so their order here does not matter.\n\n${questions}\n\n${NOTES}`,
      )
      continue
    }

    if (exercise.type === 'grammar-choice') {
      const rows = exercise.items
        .map(
          (item, index) =>
            `| ${index + 1} | ${cell(item.prompt)} | ${cell(item.promptDe)} | ${cell((item.options ?? []).join(' / '))} | ${cell(item.acceptedAnswers.join(' or '))} | |`,
        )
        .join('\n')
      blocks.push(
        `${head}\nThe child picks one of the buttons. An **or** in the answer column means both are accepted.\n\n` +
          `| # | Sentence | German hint | Options | Answer | Your edit |\n|---|---|---|---|---|---|\n${rows}\n\n${NOTES}`,
      )
      continue
    }

    if (exercise.type === 'sentence-builder') {
      const rows = exercise.items
        .map(
          (item, index) =>
            `| ${index + 1} | ${cell((item.tiles ?? []).join(' / '))} | ${cell((item.correctOrder ?? []).join(' '))} | ${cell(item.promptDe)} | |`,
        )
        .join('\n')
      blocks.push(
        `${head}\nThe child clicks word tiles into order. The app shuffles them, so the order here does not matter. ` +
          `The bank may hold spare tiles that belong in no correct sentence — add them here, and leave the correct ` +
          `sentence alone.\n\n` +
          `| # | Tiles (the word bank) | Correct sentence | German | Your edit |\n|---|---|---|---|---|\n${rows}\n\n${NOTES}`,
      )
      continue
    }

    // fill-gap and anything else that takes a typed answer
    const rows = exercise.items
      .map(
        (item, index) =>
          `| ${index + 1} | ${cell(item.prompt)} | ${cell(item.promptDe)} | ${cell(item.acceptedAnswers.join(', '))} | |`,
      )
      .join('\n')
    blocks.push(
      `${head}\nTyped answer. The blank is \`____\`.\n\n` +
        `| # | Sentence | German hint | Answer(s) | Your edit |\n|---|---|---|---|---|\n${rows}\n\n${NOTES}`,
    )
  }

  return (
    `# Part 3 — The exercise sentences\n\n` +
    `These are the sentences the child actually works in. They use the pack words, so if you change ` +
    `a word in Part 2, check whether a sentence here needs the same change.\n\n` +
    blocks.join('\n\n')
  )
}

function completePart(mission: Mission): string {
  const { complete } = mission
  const learned = complete.learningSummary
    .map((line, index) => `| ${index + 1} | ${cell(line.en)} | ${cell(line.de)} | |`)
    .join('\n')
  const score = complete.scoreTableRows
    .map(row => `| ${cell(row.label)} | ${row.maxPoints}${row.isBonus ? ' (bonus)' : ''} | |`)
    .join('\n')

  return (
    `# Part 4 — The completion screen\n\n` +
    `## What you learned\n\n| # | English | German | Your edit |\n|---|---|---|---|\n${learned}\n\n` +
    `## Teaser for the next mission\n\n` +
    `Never names the next mission by number or title, so a reorder cannot break it ` +
    `(hub-copy-draft decision 9). This is the same line as section 0 of the mission input file.\n\n` +
    `EN:\n${block(complete.nextMissionTeaser.en)}\n\n` +
    `DE:\n${block(complete.nextMissionTeaser.de)}\n\n${NOTES}\n\n` +
    `## Score table, as the child sees it\n\n` +
    `Row labels are editable; the numbers follow the item counts above.\n\n` +
    `| Row | Points | Your edit |\n|---|---|---|\n${score}\n\n${NOTES}`
  )
}

function build(number: string, mission: Mission): string {
  return [
    header(mission, number),
    storyPart(mission),
    vocabPart(mission),
    exercisePart(mission),
    completePart(mission),
    `# Part 5 — Questions for you\n\n${NOTES}`,
  ].join('\n\n---\n\n')
}

const requested = process.argv.slice(2).filter(argument => argument in MISSIONS)
const numbers = requested.length > 0 ? requested : Object.keys(MISSIONS)

for (const number of numbers) {
  const path = resolve(`tasks/mission-input/mission-${number}-edit.md`)
  writeFileSync(path, build(number, MISSIONS[number]) + '\n')
  console.log(`wrote ${path}`)
}
