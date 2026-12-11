/**
 * Prints every story panel of the registered missions, in play order, with the
 * grammar panels and exercise labels around them.
 *
 *   npx vite-node scripts/dump-panels.ts            # all missions
 *   npx vite-node scripts/dump-panels.ts -- 1 4     # just these
 *   npx vite-node scripts/dump-panels.ts -- 3 --de  # German panels too
 *
 * Why this exists: reading a mission's prose means opening a 1 100-line data
 * file and stepping over the exercises, and both the survey step of a new
 * mission (`pipeline.md` step 0) and any review of the shipped ones start by
 * reading all of it at once. Written as a throwaway twice before it was kept.
 *
 * Read-only. It never writes anything.
 */
import { selected } from './missions'
import type { Exercise } from '../src/types/mission'

const showGerman = process.argv.includes('--de')

for (const mission of selected(process.argv.slice(2))) {
  console.log(`\n${'#'.repeat(72)}`)
  console.log(`# ${mission.title}`)
  console.log(`# ${mission.complete.maxPoints} points + ${mission.complete.bonusPoints} bonus`)
  console.log(`# teaser: ${mission.complete.nextMissionTeaser.en}`)
  console.log('#'.repeat(72))

  for (const phase of mission.phases) {
    console.log(`\n===== ${phase.id} — ${phase.title} =====`)

    for (const segment of phase.segments) {
      if (segment.kind === 'story') {
        console.log('\n--- story panel ---')
        console.log(segment.text)
        if (showGerman && segment.textDe) {
          console.log('\n  [de]')
          console.log(segment.textDe.split('\n').map(l => `  ${l}`).join('\n'))
        }
      } else if (segment.kind === 'grammar') {
        const g = segment as unknown as Record<string, string>
        console.log(`\n--- grammar panel: ${g.title ?? ''} ---`)
        const body = g.explanation ?? g.text ?? ''
        if (body) console.log(body)
      } else if (segment.kind === 'exercise') {
        const ex = (segment as { exercise: Exercise }).exercise
        console.log(`[exercise] ${ex.label} — ${ex.type}, ${ex.maxPoints}p, theme "${ex.theme ?? ''}"`)
      }
    }
  }
}
console.log('')
