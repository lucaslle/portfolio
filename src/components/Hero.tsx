import { lazy, Suspense, useMemo, useRef, type CSSProperties, type PointerEvent } from 'react'
import { HERO_TECHS } from '../data/portfolio'
import { useIsCompact } from '../hooks/useIsCompact'
import { useTranslation } from '../i18n/useTranslation'
import { useTheme } from '../theme/useTheme'
import { buildBadgeImage } from '../utils/badgeImage'
import { scrollToSection } from '../utils/scrollToSection'
import { CvLink } from './CvLink'
import ShinyText from './reactbits/ShinyText/ShinyText'
import StarBorder from './reactbits/StarBorder/StarBorder'
import TextType from './reactbits/TextType/TextType'

const Lanyard = lazy(() => import('./reactbits/Lanyard/Lanyard'))

const BADGE_SIZE_DESKTOP = 0.56
const BADGE_SIZE_COMPACT = 0.36

// --i décale l'apparition de chaque bloc (voir .reveal dans global.css)
const stagger = (index: number) => ({ '--i': index }) as CSSProperties

export const Hero = () => {
  const { t } = useTranslation()
  const { palette } = useTheme()
  const [headlineFirst, headlineSecond] = t.hero.headline
  const frontImage = useMemo(() => buildBadgeImage('front', t.role, palette), [t.role, palette])
  const backImage = useMemo(() => buildBadgeImage('back', t.role, palette), [t.role, palette])
  const isCompact = useIsCompact()
  const badgeSize = isCompact ? BADGE_SIZE_COMPACT : BADGE_SIZE_DESKTOP
  const anchor = isCompact ? 'center' : 'right'
  const headlineRef = useRef<HTMLHeadingElement>(null)

  // chaque ligne reçoit la position du curseur dans son propre repère pour son halo (voir ::after)
  const followPointer = ({ clientX, clientY }: PointerEvent<HTMLElement>) => {
    headlineRef.current?.querySelectorAll<HTMLElement>('.hero__headline-line').forEach((line) => {
      const rect = line.getBoundingClientRect()
      line.style.setProperty('--mx', `${clientX - rect.left}px`)
      line.style.setProperty('--my', `${clientY - rect.top}px`)
    })
  }

  const releasePointer = () => {
    headlineRef.current?.querySelectorAll<HTMLElement>('.hero__headline-line').forEach((line) => {
      line.style.removeProperty('--mx')
      line.style.removeProperty('--my')
    })
  }

  return (
    <section id="home" className="hero" onPointerMove={followPointer} onPointerLeave={releasePointer}>

      <div className="hero__body">
        <div className="hero__badge reveal" style={stagger(0)}>
          <ShinyText text={t.hero.badge} color={palette.shiny} shineColor={palette.ice} speed={3} />
        </div>

        <h1 ref={headlineRef} className="hero__headline">
          <span className="hero__headline-mask">
            <span className="hero__headline-line" data-text={headlineFirst} style={stagger(1)}>
              {headlineFirst}
            </span>
          </span>
          <span className="hero__headline-mask">
            <span className="hero__headline-line hero__headline-line--accent" data-text={headlineSecond} style={stagger(2)}>
              {headlineSecond}
            </span>
          </span>
        </h1>

        <div className="hero__role reveal" style={stagger(3)}>
          {/* key : repart de zéro au changement de langue plutôt que de finir le mot en cours. */}
          <TextType
            key={t.tag}
            as="span"
            text={t.hero.roles}
            typingSpeed={70}
            deletingSpeed={40}
            pauseDuration={1800}
            cursorCharacter="_"
          />
        </div>

        <p className="hero__lead reveal" style={stagger(4)}>{t.hero.lead}</p>

        <ul className="hero__techs reveal" style={stagger(5)} aria-label={t.hero.techs}>
          {HERO_TECHS.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        <div className="hero__actions reveal" style={stagger(6)}>
          <StarBorder
            as="button"
            type="button"
            color={palette.violet}
            trailColor={palette.cyan}
            backgroundColor={palette.ice}
            textColor={palette.ink}
            radius={10}
            onClick={() => scrollToSection('portfolio')}
          >
            {t.about.viewProjects}
          </StarBorder>

          <StarBorder
            as="button"
            type="button"
            color={palette.violet}
            backgroundColor={palette.cardSurface}
            textColor={palette.ice}
            radius={10}
            onClick={() => scrollToSection('contact')}
          >
            {t.about.contact}
          </StarBorder>

          <CvLink className="cv-link">{t.cv}</CvLink>
        </div>
      </div>

      <div className="hero__lanyard" aria-hidden="true">
        <Suspense fallback={null}>
          <Lanyard
            frontImage={frontImage}
            backImage={backImage}
            cardColor={palette.cardSurface}
            metal="silver"
            strapColor={palette.strap}
            anchor={anchor}
            interactionScope="window"
            size={badgeSize}
          />
        </Suspense>
      </div>

      <div className="hero__scroll reveal" style={stagger(8)} aria-hidden="true">
        <span className="hero__scroll-line" />
        SCROLL
      </div>
    </section>
  )
}
