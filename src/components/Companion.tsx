type CompanionProps = {
  size: number
  isThinking?: boolean
}

// Bouledogue français fauve : couleurs fixes, lisibles sur fond sombre comme sur fond clair.
const FUR = '#d6a36b'
const EAR_INNER = '#f0b8b0'
const MASK = '#6b4a35'
const INK = '#1b0f3a'
const WHITE = '#ffffff'

export const Companion = ({ size, isThinking = false }: CompanionProps) => (
  <svg className={isThinking ? 'companion companion--thinking' : 'companion'} viewBox="0 -2 96 96" width={size} height={size} aria-hidden="true">
    <g className="companion__body">
      <g className="companion__ear companion__ear--left">
        <path d="M16 50C6 30 10 10 20 6C32 8 40 24 42 36Z" fill={FUR} />
        <path d="M19 40C14 26 16 16 21 13C28 16 33 26 35 34Z" fill={EAR_INNER} />
      </g>
      <g className="companion__ear companion__ear--right">
        <path d="M80 50C90 30 86 10 76 6C64 8 56 24 54 36Z" fill={FUR} />
        <path d="M77 40C82 26 80 16 75 13C68 16 63 26 61 34Z" fill={EAR_INNER} />
      </g>
      <rect x="12" y="28" width="72" height="58" rx="26" fill={FUR} />
      <path d="M40 42q8-5 16 0M43 37q5-3 10 0" fill="none" stroke={MASK} strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
      <ellipse cx="48" cy="68" rx="23" ry="16" fill={MASK} />
      <g className="companion__eyes">
        <g className="companion__eye">
          <g className="companion__pupil">
            <circle cx="33" cy="50" r="5.2" fill={INK} />
            <circle cx="34.8" cy="48.2" r="1.7" fill={WHITE} />
          </g>
        </g>
        <g className="companion__eye">
          <g className="companion__pupil">
            <circle cx="63" cy="50" r="5.2" fill={INK} />
            <circle cx="64.8" cy="48.2" r="1.7" fill={WHITE} />
          </g>
        </g>
      </g>
      <rect x="39" y="56" width="18" height="11" rx="5.5" fill={INK} />
      <path d="M48 67v4M48 71q-7 6-14 1M48 71q7 6 14 1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M34 73l2-5l3 5zM57 73l2-5l3 5z" fill={WHITE} />
    </g>
  </svg>
)
