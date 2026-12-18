import type { ThemeMode } from './palette'

const MODE_KEY = 'portfolio:theme'

export const readMode = (): ThemeMode => {
  try {
    return window.localStorage.getItem(MODE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export const storeMode = (mode: ThemeMode): void => {
  try {
    window.localStorage.setItem(MODE_KEY, mode)
  } catch {
    // stockage indisponible : le mode reste valable pour la visite en cours
  }
}
