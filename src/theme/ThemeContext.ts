import { createContext } from 'react'
import type { Palette, ThemeMode } from './palette'

export type ThemeContextValue = {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  palette: Palette
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
