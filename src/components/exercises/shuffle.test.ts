import { describe, it, expect } from 'vitest'
import { shuffled, shuffledTiles } from './shuffle'

describe('shuffled', () => {
  it('does not mutate the input', () => {
    const input = ['a', 'b', 'c', 'd']
    shuffled(input)
    expect(input).toEqual(['a', 'b', 'c', 'd'])
  })

  it('keeps every element exactly once', () => {
    const input = ['a', 'b', 'c', 'd', 'e']
    expect([...shuffled(input)].sort()).toEqual([...input].sort())
  })

  it('does not always leave the first element first', () => {
    const input = ['a', 'b', 'c', 'd', 'e']
    const firsts = new Set(Array.from({ length: 50 }, () => shuffled(input)[0]))
    expect(firsts.size).toBeGreaterThan(1)
  })
})

describe('shuffledTiles', () => {
  const tiles = ['are', 'you', 'What', 'looking', 'for?']
  const correctOrder = ['What', 'are', 'you', 'looking', 'for?']

  it('never hands back the solution order', () => {
    for (let i = 0; i < 200; i++) {
      expect(shuffledTiles(tiles, correctOrder).join(' ')).not.toBe(correctOrder.join(' '))
    }
  })

  it('falls back to the tile order when no correctOrder is given', () => {
    for (let i = 0; i < 200; i++) {
      expect(shuffledTiles(tiles).join(' ')).not.toBe(tiles.join(' '))
    }
  })

  it('keeps every tile, duplicates included', () => {
    const dupes = ['to', 'go', 'to', 'school']
    expect([...shuffledTiles(dupes)].sort()).toEqual([...dupes].sort())
  })

  it('returns a single tile unchanged rather than looping forever', () => {
    expect(shuffledTiles(['Hello'])).toEqual(['Hello'])
  })
})
