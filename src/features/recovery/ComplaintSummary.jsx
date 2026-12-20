import { useState } from 'react'
import { Check, Copy, LockKeyhole } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function ComplaintSummary({ incident, steps, checkedIds }) {
  const { language, t } = useLanguage()
  const [whenHappened, setWhenHappened] = useState('')
  const [channel, setChannel] = useState('')
  const [amount, setAmount] = useState('')
  const [notes, setNotes] = useState('')
  const [copied, setCopied] = useState(false)

  const completedSteps = steps.filter((step) => checkedIds.includes(step.id))
  const completedText = completedSteps.length
    ? completedSteps.map((s) => `- ${s.title[language]}`).join('\n')
    : `- ${t.recoveryNoStepsChecked}`

  const summaryText =
    language === 'hi'
      ? [
          '=== साइबर धोखाधड़ी शिकायत सारांश (SafeSandbox) ===',
          `स्थिति: ${incident.label.hi}`,
          `तारीख और समय: ${whenHappened.trim() || t.recoveryNotSpecified}`,
          `माध्यम (कैसे हुआ): ${channel.trim() || t.recoveryNotSpecified}`,
          `लगभग राशि: ${amount.trim() || t.recoveryNotSpecified}`,
          `विवरण: ${notes.trim() || t.recoveryNotSpecified}`,
          '',
          `${t.recoveryStepsCompletedLabel}:`,
          completedText,
          '',
          'आधिकारिक रिपोर्टिंग:',
          '- राष्ट्रीय हेल्पलाइन: 1930',
          '- पोर्टल: https://cybercrime.gov.in',
        ].join('\n')
      : [
          '=== Cyber Fraud Complaint Summary (SafeSandbox) ===',
          `Incident Type: ${incident.label.en}`,
          `Approximate Date & Time: ${whenHappened.trim() || t.recoveryNotSpecified}`,
          `Channel / Method: ${channel.trim() || t.recoveryNotSpecified}`,
          `Approximate Amount: ${amount.trim() || t.recoveryNotSpecified}`,
          `General Description: ${notes.trim() || t.recoveryNotSpecified}`,
          '',
          `${t.recoveryStepsCompletedLabel}:`,
          completedText,
          '',
          'Official Reporting Channels (India):',
          '- National Cybercrime Helpline: 1930',
          '- Portal: https://cybercrime.gov.in',
        ].join('\n')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = summaryText
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
      } finally {
        document.body.removeChild(textarea)
      }
    }
  }

  return (
    <section className="recovery-summary-card" aria-label={t.recoverySummaryTitle}>
      <h2>{t.recoverySummaryTitle}</h2>
      <p>{t.recoverySummaryIntro}</p>

      <div className="recovery-privacy-warning">
        <LockKeyhole size={18} aria-hidden="true" />
        <strong>{t.recoverySummaryWarning}</strong>
      </div>

      <div className="recovery-form-grid">
        <label className="recovery-field">
          <span>{t.recoveryFieldWhen}</span>
          <input
            type="text"
            value={whenHappened}
            onChange={(e) => setWhenHappened(e.target.value)}
            placeholder={t.recoveryFieldWhenPlaceholder}
          />
        </label>
        <label className="recovery-field">
          <span>{t.recoveryFieldChannel}</span>
          <input
            type="text"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            placeholder={t.recoveryFieldChannelPlaceholder}
          />
        </label>
        <label className="recovery-field">
          <span>{t.recoveryFieldAmount}</span>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={t.recoveryFieldAmountPlaceholder}
          />
        </label>
        <label className="recovery-field recovery-field-full">
          <span>{t.recoveryFieldNotes}</span>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t.recoveryFieldNotesPlaceholder}
          />
        </label>
      </div>

      <div className="recovery-preview-box">
        <span className="eyebrow">{t.recoverySummaryPreviewLabel}</span>
        <pre className="recovery-summary-pre" dir="auto">{summaryText}</pre>
      </div>

      <div className="recovery-copy-row">
        <button type="button" className="button button-primary" onClick={handleCopy}>
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          <span>{copied ? t.recoveryCopied : t.recoveryCopyBtn}</span>
        </button>
      </div>
    </section>
  )
}
