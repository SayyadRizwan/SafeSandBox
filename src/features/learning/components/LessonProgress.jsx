import { BookOpenCheck, CircleCheck, Sparkles } from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import ProgressIndicator from '../../../components/ProgressIndicator.jsx'

export default function LessonProgress({ progress, total }) {
  const { t } = useLanguage()
  const completed = Object.keys(progress.byScenario || {}).length
  const percent = total ? Math.round((completed / total) * 100) : 0
  return <section className="lesson-progress-panel" aria-label={t.learningProgress}>
    <div className="lesson-progress-stats"><div><span className="lesson-stat-icon"><BookOpenCheck size={19}/></span><strong>{total}</strong><small>{t.lessonsAvailable}</small></div><div><span className="lesson-stat-icon"><CircleCheck size={19}/></span><strong>{completed}</strong><small>{t.lessonsCompleted}</small></div><div><span className="lesson-stat-icon"><Sparkles size={19}/></span><strong>{percent}%</strong><small>{t.learningProgress}</small></div></div>
    <ProgressIndicator className="lesson-progress-track" value={percent} label={t.learningProgress}/>
    <div className="lesson-progress-caption"><span>{completed} {t.of} {total} {t.lessonsCompleted}</span><span>{percent}%</span></div>
  </section>
}
