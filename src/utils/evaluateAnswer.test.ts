import { describe, it, expect } from 'vitest'
import { evaluateAnswer } from './evaluateAnswer'

describe('evaluateAnswer', () => {

  // ── Exact match ────────────────────────────────────────────────────────────

  it('accepts an exact match', () => {
    expect(evaluateAnswer('Brief', ['Brief'])).toBe(true)
  })

  it('accepts a correct answer from a list of accepted answers', () => {
    expect(evaluateAnswer('leise', ['ruhig', 'leise'])).toBe(true)
  })

  it('rejects a word not in the accepted list', () => {
    expect(evaluateAnswer('still', ['ruhig', 'leise'])).toBe(false)
  })

  // ── Case insensitivity ─────────────────────────────────────────────────────

  it('is case-insensitive', () => {
    expect(evaluateAnswer('brief', ['Brief'])).toBe(true)
    expect(evaluateAnswer('BRIEF', ['brief'])).toBe(true)
    expect(evaluateAnswer('Brief', ['BRIEF'])).toBe(true)
  })

  // ── Whitespace trimming ───────────────────────────────────────────────────

  it('trims leading/trailing whitespace', () => {
    expect(evaluateAnswer('  Brief  ', ['Brief'])).toBe(true)
    expect(evaluateAnswer('\tBrief\n', ['Brief'])).toBe(true)
  })

  it('rejects empty input', () => {
    expect(evaluateAnswer('', ['Brief'])).toBe(false)
    expect(evaluateAnswer('   ', ['Brief'])).toBe(false)
  })

  // ── Accent normalisation ───────────────────────────────────────────────────

  it('accepts "nervos" when answer is "nervös"', () => {
    expect(evaluateAnswer('nervos', ['nervös'])).toBe(true)
  })

  it('accepts "nervös" when answer is "nervos"', () => {
    // acceptedAnswers stored without umlaut — student types with umlaut
    expect(evaluateAnswer('nervös', ['nervos'])).toBe(true)
  })

  it('accepts "oe" spelling for ö', () => {
    expect(evaluateAnswer('nervoes', ['nervös'])).toBe(true)
  })

  it('accepts "ue" spelling for ü', () => {
    expect(evaluateAnswer('Muehlbach', ['Mühlbach'])).toBe(true)
  })

  it('accepts "ae" spelling for ä', () => {
    expect(evaluateAnswer('Maedchen', ['Mädchen'])).toBe(true)
  })

  it('accepts "ss" spelling for ß', () => {
    expect(evaluateAnswer('Strasse', ['Straße'])).toBe(true)
  })

  it('accepts "ß" when stored as "ss"', () => {
    expect(evaluateAnswer('Straße', ['Strasse'])).toBe(true)
  })

  it('accepts "draußen" when stored as "drausen"', () => {
    expect(evaluateAnswer('draußen', ['drausen'])).toBe(true)
  })

  // ── Levenshtein typo tolerance ─────────────────────────────────────────────

  it('accepts a 1-char typo in a word of 5+ characters', () => {
    // "seltsam" (7 chars) — drop one letter
    expect(evaluateAnswer('seltam', ['seltsam'])).toBe(true)
  })

  it('accepts a 1-char substitution in a word of 5+ characters', () => {
    // "shadow" → "shadov"
    expect(evaluateAnswer('shadov', ['shadow'])).toBe(true)
  })

  it('accepts a 1-char insertion in a word of 5+ characters', () => {
    // "outside" → "outsidee"
    expect(evaluateAnswer('outsidee', ['outside'])).toBe(true)
  })

  it('rejects a 2-char typo even for long words', () => {
    // "seltsam" → "seltam" is 1 edit (accepted above), "seltm" is 2 edits
    expect(evaluateAnswer('seltm', ['seltsam'])).toBe(false)
  })

  it('does NOT apply typo tolerance for words shorter than 5 characters', () => {
    // "ruhig" is 5 chars — one less: "ruig" should still be caught by tolerance
    // "do" (2 chars) → "doe" should NOT match "do"
    expect(evaluateAnswer('doe', ['do'])).toBe(false)
  })

  it('does NOT apply typo tolerance to 4-char words', () => {
    // "meet" (4 chars) — a typo "mees" should NOT be accepted
    expect(evaluateAnswer('mees', ['meet'])).toBe(false)
  })

  it('does NOT allow typo tolerance to bridge completely different short words', () => {
    // "do" vs "does" — distance 1 but "does" has only 4 chars, below threshold
    expect(evaluateAnswer('do', ['does'])).toBe(false)
  })

  // ── Multi-word answers ────────────────────────────────────────────────────

  it('accepts multi-word answers with exact match', () => {
    expect(evaluateAnswer('sich erinnern', ['sich erinnern'])).toBe(true)
  })

  it('accepts multi-word answers case-insensitively', () => {
    expect(evaluateAnswer('Sich Erinnern', ['sich erinnern'])).toBe(true)
  })

  it("accepts \"don't worry\" without apostrophe", () => {
    expect(evaluateAnswer('dont worry', ["don't worry"])).toBe(true)
  })

  // ── Real vocab from mission-1 ──────────────────────────────────────────────

  it('matches "quiet" answer variants', () => {
    expect(evaluateAnswer('ruhig',  ['ruhig', 'leise'])).toBe(true)
    expect(evaluateAnswer('leise',  ['ruhig', 'leise'])).toBe(true)
    expect(evaluateAnswer('Ruhig',  ['ruhig', 'leise'])).toBe(true)
  })

  it('matches "remember" answer variants', () => {
    expect(evaluateAnswer('sich erinnern', ['sich erinnern', 'denk dran'])).toBe(true)
    expect(evaluateAnswer('denk dran',     ['sich erinnern', 'denk dran'])).toBe(true)
  })

  it('matches "explore" answer variants', () => {
    expect(evaluateAnswer('erkunden',   ['erkunden', 'erforschen'])).toBe(true)
    expect(evaluateAnswer('erforschen', ['erkunden', 'erforschen'])).toBe(true)
  })
})
