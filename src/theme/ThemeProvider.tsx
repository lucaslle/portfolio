import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { readMode, storeMode } from './modeStorage'
import { applyPalette, buildPalette, THEME_BACKGROUNDS } from './palette'
import type { ThemeMode } from './palette'
import { ThemeContext } from './ThemeContext'

type ThemeProviderProps = {
  children: ReactNode
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [mode, setModeState] = useState<ThemeMode>(readMode)
  const palette = useMemo(() => buildPalette(THEME_BACKGROUNDS[mode]), [mode])

  // avant le premier affichage : pas de flash de la palette par défaut
  useLayoutEffect(() => {
    applyPalette(palette)
    document.documentElement.style.colorScheme = mode
  }, [palette, mode])

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next)
    storeMode(next)
  }, [])

  const value = useMemo(() => ({ mode, setMode, palette }), [mode, setMode, palette])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
