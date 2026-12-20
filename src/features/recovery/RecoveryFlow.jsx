import { useState } from 'react'
import { AlertCircle, ExternalLink, Info, LockKeyhole, PhoneCall, ShieldAlert } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import SpeakButton from '../voice/SpeakButton.jsx'
import ActionChecklist from './ActionChecklist.jsx'
import ComplaintSummary from './ComplaintSummary.jsx'
import { getStepsForIncident, INCIDENT_OPTIONS } from './recoveryData.js'

export default function RecoveryFlow() {
  const { language, t } = useLanguage()
  const [selectedId, setSelectedId] = useState(INCIDENT_OPTIONS[0].id)
  const [checkedByIncident, setCheckedByIncident] = useState({})

  const selectedIncident = INCIDENT_OPTIONS.find((item) => item.id === selectedId) || INCIDENT_OPTIONS[0]
  const steps = getStepsForIncident(selectedIncident.id)
  const checkedIds = checkedByIncident[selectedIncident.id] || []

  const toggleStep = (stepId) => {
    setCheckedByIncident((current) => {
      const existing = current[selectedIncident.id] || []
      const next = existing.includes(stepId)
        ? existing.filter((id) => id !== stepId)
        : [...existing, stepId]
      return { ...current, [selectedIncident.id]: next }
    })
  }

  const resetChecklist = () => {
    setCheckedByIncident((current) => ({ ...current, [selectedIncident.id]: [] }))
  }

  const guidanceSpeech = `${selectedIncident.label[language]}. ${selectedIncident.guidance[language]} ${t.recoveryBankUrgent}`

  return (
    <main className="page-shell recovery-page">
      <div className="page-heading">
        <span className="eyebrow">{t.recoveryEyebrow}</span>
        <h1>{t.recoveryTitle}</h1>
        <p>{t.recoveryIntro}</p>
      </div>

      <section className="recovery-channels-grid" aria-label={t.recoveryHelplineLabel}>
        <div className="recovery-channel-card helpline">
          <span className="recovery-channel-icon" aria-hidden="true">
            <PhoneCall size={24} />
          </span>
          <div>
            <span className="eyebrow">{t.recoveryHelplineLabel}</span>
            <strong className="recovery-helpline-number">{t.recoveryHelplineNumber}</strong>
            <p>{t.recoveryHelplineNote}</p>
          </div>
        </div>
        <div className="recovery-channel-card portal">
          <span className="recovery-channel-icon" aria-hidden="true">
            <ShieldAlert size={24} />
          </span>
          <div>
            <span className="eyebrow">{t.recoveryPortalLabel}</span>
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="recovery-portal-link"
            >
              <span>{t.recoveryPortalUrl}</span>
              <ExternalLink size={17} aria-hidden="true" />
            </a>
            <p>{t.recoveryNoGuarantee}</p>
          </div>
        </div>
      </section>

      <div className="safety-strip recovery-privacy-banner">
        <LockKeyhole size={20} aria-hidden="true" />
        <span>{t.recoveryPrivacyRule}</span>
      </div>

      <section className="recovery-selector-card" aria-label={t.recoveryQuestion}>
        <h2>{t.recoveryQuestion}</h2>
        <p className="recovery-question-hint">{t.recoveryQuestionHint}</p>
        <div className="recovery-option-grid" role="radiogroup" aria-label={t.recoveryQuestion}>
          {INCIDENT_OPTIONS.map((option) => {
            const active = option.id === selectedIncident.id
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`recovery-option-btn ${active ? 'active' : ''}`}
                onClick={() => setSelectedId(option.id)}
              >
                <span className="recovery-radio-dot" aria-hidden="true" />
                <span>{option.label[language]}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className={`recovery-guidance-card ${selectedIncident.urgentBankNotice ? 'urgent' : ''}`}>
        <div className="recovery-guidance-head">
          <div className="recovery-guidance-title">
            <AlertCircle size={22} aria-hidden="true" />
            <h2>{t.recoveryImmediateTitle}</h2>
          </div>
          <SpeakButton text={guidanceSpeech} />
        </div>
        <p className="recovery-guidance-text">{selectedIncident.guidance[language]}</p>
        <div className="recovery-bank-callout">
          <Info size={18} aria-hidden="true" />
          <p>{t.recoveryBankUrgent}</p>
        </div>
      </section>

      <ActionChecklist
        steps={steps}
        checkedIds={checkedIds}
        onToggle={toggleStep}
        onReset={resetChecklist}
      />

      <ComplaintSummary
        incident={selectedIncident}
        steps={steps}
        checkedIds={checkedIds}
      />
    </main>
  )
}
