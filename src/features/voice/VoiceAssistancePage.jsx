import { useState } from 'react'
import { ArrowRight, BookOpenCheck, CheckCircle2, LifeBuoy, LockKeyhole, Mic, SearchCheck, Volume2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.jsx'
import SpeakButton from './SpeakButton.jsx'
import VoiceAnswerButton from './VoiceAnswerButton.jsx'
import { getSavedVoiceRate, isSpeechRecognitionSupported, isSpeechSynthesisSupported, saveVoiceRate, useSpeech } from './useSpeech.js'

export default function VoiceAssistancePage() {
  const { language, t } = useLanguage()
  const [rate, setRate] = useState(getSavedVoiceRate)
  const [demoResult, setDemoResult] = useState('')
  const { voicesReady, hindiVoiceAvailable } = useSpeech(language)

  const ttsSupported = isSpeechSynthesisSupported()
  const sttSupported = isSpeechRecognitionSupported()
  const showHindiStatus = ttsSupported && language === 'hi' && voicesReady

  const rates = [
    { value: 0.8, label: t.voicePaceSlow },
    { value: 0.95, label: t.voicePaceNormal },
    { value: 1.1, label: t.voicePaceFast },
  ]

  const demoOptions = [
    { id: 'safe', text: { en: t.voiceDemoOptA, hi: t.voiceDemoOptA } },
    { id: 'risky', text: { en: t.voiceDemoOptB, hi: t.voiceDemoOptB } },
  ]

  const handleRateChange = (nextRate) => {
    setRate(nextRate)
    saveVoiceRate(nextRate)
  }

  return (
    <main className="page-shell voice-page">
      <div className="page-heading">
        <span className="eyebrow">{t.voiceEyebrow}</span>
        <h1>{t.voiceTitle}</h1>
        <p>{t.voiceIntro}</p>
      </div>

      <div className="safety-strip voice-privacy-banner">
        <LockKeyhole size={20} aria-hidden="true" />
        <span>{t.voicePrivacyNote}</span>
      </div>

      <section className="voice-grid" aria-label={t.voiceTitle}>
        <article className="voice-card">
          <div className="voice-card-header">
            <span className="overview-icon mint-icon" aria-hidden="true"><Volume2 size={22} /></span>
            <div>
              <h2>{t.voiceReadAloudTitle}</h2>
              <div className="voice-status-row">
                <span className={`voice-status-badge ${ttsSupported ? 'ok' : 'muted'}`}>
                  {ttsSupported ? t.voiceStatusSupported : t.voiceStatusUnsupported}
                </span>
                {showHindiStatus && (
                  <span className={`voice-status-badge ${hindiVoiceAvailable ? 'ok' : 'warn'}`}>
                    {hindiVoiceAvailable ? t.voiceHindiReady : t.voiceHindiMissingBadge}
                  </span>
                )}
              </div>
            </div>
          </div>
          <p>{t.voiceReadAloudDesc}</p>

          <div className="voice-pace-group">
            <span className="field-label">{t.voicePaceLabel}</span>
            <div className="voice-pace-buttons" role="group" aria-label={t.voicePaceLabel}>
              {rates.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`voice-pace-btn ${rate === item.value ? 'active' : ''}`}
                  onClick={() => handleRateChange(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="voice-sample-box">
            <strong>{t.voiceSampleTitle}</strong>
            <p>{t.voiceSampleText}</p>
            <SpeakButton text={t.voiceSampleText} rate={rate} />
          </div>
        </article>

        <article className="voice-card">
          <div className="voice-card-header">
            <span className="overview-icon blue-icon" aria-hidden="true"><Mic size={22} /></span>
            <div>
              <h2>{t.voiceAnswersTitle}</h2>
              <span className={`voice-status-badge ${sttSupported ? 'ok' : 'muted'}`}>
                {sttSupported ? t.voiceStatusSupported : t.voiceStatusUnsupported}
              </span>
            </div>
          </div>
          <p>{t.voiceAnswersDesc}</p>

          <div className="voice-sample-box">
            <div className="voice-demo-question-row">
              <p><strong>{t.voiceDemoQuestion}</strong></p>
              <SpeakButton text={t.voiceDemoQuestion} compact rate={rate} />
            </div>
            <div className="voice-demo-options">
              {demoOptions.map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  className="learning-response-button"
                  onClick={() => setDemoResult(opt.id)}
                >
                  <span className="response-letter">{String.fromCharCode(65 + idx)}</span>
                  <span>{opt.text[language]}</span>
                </button>
              ))}
            </div>

            <VoiceAnswerButton options={demoOptions} onConfirm={(id) => setDemoResult(id)} />

            {demoResult && (
              <div className={`voice-demo-result ${demoResult === 'safe' ? 'safe' : 'care'}`} role="status">
                <CheckCircle2 size={19} aria-hidden="true" />
                <span>{demoResult === 'safe' ? t.voiceDemoConfirmed : t.voiceDemoConfirmedCare}</span>
              </div>
            )}
          </div>
        </article>
      </section>

      <section className="voice-where-section">
        <h2>{t.voiceTryWhereTitle}</h2>
        <div className="voice-where-grid">
          <Link to="/learn" className="voice-where-card">
            <span className="quick-icon lavender-icon"><BookOpenCheck size={22} /></span>
            <div>
              <strong>{t.voiceTryLearn}</strong>
              <small>{t.voiceTryLearnDesc}</small>
            </div>
            <ArrowRight size={18} />
          </Link>
          <Link to="/checker" className="voice-where-card">
            <span className="quick-icon mint-icon"><SearchCheck size={22} /></span>
            <div>
              <strong>{t.voiceTryChecker}</strong>
              <small>{t.voiceTryCheckerDesc}</small>
            </div>
            <ArrowRight size={18} />
          </Link>
          <Link to="/recovery" className="voice-where-card">
            <span className="quick-icon peach-icon"><LifeBuoy size={22} /></span>
            <div>
              <strong>{t.voiceTryRecovery}</strong>
              <small>{t.voiceTryRecoveryDesc}</small>
            </div>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  )
}
