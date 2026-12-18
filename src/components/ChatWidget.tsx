import { useEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import photo from '../assets/photo.webp'
import { useChat } from '../hooks/useChat'
import { useTranslation } from '../i18n/useTranslation'
import { scrollToSection } from '../utils/scrollToSection'

const MAX_LENGTH = 500

export const ChatWidget = () => {
  const { t, locale } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const { messages, isLoading, error, send, reset } = useChat(locale, t.chat.mockReply)
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages, isLoading, error])

  const submit = (text: string) => {
    if (!text.trim() || isLoading) return
    setDraft('')
    void send(text)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit(draft)
  }

  const handlePanelKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') setIsOpen(false)
  }

  const goToContact = () => {
    setIsOpen(false)
    scrollToSection('contact')
  }

  return createPortal(
    <div className="chat">
      {isOpen ? (
        <section className="chat__panel" role="dialog" aria-label={t.chat.title} onKeyDown={handlePanelKeyDown}>
          <header className="chat__head">
            <img className="chat__avatar" src={photo} alt="" width={40} height={40} />
            <div className="chat__who">
              <h3 className="chat__title">{t.chat.title}</h3>
              <p className="chat__subtitle">{t.chat.subtitle}</p>
            </div>
            <button type="button" className="modal__close" aria-label={t.chat.close} onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </header>

          <div ref={logRef} className="chat__log" role="log" aria-live="polite">
            {messages.length === 0 ? (
              <>
                <p className="chat__intro">{t.chat.intro}</p>
                <ul className="chat__suggestions">
                  {t.chat.suggestions.map((question) => (
                    <li key={question}>
                      <button type="button" className="chat__suggestion" onClick={() => submit(question)}>
                        <span>{question}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              messages.map((message, index) => (
                <p key={index} className={`chat__message chat__message--${message.role}`}>
                  {message.content}
                </p>
              ))
            )}

            {isLoading ? <p className="chat__status">{t.chat.thinking}</p> : null}

            {error ? (
              <div className="chat__error" role="alert">
                <p>{error === 'rate' ? t.chat.errorRate : t.chat.errorFailed}</p>
                <button type="button" className="chat__link" onClick={goToContact}>
                  {t.chat.contact}
                </button>
              </div>
            ) : null}

            {messages.length > 0 && !isLoading ? (
              <button type="button" className="chat__link" onClick={reset}>
                {t.chat.reset}
              </button>
            ) : null}
          </div>

          <div className="chat__foot">
            <form className="chat__form" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                className="chat__input"
                type="text"
                maxLength={MAX_LENGTH}
                value={draft}
                placeholder={t.chat.placeholder}
                aria-label={t.chat.placeholder}
                autoComplete="off"
                onChange={(event) => setDraft(event.target.value)}
              />
              <button type="submit" className="chat__send" aria-label={t.chat.send} disabled={isLoading || !draft.trim()}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </button>
            </form>
            <p className="chat__disclaimer">{t.chat.disclaimer}</p>
          </div>
        </section>
      ) : (
        <button type="button" className="chat__launcher" onClick={() => setIsOpen(true)}>
          <img className="chat__launcher-avatar" src={photo} alt="" width={32} height={32} />
          <span>{t.chat.open}</span>
        </button>
      )}
    </div>,
    document.body,
  )
}
