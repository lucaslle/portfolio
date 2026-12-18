import { useRef, useState } from 'react'
import type { Locale } from '../types'

export type ChatMessage = { role: 'user' | 'assistant'; content: string }

export type ChatError = 'rate' | 'failed'

// URL du proxy de l'agent (Cloudflare Worker). Sans elle, le widget n'existe qu'en développement, avec une réponse factice.
const CHAT_URL = import.meta.env.VITE_CHAT_URL as string | undefined

export const IS_CHAT_ENABLED = Boolean(CHAT_URL) || import.meta.env.DEV

const TIMEOUT_MS = 30_000
// Impair : l'historique envoyé commence et finit par un message du visiteur.
const HISTORY_LIMIT = 9
const MOCK_DELAY_MS = 900

class RateLimitError extends Error {}

const requestReply = async (messages: ChatMessage[], locale: Locale, mockReply: string): Promise<string> => {
  if (!CHAT_URL) {
    await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS))
    return mockReply
  }

  const response = await fetch(CHAT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, locale }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })

  if (response.status === 429) throw new RateLimitError()
  if (!response.ok) throw new Error(`Réponse ${response.status}`)

  const data: { reply?: unknown } = await response.json()
  if (typeof data.reply !== 'string' || !data.reply) throw new Error('Réponse invalide')

  return data.reply
}

export const useChat = (locale: Locale, mockReply: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<ChatError | null>(null)
  // Une réponse qui arrive après « Nouvelle conversation » est ignorée.
  const generation = useRef(0)

  const send = async (text: string) => {
    const content = text.trim()
    if (!content || isLoading) return

    generation.current += 1
    const current = generation.current
    const history: ChatMessage[] = [...messages, { role: 'user', content }]

    setMessages(history)
    setError(null)
    setIsLoading(true)

    try {
      const reply = await requestReply(history.slice(-HISTORY_LIMIT), locale, mockReply)
      if (current === generation.current) setMessages([...history, { role: 'assistant', content: reply }])
    } catch (caught) {
      if (current === generation.current) setError(caught instanceof RateLimitError ? 'rate' : 'failed')
    } finally {
      if (current === generation.current) setIsLoading(false)
    }
  }

  const reset = () => {
    generation.current += 1
    setMessages([])
    setError(null)
    setIsLoading(false)
  }

  return { messages, isLoading, error, send, reset }
}
