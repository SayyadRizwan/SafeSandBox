import { ArrowRight, ArrowUpRight, ArrowDownLeft, BookOpenCheck, Gift, Headset, HeartHandshake, MonitorSmartphone, PhoneCall, ShieldAlert, ShieldCheck, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { scenarios } from '../../../data/scenarios.js'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import LessonProgress from './LessonProgress.jsx'
import LessonCard from '../../../components/LessonCard.jsx'

const icons = { ShieldAlert, ArrowDownLeft, Gift, MonitorSmartphone, Headset, Zap, PhoneCall, HeartHandshake }

export default function LearningDashboard({ progress }) {
  const { language, t } = useLanguage()
  const completed = new Set(Object.keys(progress.byScenario || {}))
  const nextScenario = scenarios.find((scenario) => !completed.has(scenario.id)) || scenarios[0]
  const continueTo = `/learn/${nextScenario.id}`

  return <main className="page-shell learning-dashboard">
    <section className="learning-welcome">
      <div className="learning-welcome-copy"><span className="welcome-chip"><ShieldCheck size={15}/>{t.guideName}</span><h1>{t.learningWelcome}</h1><p>{t.learningWelcomeCopy}</p><Link className="button button-primary" to={continueTo}>{progress.attempts ? t.continueLearning : t.startLearningJourney}<ArrowRight size={18}/></Link></div>
      <div className="learning-welcome-art" aria-hidden="true"><span className="didi-avatar"><ShieldCheck size={33}/></span><span className="didi-orbit orbit-one"/><span className="didi-orbit orbit-two"/><span className="didi-spark">✦</span></div>
    </section>
    <LessonProgress progress={progress} total={scenarios.length}/>
    <div className="learning-topic-heading"><div><span className="eyebrow">{t.learningPath}</span><h2>{t.todayHeading}</h2><p>{t.todayCopy}</p></div><Link to={continueTo} className="learning-continue-link">{t.continueLearning}<ArrowUpRight size={17}/></Link></div>
    <section className="lesson-grid" aria-label={t.todayHeading}>{scenarios.map((scenario, index) => {
      const Icon = icons[scenario.icon] || BookOpenCheck
      const isDone = completed.has(scenario.id)
      const lessonResult = progress.lessonResults?.[scenario.id]
      const score = lessonResult?.bestScore
      return <LessonCard key={scenario.id} to={`/learn/${scenario.id}`} icon={Icon} iconClass={`lesson-icon-${scenario.icon}`}
        completed={isDone} status={isDone ? t.completedLabel : t.notStarted} topic={scenario.tag[language]}
        title={scenario.title[language]} description={scenario.summary[language]} duration={`${scenario.duration} ${t.minuteLabel}`}
        difficulty={scenario.level === 'beginner' ? t.beginner : t.intermediate} action={isDone ? t.reviewLesson : t.startLesson} score={score}/>
    })}</section>
  </main>
}
