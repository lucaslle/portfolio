import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { useTranslation } from '../i18n/useTranslation'
import { useTheme } from '../theme/useTheme'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'

// largeur du bord adouci du masque ; la même valeur est utilisée dans global.css
const REVEAL_FEATHER = 160

export const ThemeSwitch = () => {
  const { t } = useTranslation()
  const { mode, setMode } = useTheme()
  const isLight = mode === 'light'

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = isLight ? 'dark' : 'light'

    if (!('startViewTransition' in document) || prefersReducedMotion()) {
      setMode(next)
      return
    }

    // le nouveau thème se dévoile depuis le switch : le CSS de ::view-transition-new anime le masque jusqu'à ce rayon
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + REVEAL_FEATHER

    const root = document.documentElement
    root.style.setProperty('--reveal-x', `${x}px`)
    root.style.setProperty('--reveal-y', `${y}px`)
    root.style.setProperty('--reveal-radius', `${radius}px`)

    const transition = document.startViewTransition(() => flushSync(() => setMode(next)))
    void transition.finished.finally(() => {
      root.style.removeProperty('--reveal-x')
      root.style.removeProperty('--reveal-y')
      root.style.removeProperty('--reveal-radius')
    })
  }

  return (
    <button type="button" role="switch" aria-checked={isLight} aria-label={t.a11y.lightMode} className="theme-switch" onClick={toggle}>
      <span className="theme-switch__knob">
        <svg className="theme-switch__icon theme-switch__icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        <svg className="theme-switch__icon theme-switch__icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      </span>
    </button>
  )
}
