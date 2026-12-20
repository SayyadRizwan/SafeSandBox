import { useEffect, useState } from 'react'
import { Cloud, LockKeyhole, Sparkles, Users } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { scenarios } from '../../data/scenarios.js'
import { fetchCommunityInsights, getApiBaseUrl } from './apiClient.js'

export default function CommunityInsightsCard({ initialInsights = null }) {
  const { language, t } = useLanguage()
  const apiConfigured = Boolean(getApiBaseUrl())
  const [insights, setInsights] = useState(initialInsights)
  const [status, setStatus] = useState(() => (initialInsights ? 'ready' : apiConfigured ? 'loading' : 'local'))

  useEffect(() => {
    if (initialInsights) {
      setInsights(initialInsights)
      setStatus('ready')
    }
  }, [initialInsights])

  useEffect(() => {
    if (!apiConfigured) {
      setStatus('local')
      return undefined
    }

    let cancelled = false
    setStatus((prev) => (prev === 'ready' ? 'ready' : 'loading'))
    fetchCommunityInsights().then((res) => {
      if (cancelled) return
      if (res.ok && res.insights) {
        setInsights(res.insights)
        setStatus('ready')
      } else {
        setStatus((prev) => (prev === 'ready' ? 'ready' : 'offline'))
      }
    })

    return () => {
      cancelled = true
    }
  }, [apiConfigured])

  return (
    <section className="progress-detail community-insights-card" aria-label={t.communityTitle}>
      <div className="section-heading">
        <div>
          <span className="eyebrow">{t.communityEyebrow}</span>
          <h2>{t.communityTitle}</h2>
        </div>
        <span className={`completion-badge ${status === 'ready' ? '' : 'community-badge-local'}`}>
          {status === 'ready' ? t.communityBadgeSynced : t.communityBadgeLocal}
        </span>
      </div>

      <p className="progress-description">{t.communityIntro}</p>

      {status === 'loading' && (
        <p className="community-note">{t.communityLoading}</p>
      )}

      {status === 'local' && (
        <div className="community-fallback-box">
          <LockKeyhole size={18} aria-hidden="true" />
          <p>{t.communityLocalModeNote}</p>
        </div>
      )}

      {status === 'offline' && (
        <div className="community-fallback-box">
          <Cloud size={18} aria-hidden="true" />
          <p>{t.communityOfflineNote}</p>
        </div>
      )}

      {status === 'ready' && insights && (
        <>
          <div className="community-stats-grid">
            <div className="overview-stat">
              <span className="overview-icon mint-icon" aria-hidden="true"><Users size={20} /></span>
              <strong>{insights.totalAttempts}</strong>
              <span>{t.communityTotalAttempts}</span>
            </div>
            <div className="overview-stat">
              <span className="overview-icon blue-icon" aria-hidden="true"><Sparkles size={20} /></span>
              <strong>{insights.averageScore}%</strong>
              <span>{t.communityAvgScore}</span>
            </div>
            <div className="overview-stat">
              <span className="overview-icon lavender-icon" aria-hidden="true"><Cloud size={20} /></span>
              <strong>{insights.perfectRate}%</strong>
              <span>{t.communityPerfectRate}</span>
            </div>
          </div>

          {insights.byScenario?.length > 0 ? (
            <div className="community-scenario-list">
              <h3>{t.communityTopScenarios}</h3>
              {insights.byScenario.slice(0, 4).map((row) => {
                const scenario = scenarios.find((s) => s.id === row.scenarioId)
                const title = scenario ? scenario.title[language] : row.scenarioId
                return (
                  <div className="scenario-progress-row" key={row.scenarioId}>
                    <div className="scenario-progress-main">
                      <strong>{title}</strong>
                      <div className="small-track">
                        <span style={{ width: `${Math.min(100, row.averageScore)}%` }} />
                      </div>
                    </div>
                    <span className="scenario-progress-score">
                      {row.attempts} {t.communityAttemptsLabel} · {row.averageScore}%
                    </span>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="community-note">{t.communityEmpty}</p>
          )}
        </>
      )}

      <div className="privacy-note">
        <LockKeyhole size={16} aria-hidden="true" />
        <span>{t.communityPrivacyNote}</span>
      </div>
    </section>
  )
}
