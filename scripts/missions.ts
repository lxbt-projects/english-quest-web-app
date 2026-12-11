/**
 * The registered missions, in play order, for the scripts that read them.
 *
 * `src/App.tsx` is the real registry, but it is a React module and importing it
 * from a script pulls in the whole app. This file is the same list and nothing
 * else: when a mission is added, it is added here too, and `missionTotals.test.ts`
 * is what notices if the two ever disagree about what is registered.
 */
import mission1 from '../src/data/mission-1'
import mission2 from '../src/data/mission-2'
import mission3 from '../src/data/mission-3'
import mission4 from '../src/data/mission-4'
import mission5 from '../src/data/mission-5'
import mission6 from '../src/data/mission-6'
import type { Mission } from '../src/types/mission'

export const MISSIONS: Mission[] = [mission1, mission2, mission3, mission4, mission5, mission6]

/** `-- 1 3 5` → those missions; no arguments → all of them. */
export function selected(argv: string[]): Mission[] {
  const wanted = argv.filter(a => /^\d+$/.test(a))
  if (wanted.length === 0) return MISSIONS
  const picked = wanted.map(n => MISSIONS.find(m => m.id === `mission-${n}`))
  const missing = wanted.filter((_, i) => !picked[i])
  if (missing.length > 0) {
    console.error(`No such mission: ${missing.join(', ')}`)
    process.exit(2)
  }
  return picked as Mission[]
}
