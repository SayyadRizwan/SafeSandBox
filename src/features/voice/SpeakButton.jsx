import { Pause, Play, Square, Volume2, VolumeX } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { containsDevanagari } from './voiceSelection.js'
import { useSpeech } from './useSpeech.js'

export default function SpeakButton({ text, label, compact = false, className = '', rate }) {
  const { language, t } = useLanguage()
  const {
    supported,
    voicesReady,
    hindiVoiceAvailable,
    status,
    errorType,
    speak,
    pause,
    resume,
    stop,
  } = useSpeech(language)

  if (!text?.trim()) return null

  if (!supported) {
    return (
      <span className={`speak-fallback ${compact ? 'compact' : ''} ${className}`} title={t.voiceUnavailable}>
        <VolumeX size={16} aria-hidden="true" />
        <span>{t.voiceUnavailable}</span>
      </span>
    )
  }

  const needsHindi = language === 'hi' || containsDevanagari(text)
  const hindiMissing = needsHindi && ((voicesReady && !hindiVoiceAvailable) || errorType === 'hindi_unavailable')

  if (hindiMissing) {
    return (
      <span className={`speak-fallback speak-fallback-warn ${compact ? 'compact' : ''} ${className}`} role="status">
        <VolumeX size={16} aria-hidden="true" />
        <span>{t.voiceHindiUnavailable}</span>
      </span>
    )
  }

  if (status === 'idle') {
    return (
      <div className={`speak-idle-wrap ${compact ? 'compact' : ''} ${className}`}>
        <button
          type="button"
          className={`speak-btn ${compact ? 'speak-btn-compact' : ''}`}
          onClick={() => speak(text, language, rate)}
          aria-label={label || t.listenLabel}
        >
          <Volume2 size={18} aria-hidden="true" />
          <span>{label || t.listenLabel}</span>
        </button>
        {errorType === 'speech_error' && (
          <span className="speak-fallback speak-fallback-warn" role="status">
            <VolumeX size={15} aria-hidden="true" />
            <span>{t.voiceSpeechError}</span>
          </span>
        )}
      </div>
    )
  }

  return (
    <div className={`speak-controls ${compact ? 'compact' : ''} ${className}`} role="group" aria-label={status === 'paused' ? t.pausedLabel : t.speakingLabel}>
      {status === 'speaking' ? (
        <button type="button" className="speak-btn active" onClick={pause}>
          <Pause size={17} aria-hidden="true" />
          <span>{t.pauseLabel}</span>
        </button>
      ) : (
        <button type="button" className="speak-btn active" onClick={resume}>
          <Play size={17} aria-hidden="true" />
          <span>{t.resumeLabel}</span>
        </button>
      )}
      <button type="button" className="speak-stop-btn" onClick={stop} aria-label={t.stopLabel}>
        <Square size={15} aria-hidden="true" />
        <span>{t.stopLabel}</span>
      </button>
    </div>
  )
}
