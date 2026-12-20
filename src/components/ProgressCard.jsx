import { ArrowUpRight, BookOpenCheck, CircleCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import ProgressIndicator from './ProgressIndicator.jsx'
export default function ProgressCard({ progress, total }) {
  const { t } = useLanguage()
  const completion = Math.round((Object.keys(progress.byScenario).length / total) * 100)
  const score = progress.attempts ? Math.round((progress.correct / progress.attempts) * 100) : 0
  return <section className="progress-card"><div className="section-heading"><div><span className="eyebrow">{t.progress}</span><h2>{t.progressTitle}</h2></div><Link className="text-link" to="/progress">{t.viewProgress}<ArrowUpRight size={17}/></Link></div><div className="stats-grid"><div className="stat-block"><span className="stat-icon mint-icon"><CircleCheck size={19}/></span><div><strong>{Object.keys(progress.byScenario).length}<small> / {total}</small></strong><span>{t.completed}</span></div></div><div className="stat-block"><span className="stat-icon blue-icon"><Sparkles size={19}/></span><div><strong>{score}<small>%</small></strong><span>{t.score}</span></div></div></div><ProgressIndicator className="progress-track" value={completion} label={t.completion}/><div className="card-footer"><span>{t.attempted}: {progress.attempts}</span><span>{completion}%</span></div><div className="mini-tip"><BookOpenCheck size={18}/><span>{progress.attempts ? (progress.incorrect ? t.recommendationLow : t.recommendationHigh) : t.emptyStats}</span></div></section>
}
