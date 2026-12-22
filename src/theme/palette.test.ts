import { describe, expect, it } from 'vitest'
import { buildPalette, contrast, THEME_BACKGROUNDS } from './palette'

describe.each(Object.entries(THEME_BACKGROUNDS))('thème %s', (_, background) => {
  const palette = buildPalette(background)

  it('garde le texte lisible sur le fond (WCAG AA)', () => {
    expect(contrast(palette.text, palette.bg)).toBeGreaterThanOrEqual(4.5)
  })

  it('garde le libellé lisible sur les boutons d’accent', () => {
    expect(contrast(palette.onAccent, palette.violet)).toBeGreaterThanOrEqual(3)
  })
})
