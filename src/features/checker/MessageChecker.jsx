import { useState } from 'react'
import { LockKeyhole, SearchCheck, Trash2 } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { analyzeMessage } from './rules.js'
import VerdictCard from './VerdictCard.jsx'

export default function MessageChecker() {
  const { t } = useLanguage()
  const [inputText, setInputText] = useState('')
  const [checkedText, setCheckedText] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [error, setError] = useState('')

  const handleAnalyze = (event) => {
    event.preventDefault()
    if (!inputText.trim()) {
      setError(t.checkerEmptyError)
      setAnalysis(null)
      return
    }
    setError('')
    setCheckedText(inputText)
    setAnalysis(analyzeMessage(inputText))
  }

  const handleClear = () => {
    setInputText('')
    setCheckedText('')
    setAnalysis(null)
    setError('')
  }

  const runSample = (sampleText) => {
    setInputText(sampleText)
    setError('')
    setCheckedText(sampleText)
    setAnalysis(analyzeMessage(sampleText))
  }

  return (
    <main className="page-shell checker-page">
      <div className="page-heading">
        <span className="eyebrow">{t.checkerEyebrow}</span>
        <h1>{t.checkerTitle}</h1>
        <p>{t.checkerIntro}</p>
      </div>

      <div className="safety-strip checker-privacy-strip">
        <LockKeyhole size={20} aria-hidden="true" />
        <span>{t.checkerPrivacy}</span>
      </div>

      <form className="checker-card" onSubmit={handleAnalyze}>
        <label htmlFor="scam-message-input" className="checker-label">
          {t.checkerInputLabel}
        </label>
        <textarea
          id="scam-message-input"
          className="checker-textarea"
          rows={5}
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value)
            if (error) setError('')
          }}
          placeholder={t.checkerPlaceholder}
          dir="auto"
        />

        {error && (
          <p className="inline-error checker-error" role="alert">
            {error}
          </p>
        )}

        <div className="checker-actions">
          <button type="submit" className="button button-primary">
            <SearchCheck size={19} aria-hidden="true" />
            <span>{t.checkerAnalyze}</span>
          </button>
          <button type="button" className="button button-outline" onClick={handleClear} disabled={!inputText && !analysis}>
            <Trash2 size={18} aria-hidden="true" />
            <span>{t.checkerClear}</span>
          </button>
        </div>

        <div className="checker-samples">
          <span>{t.checkerSamplesLabel}</span>
          <button type="button" className="sample-pill" onClick={() => runSample(t.checkerSampleTextKyc)}>
            {t.checkerSampleKyc}
          </button>
          <button type="button" className="sample-pill" onClick={() => runSample(t.checkerSampleTextPower)}>
            {t.checkerSamplePower}
          </button>
          <button type="button" className="sample-pill" onClick={() => runSample(t.checkerSampleTextSafe)}>
            {t.checkerSampleSafe}
          </button>
        </div>
      </form>

      {analysis && <VerdictCard messageText={checkedText} analysis={analysis} />}
    </main>
  )
}
