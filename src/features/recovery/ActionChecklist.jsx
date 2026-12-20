import { Check, RotateCcw } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import SpeakButton from '../voice/SpeakButton.jsx'

export default function ActionChecklist({ steps, checkedIds, onToggle, onReset }) {
  const { language, t } = useLanguage()
  const completedCount = steps.filter((step) => checkedIds.includes(step.id)).length
  const pct = steps.length ? Math.round((completedCount / steps.length) * 100) : 0

  const speechText = steps
    .map((step, idx) => `${idx + 1}. ${step.title[language]}. ${step.detail[language]}`)
    .join(' ')

  return (
    <section className="recovery-checklist-card" aria-label={t.recoveryChecklistTitle}>
      <div className="recovery-checklist-head">
        <div>
          <h2>{t.recoveryChecklistTitle}</h2>
          <p className="recovery-progress-text">
            {t.recoveryChecklistProgress
              .replace('{done}', String(completedCount))
              .replace('{total}', String(steps.length))}
          </p>
        </div>
        <div className="recovery-checklist-tools">
          <SpeakButton text={speechText} />
          {completedCount > 0 && (
            <button type="button" className="button button-outline" onClick={onReset}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>{t.recoveryChecklistReset}</span>
            </button>
          )}
        </div>
      </div>

      <div className="overall-track recovery-track" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </div>

      <ul className="recovery-step-list">
        {steps.map((step, idx) => {
          const isChecked = checkedIds.includes(step.id)
          return (
            <li key={step.id} className={`recovery-step-item ${isChecked ? 'checked' : ''}`}>
              <label className="recovery-step-label">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggle(step.id)}
                />
                <span className="recovery-checkbox-box" aria-hidden="true">
                  {isChecked ? <Check size={17} strokeWidth={2.8} /> : <span>{idx + 1}</span>}
                </span>
                <span className="recovery-step-copy">
                  <strong>{step.title[language]}</strong>
                  <small>{step.detail[language]}</small>
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
