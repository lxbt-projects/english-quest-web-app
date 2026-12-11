import { describe, expect, it } from 'vitest'
import mission1 from './mission-1'
import mission2 from './mission-2'
import mission3 from './mission-3'
import mission4 from './mission-4'
import mission5 from './mission-5'
import mission6 from './mission-6'
import type { ExerciseItem, ExerciseSegment, Mission } from '../types/mission'

// The data contracts a sentence-builder item has to keep.
//
// A sentence-builder's word bank is `tiles`; the answer is `correctOrder`.
// Every bank carries at least one extra word the sentence does not need, so
// the child has to read the English instead of using up whatever is on screen.
// These are the rules a decoy has to keep; break one and the exercise lies to
// the child, either by being unwinnable or by giving the answer away.

const missions: Mission[] = [mission1, mission2, mission3, mission4, mission5, mission6]

function sentenceBuilders(m: Mission): { label: string; items: ExerciseItem[] }[] {
  return m.phases
    .flatMap(p => p.segments.filter((s): s is ExerciseSegment => s.kind === 'exercise'))
    .map(s => s.exercise)
    .filter(e => e.type === 'sentence-builder')
    .map(e => ({ label: e.label ?? e.instruction, items: e.items }))
}

/** Lowercased, stripped of punctuation, so quoting style cannot hide a repeat. */
function plain(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9äöüß]+/g, ' ').trim()
}

/** Counts of each word, so a sentence needing two "the" needs two tiles. */
function tally(words: string[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1)
  return counts
}

describe.each(missions.map(m => [m.id, m] as const))('%s sentence-builder tiles', (_id, mission) => {
  const exercises = sentenceBuilders(mission)

  it('has at least one sentence-builder', () => {
    expect(exercises.length).toBeGreaterThan(0)
  })

  for (const exercise of exercises) {
    for (const item of exercise.items) {
      describe(`${exercise.label} / ${item.id}`, () => {
        const tiles = item.tiles ?? []
        const answer = item.correctOrder ?? []

        it('can be solved from the tiles alone', () => {
          const bank = tally(tiles)
          for (const [word, needed] of tally(answer)) {
            expect(bank.get(word) ?? 0, `tile "${word}"`).toBeGreaterThanOrEqual(needed)
          }
        })

        it('offers at least one decoy', () => {
          expect(tiles.length).toBeGreaterThan(answer.length)
        })

        it('does not repeat the whole answer in its wrong-answer feedback', () => {
          // FeedbackBox already prints "Correct answer: …" from `correctOrder`,
          // so a feedback line that spells the sentence out again says the same
          // thing twice and wastes the one place the child is told *why*.
          // Quoting single words out of the answer is the point; quoting all
          // of it is the boilerplate this replaced.
          expect(plain(item.feedback.wrong)).not.toContain(plain(answer.join(' ')))
        })

        it('has no decoy that only differs in case from a word of the answer', () => {
          const extra = [...tally(tiles)].flatMap(([word, count]) =>
            Array(Math.max(0, count - (tally(answer).get(word) ?? 0))).fill(word) as string[],
          )
          const lowered = answer.map(word => word.toLowerCase())
          for (const decoy of extra) {
            expect(lowered, `decoy "${decoy}"`).not.toContain(decoy.toLowerCase())
          }
        })
      })
    }
  }
})
