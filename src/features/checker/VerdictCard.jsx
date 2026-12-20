import { AlertTriangle, ArrowRight, CheckCircle2, Info, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.jsx'
import SpeakButton from '../voice/SpeakButton.jsx'
import RedFlagHighlight from './RedFlagHighlight.jsx'

export default function VerdictCard({ messageText, analysis }) {
  const { language, t } = useLanguage()

  if (!analysis || analysis.empty) return null

  const verdictMeta = {
    likely_scam: {
      icon: ShieldAlert,
      title: t.checkerVerdictLikely,
      subtitle: t.checkerVerdictLikelySub,
      tone: 'danger',
    },
    be_careful: {
      icon: AlertTriangle,
      title: t.checkerVerdictCareful,
      subtitle: t.checkerVerdictCarefulSub,
      tone: 'warn',
    },
    no_obvious_red_flags: {
      icon: CheckCircle2,
      title: t.checkerVerdictClear,
      subtitle: t.checkerVerdictClearSub,
      tone: 'safe',
    },
  }[analysis.verdict]

  const Icon = verdictMeta.icon

  const speechSummary = [
    verdictMeta.title,
    verdictMeta.subtitle,
    ...analysis.findings.map((f) => `${f.title[language]}. ${f.explanation[language]}`),
    `${t.checkerActionTitle}: ${analysis.recommendedAction[language]}`,
    t.checkerDisclaimer,
  ].join(' ')

  return (
    <section className={`verdict-card verdict-${verdictMeta.tone}`} aria-live="polite">
      <div className="verdict-header">
        <div className="verdict-badge-row">
          <span className="verdict-icon" aria-hidden="true">
            <Icon size={26} />
          </span>
          <div>
            <h2>{verdictMeta.title}</h2>
            <p>{verdictMeta.subtitle}</p>
          </div>
        </div>
        <SpeakButton text={speechSummary} />
      </div>

      <RedFlagHighlight text={messageText} highlights={analysis.highlights} />

      <div className="verdict-findings">
        <h3>{t.checkerReasonsTitle}</h3>
        {analysis.findings.length === 0 ? (
          <p className="verdict-empty-findings">{t.checkerNoReasons}</p>
        ) : (
          <ul className="finding-list">
            {analysis.findings.map((finding) => (
              <li key={finding.id} className={`finding-item ${finding.severity}`}>
                <strong>{finding.title[language]}</strong>
                <p>{finding.explanation[language]}</p>
                {finding.matchedPhrases.length > 0 && (
                  <div className="finding-matches">
                    {finding.matchedPhrases.slice(0, 4).map((phrase) => (
                      <span key={phrase} className="finding-chip">“{phrase}”</span>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="verdict-action-box">
        <strong>{t.checkerActionTitle}</strong>
        <p>{analysis.recommendedAction[language]}</p>
      </div>

      <div className="verdict-disclaimer">
        <Info size={18} aria-hidden="true" />
        <p>{t.checkerDisclaimer}</p>
      </div>

      <div className="verdict-recovery-cta">
        <span>{t.checkerRecoveryPrompt}</span>
        <Link to="/recovery" className="button button-outline">
          {t.checkerRecoveryLink}
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  )
}
