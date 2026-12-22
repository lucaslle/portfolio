import { afterEach, describe, expect, it, vi } from 'vitest'
import { readMode } from './modeStorage'

const stubStorage = (getItem: () => string | null) => vi.stubGlobal('window', { localStorage: { getItem } })

afterEach(() => vi.unstubAllGlobals())

describe('readMode', () => {
  it.each([
    ['light', 'light'],
    ['dark', 'dark'],
    ['#ff0000', 'dark'],
    [null, 'dark'],
  ])('lit %s comme %s', (stored, expected) => {
    stubStorage(() => stored)
    expect(readMode()).toBe(expected)
  })

  it('reste en sombre quand le stockage est bloqué', () => {
    stubStorage(() => {
      throw new Error('bloqué')
    })
    expect(readMode()).toBe('dark')
  })
})
