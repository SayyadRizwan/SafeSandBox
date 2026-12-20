import { useEffect, useRef, useState } from 'react'
import { Check, Mic, MicOff, RotateCcw, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { isSpeechRecognitionSupported, matchVoiceOption } from './useSpeech.js'

export default function VoiceAnswerButton({ options, onConfirm, disabled = false }) {
  const { language, t } = useLanguage()
  const supported = isSpeechRecognitionSupported()
  const recognitionRef = useRef(null)

  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [suggested, setSuggested] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setTranscript('')
    setSuggested(null)
    setError('')
  }, [options])

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort()
      } catch { /* ignore */ }
    }
  }, [])

  if (!supported) {
    return (
      <p className="voice-unsupported-note">
        <MicOff size={16} aria-hidden="true" />
        <span>{t.voiceRecognitionUnsupported}</span>
      </p>
    )
  }

  const stopListening = () => {
    try {
      recognitionRef.current?.stop()
    } catch { /* ignore */ }
    setListening(false)
  }

  const startListening = () => {
    if (disabled) return
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return

    setError('')
    setTranscript('')
    setSuggested(null)

    try {
      const recognition = new SpeechRecognition()
      recognitionRef.current = recognition
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN'
      recognition.interimResults = false
      recognition.continuous = false
      recognition.maxAlternatives = 3

      recognition.onstart = () => setListening(true)
      recognition.onresult = (event) => {
        const resultList = event.results?.[0]
        const primary = resultList?.[0]?.transcript || ''
        setTranscript(primary)

        let matched = matchVoiceOption(primary, options, language)
        if (!matched && resultList) {
          for (let i = 1; i < resultList.length; i += 1) {
            matched = matchVoiceOption(resultList[i]?.transcript, options, language)
            if (matched) break
          }
        }
        if (matched) {
          setSuggested(matched)
        } else {
          setError(t.voiceNoMatch)
        }
      }
      recognition.onerror = () => {
        setListening(false)
        setError(t.voiceMicError)
      }
      recognition.onend = () => {
        setListening(false)
      }

      recognition.start()
    } catch {
      setListening(false)
      setError(t.voiceMicError)
    }
  }

  const confirmChoice = () => {
    if (!suggested) return
    const id = suggested.option.id
    setSuggested(null)
    setTranscript('')
    setError('')
    onConfirm(id)
  }

  const resetVoice = () => {
    setSuggested(null)
    setTranscript('')
    setError('')
  }

  const getOptionLabel = (option) => {
    if (!option) return ''
    return typeof option.text === 'string' ? option.text : option.text?.[language] || option.text?.en || ''
  }

  return (
    <div className="voice-answer-box">
      <div className="voice-answer-trigger-row">
        {listening ? (
          <button type="button" className="button voice-answer-btn listening" onClick={stopListening}>
            <Mic size={19} aria-hidden="true" />
            <span>{t.voiceStopListening}</span>
          </button>
        ) : (
          <button type="button" className="button button-outline voice-answer-btn" onClick={startListening} disabled={disabled}>
            <Mic size={19} aria-hidden="true" />
            <span>{t.voiceAnswerBtn}</span>
          </button>
        )}
        {listening && <span className="voice-listening-pill">{t.voiceListening}</span>}
      </div>

      {transcript && !suggested && error && (
        <div className="voice-feedback-card warn" role="status">
          <p><strong>{t.voiceHeardLabel}:</strong> “{transcript}”</p>
          <p>{error}</p>
        </div>
      )}

      {!transcript && error && (
        <div className="voice-feedback-card warn" role="status">
          <p>{error}</p>
        </div>
      )}

      {suggested && (
        <div className="voice-confirm-card" role="region" aria-live="polite">
          <p className="voice-heard"><strong>{t.voiceHeardLabel}:</strong> “{transcript}”</p>
          <div className="voice-suggested-option">
            <span className="voice-suggested-label">{t.voiceSuggestedLabel}</span>
            <strong>
              <span className="response-letter">{String.fromCharCode(65 + suggested.index)}</span>
              <span>{getOptionLabel(suggested.option)}</span>
            </strong>
          </div>
          <div className="voice-confirm-actions">
            <button type="button" className="button button-primary" onClick={confirmChoice}>
              <Check size={18} aria-hidden="true" />
              <span>{t.voiceConfirmBtn}</span>
            </button>
            <button type="button" className="button button-outline" onClick={startListening}>
              <RotateCcw size={17} aria-hidden="true" />
              <span>{t.voiceRetryBtn}</span>
            </button>
            <button type="button" className="button button-outline" onClick={resetVoice}>
              <X size={17} aria-hidden="true" />
              <span>{t.voiceCancelBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
