import { describe, expect, it } from 'vitest'
import mission1 from './mission-1'
import mission2 from './mission-2'
import mission3 from './mission-3'
import mission4 from './mission-4'
import mission5 from './mission-5'
import mission6 from './mission-6'
import type { Exercise, ExerciseSegment, Mission } from '../types/mission'

function audit(m: Mission) {
  const exercises: Exercise[] = m.phases.flatMap(p =>
    p.segments
      .filter((s): s is ExerciseSegment => s.kind === 'exercise')
      .map(s => s.exercise),
  )
  const regular = exercises.reduce((n, e) => n + e.items.filter(i => !i.isBonus).reduce((s, i) => s + i.points, 0), 0)
  const bonus = exercises.reduce((n, e) => n + e.items.filter(i => i.isBonus).reduce((s, i) => s + i.points, 0), 0)
  const rowTotal = m.complete.scoreTableRows.filter(r => !r.isBonus).reduce((s, r) => s + r.maxPoints, 0)
  const ids = exercises.flatMap(e => e.items.map(i => i.id))
  const bonusItems = exercises.reduce((n, e) => n + e.items.filter(i => i.isBonus).length, 0)
  return { regular, bonus, bonusItems, rowTotal, declared: m.complete.maxPoints, declaredBonus: m.complete.bonusPoints, dupIds: ids.filter((id, i) => ids.indexOf(id) !== i), labels: exercises.map(e => e.label) }
}

describe.each([mission1, mission2, mission3, mission4, mission5, mission6])('$id totals', m => {
  const a = audit(m)
  it('item points match declared maxPoints', () => expect(a.regular).toBe(a.declared))
  it('score table rows sum to maxPoints', () => expect(a.rowTotal).toBe(a.declared))
  it('bonus points match', () => expect(a.bonus).toBe(a.declaredBonus))
  it('no duplicate item ids', () => expect(a.dupIds).toEqual([]))
  it('every regular row maps to an exercise label', () => {
    const unmatched = m.complete.scoreTableRows
      .filter(r => !r.isBonus)
      .filter(r => !a.labels.some(l => l === r.label || l.startsWith(r.label + ' — ')))
    expect(unmatched.map(r => r.label)).toEqual([])
  })

  it('every bonus row has a matching bonus item', () => {
    const bonusRows = m.complete.scoreTableRows.filter(r => r.isBonus)
    expect(bonusRows.every(r => r.label.endsWith('— Bonus question'))).toBe(true)
    expect(bonusRows.length).toBe(a.bonusItems)
  })
})
