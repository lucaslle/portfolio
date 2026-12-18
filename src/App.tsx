import { useCallback, useState } from 'react'
import { About } from './components/About'
import { ChatWidget } from './components/ChatWidget'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { GridBackdrop } from './components/GridBackdrop'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Loader } from './components/Loader'
import { Portfolio } from './components/Portfolio'
import ClickSpark from './components/reactbits/ClickSpark/ClickSpark'
import { SECTION_IDS } from './data/portfolio'
import { IS_CHAT_ENABLED } from './hooks/useChat'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useTheme } from './theme/useTheme'
import { markIntroSeen, shouldPlayIntro } from './utils/introSeen'
import { scrollToSection } from './utils/scrollToSection'

export const App = () => {
  const section = useScrollSpy(SECTION_IDS)
  const [isLoading, setIsLoading] = useState(shouldPlayIntro)
  const { palette } = useTheme()

  const finishLoading = useCallback(() => {
    markIntroSeen()
    setIsLoading(false)
  }, [])

  return (
    <ClickSpark sparkColor={[palette.violet, palette.lilac, palette.cyan]} sparkCount={9} sparkRadius={22}>
      <div className={isLoading ? 'page page--loading' : 'page'}>
        <GridBackdrop />

        <Header activeSection={section} onNavigate={scrollToSection} />

        <main className="shell">
          <Hero />
          <About />
          <Portfolio />
          <Contact />
        </main>

        <Footer />
      </div>

      {isLoading ? <Loader onDone={finishLoading} /> : IS_CHAT_ENABLED ? <ChatWidget /> : null}
    </ClickSpark>
  )
}
