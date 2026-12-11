/**
 * The mechanical half of the story checks in the `mission-writer` skill —
 * the ones a regex can settle, so that a review spends its attention on the
 * ones it cannot.
 *
 *   npx vite-node scripts/check-panels.ts          # all missions
 *   npx vite-node scripts/check-panels.ts -- 4     # just this one
 *
 * Exit code 1 if anything in the ERRORS group fired. The WARNINGS group is
 * advisory: every one of them has a legitimate exception, so they are printed
 * for a human to glance at and never fail the run.
 *
 * What it cannot see: whether a panel's one moment has the most words in it,
 * whether a line passes the swap test, whether the German is any good. Those
 * are `story.md`, `cast.md` and a careful read.
 */
import { selected } from './missions'
import { speakableChunks } from '../src/hooks/useSpeech'
import type { Mission } from '../src/types/mission'

interface Finding { mission: string; phase: string; lang: string; line: string; why: string }
const errors: Finding[] = []
const warnings: Finding[] = []

/* A line may end without sentence punctuation when it is a heading, a scene
 * rule, or one of the challenge/pack titles the panels carry as chrome. */
const HEADING = /^[A-ZÄÖÜ0-9 ,'’&:!?—–-]+$/
const CHROME_TITLE = /^(Final Challenge|Abschlussaufgabe|Vocabulary Pack|Vokabel-Pack)\b/
const RULE = /^[─—–-]{3,}$/
const ENDS_SENTENCE = /[.!?…:"”»)\]]$/

/* Narration written in the past. Quoted speech may be past (a character
 * remembers), and so may a clause about a genuinely past event, so this is a
 * warning that a human reads, not a rule. */
const PAST = /\b(was|were|had|went|came|said|walked|stopped|met|dressed|took|looked|turned|pushed|opened|found|knocked|laughed|played|grew|tried|excluded|shared|felt|won|wore|gave|held|sat|stood)\b/
const SPEAKER_SCRIPT = /^(Adrian|Wren|Wesley|Vivienne|Zara|Vale|Director Magnus Vale)\s*:\s*["„]/
const SECOND_PERSON = /\b(you|your|You|Your)\b/
const DE_SECOND_PERSON = /\b([Dd]u|[Dd]ich|[Dd]ir|[Dd]eine?n?)\b/

function isSpeech(line: string): boolean {
  return /["„]/.test(line)
}

/** The last non-empty line of a panel, which is what the scene ends on. */
function lastLine(text: string): string {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  return lines[lines.length - 1] ?? ''
}

const closings = new Map<string, string[]>()

for (const mission of selected(process.argv.slice(2))) {
  for (const phase of mission.phases) {
    const storySegments = phase.segments.filter(s => s.kind === 'story')

    storySegments.forEach((segment, index) => {
      const s = segment as { text: string; textDe?: string }
      const where = { mission: mission.id, phase: phase.id }

      for (const [lang, text] of [['en', s.text], ['de', s.textDe]] as [string, string | undefined][]) {
        if (!text) continue

        for (const raw of text.split('\n')) {
          const line = raw.trim()
          if (!line) continue

          /* A newline is a line break AND a spoken pause (`craft.md`), so a
           * newline inside a sentence shows a broken line and reads aloud with
           * a pause in the wrong place. */
          if (!ENDS_SENTENCE.test(line) && !HEADING.test(line) && !CHROME_TITLE.test(line) && !RULE.test(line)) {
            errors.push({ ...where, lang, line, why: 'line break inside a sentence' })
          }

          /* A panel is never written as a script (`voice.md` facet 4). */
          if (SPEAKER_SCRIPT.test(line)) {
            errors.push({ ...where, lang, line, why: 'panel written as a script' })
          }

          if (lang === 'en' && !isSpeech(line) && PAST.test(line)) {
            warnings.push({ ...where, lang, line, why: 'past tense in narration' })
          }

          /* The narrator never addresses the player (`voice.md` Part 2 §1). */
          const addressesPlayer = lang === 'en' ? SECOND_PERSON.test(line) : DE_SECOND_PERSON.test(line)
          const isChrome = CHROME_TITLE.test(line) || /press Listen|drücke Listen/i.test(line)
          if (addressesPlayer && !isSpeech(line) && !isChrome) {
            warnings.push({ ...where, lang, line, why: 'narration talking to the player' })
          }
        }
      }

      /* A scene ends on an object, a named event or a small action — never on
       * a feeling or a line of explanation. The mission's last panel is the
       * one exception, so it is skipped. */
      const isMissionsLastPanel =
        phase.id === mission.phases[mission.phases.length - 1].id && index === storySegments.length - 1
      if (!isMissionsLastPanel) {
        const end = lastLine(s.text)
        if (/\b(important|happy|proud|afraid|excited|nervous|sad|glad)\b/.test(end) && !isSpeech(end)) {
          warnings.push({ ...where, lang: 'en', line: end, why: 'scene ends on a feeling' })
        }
      }
    })
  }

  /* Two missions once ended on the same sentence. Collect the closings and
   * compare them across the set. */
  const last = mission.phases[mission.phases.length - 1]
  const storyPanels = last.segments.filter(s => s.kind === 'story') as { text: string }[]
  if (storyPanels.length > 0) {
    const text = storyPanels[storyPanels.length - 1].text
    for (const raw of text.split('\n')) {
      const line = raw.trim()
      if (line.length < 20) continue
      const key = line.toLowerCase().replace(/[^a-z ]/g, '')
      closings.set(key, [...(closings.get(key) ?? []), mission.id])
    }
  }
}

/* Speech chunking: a listening scene whose chrome line is not dropped reads
 * "press Listen and hear it" aloud to the child. */
const chunkNotes: string[] = []
for (const mission of selected(process.argv.slice(2)) as Mission[]) {
  for (const phase of mission.phases) {
    for (const segment of phase.segments) {
      if (segment.kind !== 'story') continue
      const text = (segment as { text: string }).text
      if (!/press Listen|Listen to what|hear it/i.test(text)) continue
      const first = speakableChunks(text)[0]
      if (first && /Listen/i.test(first.text)) {
        chunkNotes.push(`${mission.id} ${phase.id}: first spoken chunk is chrome — "${first.text.slice(0, 60)}"`)
      }
    }
  }
}

function report(title: string, findings: Finding[]) {
  if (findings.length === 0) return
  console.log(`\n${title} (${findings.length})`)
  for (const f of findings) {
    console.log(`  ${f.mission} ${f.phase} [${f.lang}] ${f.why}`)
    console.log(`      ${f.line.slice(0, 100)}`)
  }
}

report('ERRORS', errors)
report('WARNINGS — read these, do not obey them', warnings)

const duplicates = [...closings.entries()].filter(([, ms]) => new Set(ms).size > 1)
if (duplicates.length > 0) {
  console.log(`\nERRORS — a closing sentence used by two missions (${duplicates.length})`)
  for (const [key, ms] of duplicates) console.log(`  ${[...new Set(ms)].join(' + ')}: "${key.trim().slice(0, 80)}"`)
}
if (chunkNotes.length > 0) {
  console.log('\nWARNINGS — speech chunking')
  for (const n of chunkNotes) console.log(`  ${n}`)
}

const failed = errors.length + duplicates.length
console.log(
  failed === 0
    ? `\nOK — no errors. ${warnings.length} warning(s) to glance at.`
    : `\n${failed} error(s).`,
)
process.exit(failed === 0 ? 0 : 1)
