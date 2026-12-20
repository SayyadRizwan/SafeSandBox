import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { pickHindiVoice, resolveSpeechConfig } from './voiceSelection.js'

const RATE_KEY = 'safesandbox.voiceRate'
const listeners = new Set()
let activeOwnerId = null
let ownerCounter = 0

function notifyActiveChange(newOwnerId) {
  activeOwnerId = newOwnerId
  listeners.forEach((fn) => fn(newOwnerId))
}

export function getSavedVoiceRate() {
  try {
    const val = Number(localStorage.getItem(RATE_KEY))
    if (val === 0.8 || val === 0.95 || val === 1.1) return val
  } catch { /* ignore */ }
  return 0.95
}

export function saveVoiceRate(rate) {
  try {
    localStorage.setItem(RATE_KEY, String(rate))
  } catch { /* ignore */ }
}

export function isSpeechSynthesisSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'
}

export function isSpeechRecognitionSupported() {
  return typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
}

function safeGetVoices() {
  if (!isSpeechSynthesisSupported()) return []
  try {
    const list = window.speechSynthesis.getVoices()
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

function waitForVoices(timeoutMs = 450) {
  const existing = safeGetVoices()
  if (existing.length > 0 || !isSpeechSynthesisSupported()) {
    return Promise.resolve(existing)
  }

  return new Promise((resolve) => {
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      try {
        window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged)
      } catch { /* ignore */ }
      resolve(safeGetVoices())
    }
    const onVoicesChanged = () => {
      if (safeGetVoices().length > 0) finish()
    }
    try {
      window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged)
    } catch { /* ignore */ }
    setTimeout(finish, timeoutMs)
  })
}

export function useSpeech(defaultLang = 'en') {
  const supported = isSpeechSynthesisSupported()
  const ownerIdRef = useRef(null)
  if (!ownerIdRef.current) {
    ownerCounter += 1
    ownerIdRef.current = `speech-${ownerCounter}`
  }
  const ownerId = ownerIdRef.current

  const [status, setStatus] = useState('idle') // 'idle' | 'speaking' | 'paused'
  const [errorType, setErrorType] = useState(null) // null | 'hindi_unavailable' | 'speech_error'
  const [voices, setVoices] = useState(() => safeGetVoices())
  const [voicesReady, setVoicesReady] = useState(() => !supported || safeGetVoices().length > 0)

  useEffect(() => {
    if (!supported) {
      setVoicesReady(true)
      return undefined
    }

    const updateVoices = () => {
      const next = safeGetVoices()
      setVoices(next)
      if (next.length > 0) setVoicesReady(true)
    }

    updateVoices()
    const timer = setTimeout(() => setVoicesReady(true), 600)

    try {
      window.speechSynthesis.addEventListener?.('voiceschanged', updateVoices)
    } catch { /* ignore */ }

    return () => {
      clearTimeout(timer)
      try {
        window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoices)
      } catch { /* ignore */ }
    }
  }, [supported])

  useEffect(() => {
    const onActiveChange = (nextOwner) => {
      if (nextOwner !== ownerId) {
        setStatus('idle')
      }
    }
    listeners.add(onActiveChange)
    return () => {
      listeners.delete(onActiveChange)
      if (activeOwnerId === ownerId && supported) {
        try {
          window.speechSynthesis.cancel()
        } catch { /* ignore */ }
        notifyActiveChange(null)
      }
    }
  }, [ownerId, supported])

  // Cancel active speech and clear stale errors when UI language changes
  useEffect(() => {
    setErrorType(null)
    if (activeOwnerId === ownerId && supported) {
      try {
        window.speechSynthesis.cancel()
      } catch { /* ignore */ }
      notifyActiveChange(null)
      setStatus('idle')
    }
  }, [defaultLang, ownerId, supported])

  const hindiVoiceAvailable = useMemo(() => Boolean(pickHindiVoice(voices)), [voices])
  const voiceConfig = useMemo(() => resolveSpeechConfig(voices, defaultLang), [voices, defaultLang])

  const stop = useCallback(() => {
    if (!supported) return
    try {
      window.speechSynthesis.cancel()
    } catch { /* ignore */ }
    if (activeOwnerId === ownerId) {
      notifyActiveChange(null)
    }
    setStatus('idle')
  }, [ownerId, supported])

  const speak = useCallback(
    async (text, langOverride, rateOverride) => {
      const trimmed = String(text || '').trim()
      if (!supported || !trimmed) return false

      const targetLang = langOverride || defaultLang
      setErrorType(null)

      try {
        window.speechSynthesis.cancel()
      } catch { /* ignore */ }
      notifyActiveChange(ownerId)

      let currentVoices = safeGetVoices()
      if (currentVoices.length === 0) {
        currentVoices = await waitForVoices(450)
        if (currentVoices.length > 0) {
          setVoices(currentVoices)
        }
        setVoicesReady(true)
      }

      // If this instance was cancelled while awaiting voices, abort cleanly
      if (activeOwnerId !== ownerId) {
        return false
      }

      const config = resolveSpeechConfig(currentVoices, targetLang, trimmed)
      if (config.missingHindiVoice) {
        notifyActiveChange(null)
        setStatus('idle')
        setErrorType('hindi_unavailable')
        return false
      }

      try {
        const utterance = new SpeechSynthesisUtterance(trimmed)
        utterance.lang = config.requestedLang
        utterance.rate = rateOverride || getSavedVoiceRate()
        if (config.voice) {
          utterance.voice = config.voice
        }

        utterance.onstart = () => {
          if (activeOwnerId === ownerId) {
            setStatus('speaking')
            setErrorType(null)
          }
        }
        utterance.onpause = () => {
          if (activeOwnerId === ownerId) setStatus('paused')
        }
        utterance.onresume = () => {
          if (activeOwnerId === ownerId) setStatus('speaking')
        }
        utterance.onend = () => {
          if (activeOwnerId === ownerId) {
            notifyActiveChange(null)
            setStatus('idle')
          }
        }
        utterance.onerror = (event) => {
          if (activeOwnerId !== ownerId) return
          notifyActiveChange(null)
          setStatus('idle')
          const code = event?.error
          if (code === 'interrupted' || code === 'canceled') return
          if ((code === 'language-unavailable' || code === 'voice-unavailable') && config.effectiveLang === 'hi') {
            setErrorType('hindi_unavailable')
          } else {
            setErrorType('speech_error')
          }
        }

        setStatus('speaking')
        window.speechSynthesis.speak(utterance)
        return true
      } catch {
        notifyActiveChange(null)
        setStatus('idle')
        setErrorType('speech_error')
        return false
      }
    },
    [defaultLang, ownerId, supported],
  )

  const pause = useCallback(() => {
    if (!supported || activeOwnerId !== ownerId) return
    try {
      window.speechSynthesis.pause()
      setStatus('paused')
    } catch {
      setErrorType('speech_error')
    }
  }, [ownerId, supported])

  const resume = useCallback(() => {
    if (!supported || activeOwnerId !== ownerId) return
    try {
      window.speechSynthesis.resume()
      setStatus('speaking')
    } catch {
      setErrorType('speech_error')
    }
  }, [ownerId, supported])

  return {
    supported,
    voicesReady,
    hindiVoiceAvailable,
    voiceConfig,
    status,
    errorType,
    speak,
    pause,
    resume,
    stop,
  }
}

const ORDINAL_MAP = [
  { index: 0, tokens: ['a', 'option a', 'choice a', 'first', 'one', '1', 'पहला', 'एक', 'ए', 'विकल्प ए', 'विकल्प 1', 'विकल्प एक'] },
  { index: 1, tokens: ['b', 'option b', 'choice b', 'second', 'two', '2', 'दूसरा', 'दो', 'बी', 'विकल्प बी', 'विकल्प 2', 'विकल्प दो'] },
  { index: 2, tokens: ['c', 'option c', 'choice c', 'third', 'three', '3', 'तीसरा', 'तीन', 'सी', 'विकल्प सी', 'विकल्प 3', 'विकल्प तीन'] },
  { index: 3, tokens: ['d', 'option d', 'choice d', 'fourth', 'four', '4', 'चौथा', 'चार', 'डी', 'विकल्प डी', 'विकल्प 4', 'विकल्प चार'] },
]

function normalizeSpeech(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[.,!?।'"“”‘’():;-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function matchVoiceOption(transcript, options, language) {
  const clean = normalizeSpeech(transcript)
  if (!clean || !Array.isArray(options) || options.length === 0) return null

  const words = clean.split(' ')

  for (const mapping of ORDINAL_MAP) {
    if (mapping.index >= options.length) continue
    const exactOrPhrase = mapping.tokens.some((token) => {
      if (token.length === 1) return words.includes(token)
      return clean === token || clean.includes(token)
    })
    if (exactOrPhrase) {
      return { option: options[mapping.index], index: mapping.index }
    }
  }

  let best = null
  let bestScore = 0
  options.forEach((option, index) => {
    const labelText = typeof option.text === 'string' ? option.text : option.text?.[language] || option.text?.en || ''
    const optionClean = normalizeSpeech(labelText)
    if (!optionClean) return
    if (optionClean.includes(clean) && clean.length >= 4) {
      const score = clean.length + 20
      if (score > bestScore) {
        bestScore = score
        best = { option, index }
      }
      return
    }
    const optionWords = new Set(optionClean.split(' ').filter((w) => w.length >= 3))
    let overlap = 0
    words.forEach((w) => {
      if (w.length >= 3 && optionWords.has(w)) overlap += 1
    })
    if (overlap > bestScore) {
      bestScore = overlap
      best = { option, index }
    }
  })

  return bestScore >= 1 ? best : null
}
