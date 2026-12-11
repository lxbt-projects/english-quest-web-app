import { describe, it, expect } from 'vitest'
import { speakableChunks, speakableText } from './useSpeech'

describe('speakableChunks', () => {
  it('leaves out the vocabulary-pack heading', () => {
    const text = 'Adrian follows Vivienne to a shelf.\n\nVocabulary Pack C: People and Things.'
    expect(speakableChunks(text).map(c => c.text)).toEqual([
      'Adrian follows Vivienne to a shelf.',
    ])
  })

  it('leaves out the Listen instruction', () => {
    const text = 'Read the scene carefully — or press Listen and hear it.\n\nThe hall is full.'
    expect(speakableChunks(text).map(c => c.text)).toEqual(['The hall is full.'])
  })

  it('drops stage directions and scene rules', () => {
    const text =
      '"Don\'t worry. I know the way." *(Voice — quiet, from the left)*\n' +
      '─────────────────────────────────\n' +
      'He takes a step.'
    expect(speakableChunks(text).map(c => c.text)).toEqual([
      '"Don\'t worry. I know the way."',
      'He takes a step.',
    ])
  })

  it('pauses longer between two speakers than inside a paragraph', () => {
    const text =
      'Adrian follows Vivienne to a shelf of school bags.\n' +
      'He glances around. "Does anybody else shop here this early?"\n' +
      'Vivienne shrugs. "Somebody always does."'
    const chunks = speakableChunks(text)
    // narration -> speech is a change of voice, so the gap is the longer one
    expect(chunks[0].pauseAfter).toBeGreaterThan(400)
    // two lines that are both speech still get the speaker gap
    expect(chunks[1].pauseAfter).toBeGreaterThan(400)
  })

  it('pauses longest at a blank line', () => {
    const chunks = speakableChunks('The hall is full.\n\nCOMPETITION DAY\nVale steps up.')
    expect(chunks[0].pauseAfter).toBeGreaterThan(chunks[2]?.pauseAfter ?? 0)
    expect(chunks[0].pauseAfter).toBeGreaterThanOrEqual(700)
  })

  it('never leaves a trailing pause on the last chunk', () => {
    const chunks = speakableChunks('One line.\nAnother line.')
    expect(chunks[chunks.length - 1].pauseAfter).toBe(0)
  })

  it('returns nothing for a passage that is only chrome', () => {
    expect(speakableChunks('Vocabulary Pack A: Action Verbs — 10 words.')).toEqual([])
  })
})

describe('speakableText', () => {
  it('joins the chunks back into one line', () => {
    expect(speakableText('One line.\n\nVocabulary Pack B: Making a Plan.\nTwo.')).toBe(
      'One line. Two.',
    )
  })
})
