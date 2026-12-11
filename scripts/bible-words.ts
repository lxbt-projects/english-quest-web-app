/**
 * Regenerates section 1 of the series bible — the words already drilled — from
 * the flashcard exercises of the registered missions, and reports every word
 * drilled twice.
 *
 *   npx vite-node scripts/bible-words.ts            # print the tables
 *   npx vite-node scripts/bible-words.ts -- --dupes # just the duplicates
 *
 * Paste the output over section 1 of `tasks/mission-input/series-bible.md`.
 * It does not write the bible itself, because the rest of that file is
 * hand-written and section 1 is the only mechanical part of it — overwriting
 * the file from a script would cost more than it saves.
 *
 * The word list is the one blocking check that cannot be done by reading: no
 * single mission can show you that `excited` is already drilled in another.
 */
import { selected } from './missions'
import type { Exercise, Mission } from '../src/types/mission'

/** `to explore` and `Explore` are the same word for the no-repeat rule. */
function normalise(word: string): string {
  return word.toLowerCase().trim().replace(/^to\s+/, '')
}

interface Pack { mission: Mission; packName: string; words: { en: string; de: string }[] }

const packs: Pack[] = []

for (const mission of selected(process.argv.slice(2))) {
  for (const phase of mission.phases) {
    for (const segment of phase.segments) {
      if (segment.kind !== 'exercise') continue
      const ex = (segment as { exercise: Exercise }).exercise
      if (ex.type !== 'flashcard') continue

      packs.push({
        mission,
        // "Vocabulary Pack A: Night & Mystery" → "Night & Mystery"
        packName: phase.title.replace(/^Vocabulary Pack [A-C]:\s*/, ''),
        words: ex.items.map(item => ({
          en: item.prompt,
          de: (item.acceptedAnswers ?? [])[0] ?? '',
        })),
      })
    }
  }
}

const dupesOnly = process.argv.includes('--dupes')

if (!dupesOnly) {
  console.log('## 1. Words already drilled\n')
  let total = 0
  let currentMission = ''
  for (const pack of packs) {
    if (pack.mission.id !== currentMission) {
      currentMission = pack.mission.id
      console.log(`\n### ${pack.mission.title.replace(/^Mission (\d+): /, 'Mission $1 — ')}\n`)
    }
    console.log(`**${pack.packName}** (${pack.words.length})\n`)
    console.log('| EN | DE (citation) |')
    console.log('| --- | --- |')
    for (const w of pack.words) console.log(`| ${w.en} | ${w.de} |`)
    console.log('')
    total += pack.words.length
  }
  console.log(`\n_${total} words across ${packs.length} packs._`)
}

/* Two duplicates are known and shipped — `meet` and `excited`. A third is a
 * bug, which is why this prints every one rather than a count. */
const seen = new Map<string, string[]>()
for (const pack of packs) {
  for (const w of pack.words) {
    const key = normalise(w.en)
    seen.set(key, [...(seen.get(key) ?? []), `${pack.mission.id} (${pack.packName})`])
  }
}
const dupes = [...seen.entries()].filter(([, where]) => where.length > 1)

console.log(`\n### Duplicates across missions (${dupes.length})\n`)
if (dupes.length === 0) {
  console.log('None.')
} else {
  const KNOWN = new Set(['meet', 'excited'])
  for (const [word, where] of dupes) {
    const known = KNOWN.has(word) ? '  ← known and shipped' : '  ← NEW, this is a bug'
    console.log(`- **${word}** — ${where.join(' · ')}${known}`)
  }
}
