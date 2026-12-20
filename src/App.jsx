import { useEffect, useState } from 'react'
import { Routes, Route, Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpenCheck, Check, CircleCheck, HeartHandshake, LifeBuoy, LockKeyhole, RotateCcw, SearchCheck, ShieldCheck, Sparkles, Volume2, WalletCards } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Button from './components/Button.jsx'
import ProgressCard from './components/ProgressCard.jsx'
import EmergencyInfoCard from './components/EmergencyInfoCard.jsx'
import { scenarios } from './data/scenarios.js'
import { useLanguage } from './context/LanguageContext.jsx'
import { readProgress, recordLessonResult } from './features/progress/storage.js'
import { submitAnonymousAttempt } from './features/progress/apiClient.js'
import CommunityInsightsCard from './features/progress/CommunityInsightsCard.jsx'
import { usePaymentSimulator } from './features/upi/hooks/usePaymentSimulator.js'
import AppSelector from './features/upi/components/AppSelector.jsx'
import PurplePay from './features/upi/interfaces/PurplePay.jsx'
import SimplePay from './features/upi/interfaces/SimplePay.jsx'
import WalletPay from './features/upi/interfaces/WalletPay.jsx'
import LearningDashboard from './features/learning/components/LearningDashboard.jsx'
import ChatLearningInterface from './features/learning/components/ChatLearningInterface.jsx'
import MessageChecker from './features/checker/MessageChecker.jsx'
import RecoveryFlow from './features/recovery/RecoveryFlow.jsx'
import VoiceAssistancePage from './features/voice/VoiceAssistancePage.jsx'
import SpeakButton from './features/voice/SpeakButton.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  const [progress, setProgress] = useState(readProgress)
  const [communityInsights, setCommunityInsights] = useState(null)
  const simulator = usePaymentSimulator()
  const { language, t } = useLanguage()
  const onLessonComplete = (id, result) => {
    setProgress((current) => recordLessonResult(current, id, result))
    if (result?.answers?.length) {
      submitAnonymousAttempt({ scenarioId: id, language, answers: result.answers }).then((res) => {
        if (res.ok && res.insights) {
          setCommunityInsights(res.insights)
        }
      })
    }
  }
  return <><ScrollToTop/><Navbar/><Routes><Route path="/" element={<Dashboard progress={progress}/>}/><Route path="/learn" element={<LearningDashboard progress={progress}/>}/><Route path="/learn/:scenarioId" element={<LearningLessonRoute progress={progress} onComplete={onLessonComplete}/>}/><Route path="/pay" element={<AppSelector/>}/><Route path="/pay/:appId" element={<PracticeRoute simulator={simulator}/>}/><Route path="/progress" element={<Progress progress={progress} communityInsights={communityInsights}/>}/><Route path="/checker" element={<MessageChecker/>}/><Route path="/recovery" element={<RecoveryFlow/>}/><Route path="/voice" element={<VoiceAssistancePage/>}/><Route path="*" element={<NotFound/>}/></Routes><footer className="site-footer"><div className="footer-brand"><ShieldCheck size={18}/> SafeSandbox <span>·</span> {t.tagline}</div><p>{t.warning}</p></footer></>
}

function PracticeRoute({ simulator }) {
  const { appId } = useParams()
  const common = { balance: simulator.balance, history: simulator.history, pay: simulator.pay, onReset: simulator.reset }
  if (appId === 'purple') return <PurplePay {...common}/> 
  if (appId === 'simple') return <SimplePay {...common}/> 
  if (appId === 'wallet') return <WalletPay {...common}/> 
  return <Navigate to="/pay" replace/>
}

function LearningLessonRoute({ progress, onComplete }) {
  const { scenarioId } = useParams()
  const scenario = scenarios.find((item) => item.id === scenarioId)
  if (!scenario) return <Navigate to="/learn" replace/>
  return <ChatLearningInterface key={scenario.id} scenario={scenario} progress={progress} onComplete={onComplete}/>
}
function Dashboard({ progress }) {
  const { t } = useLanguage()
  return <main className="page-shell winter-dashboard"><div className="hero-grid"><section className="hero-panel"><div className="hero-copy"><span className="welcome-chip"><span className="pulse-dot"/>{t.hello}, {t.welcomeHome}</span><p className="winter-tagline">{t.winterTagline}</p><h1>{t.welcome}</h1><p>{t.intro}</p><div className="hero-actions"><Link to="/learn" className="button button-primary">{t.start}<ArrowRight size={18}/></Link><Link to="/pay" className="button button-outline">{t.practice}<WalletCards size={18}/></Link></div><div className="hero-proof"><ShieldCheck size={18}/><span>{t.warning}</span></div></div><div className="hero-illustration" aria-hidden="true"><div className="orb orb-one"/><div className="orb orb-two"/><div className="hero-card"><span className="hero-card-icon"><ShieldCheck size={26}/></span><span className="hero-card-label">{t.safePractice}</span><strong>₹ 0.00</strong><div className="card-dashes"><i/><i/><i/></div></div><div className="float-badge"><span><Check size={15}/></span> {t.warning}</div><div className="hero-spark spark-a">✦</div><div className="hero-spark spark-b">✧</div></div></section><aside className="daily-card"><div className="daily-icon"><HeartHandshake size={24}/></div><span className="eyebrow">{t.gentle}</span><h3>{t.familyTitle}</h3><p>{t.familyIntro}</p><div className="daily-art" aria-hidden="true"><div className="leaf leaf-a"/><div className="leaf leaf-b"/><div className="daily-plant"/></div></aside></div>
    <div className="home-section-grid"><ProgressCard progress={progress} total={scenarios.length}/><section className="quick-card"><div className="section-heading"><div><span className="eyebrow">{t.safeSpace}</span><h2>{t.beginQuestion}</h2></div></div><div className="quick-links"><Link to="/learn" className="quick-link"><span className="quick-icon lavender-icon"><BookOpenCheck size={22}/></span><span><strong>{t.learnCard}</strong><small>{t.learnCardText}</small></span><ArrowUpRight size={19}/></Link><Link to="/pay" className="quick-link"><span className="quick-icon mint-icon"><WalletCards size={22}/></span><span><strong>{t.practice}</strong><small>{t.payCardText}</small></span><ArrowUpRight size={19}/></Link><Link to="/checker" className="quick-link"><span className="quick-icon blue-icon"><SearchCheck size={22}/></span><span><strong>{t.checkerNav}</strong><small>{t.checkerIntro}</small></span><ArrowUpRight size={19}/></Link><Link to="/recovery" className="quick-link"><span className="quick-icon peach-icon"><LifeBuoy size={22}/></span><span><strong>{t.recoveryNav}</strong><small>{t.recoveryIntro}</small></span><ArrowUpRight size={19}/></Link><Link to="/voice" className="quick-link"><span className="quick-icon mint-icon"><Volume2 size={22}/></span><span><strong>{t.voiceNav}</strong><small>{t.voiceIntro}</small></span><ArrowUpRight size={19}/></Link></div></section></div>
    <div className="safety-strip"><LockKeyhole size={20}/><span><strong>{t.safetyTitle}</strong> {t.safetyText}</span><SpeakButton text={`${t.safetyTitle} ${t.safetyText}`} compact/><span className="strip-check"><Check size={16}/></span></div><EmergencyInfoCard label={t.emergencyLabel} title={t.emergencyTitle} speakText={`${t.emergencyTitle}. ${t.emergencyBody}`}><p>{t.emergencyBody}</p></EmergencyInfoCard></main>
}

function Progress({ progress, communityInsights }) {
  const { language, t } = useLanguage()
  const unique = Object.keys(progress.byScenario).length
  const completion = Math.round((unique / scenarios.length) * 100)
  const score = progress.attempts ? Math.round((progress.correct / progress.attempts) * 100) : 0
  return <main className="page-shell"><div className="page-heading"><span className="eyebrow">{t.progressSub}</span><h1>{t.progressTitle}</h1><p>{t.progressIntro}</p></div><section className="progress-overview"><div className="overview-stat"><span className="overview-icon mint-icon"><BookOpenCheck size={22}/></span><strong>{progress.attempts}</strong><span>{t.attempted}</span></div><div className="overview-stat"><span className="overview-icon blue-icon"><CircleCheck size={22}/></span><strong>{progress.correct}</strong><span>{t.correctAnswers}</span></div><div className="overview-stat"><span className="overview-icon peach-icon"><HeartHandshake size={22}/></span><strong>{progress.incorrect}</strong><span>{t.incorrectAnswers}</span></div><div className="overview-stat"><span className="overview-icon lavender-icon"><Sparkles size={22}/></span><strong>{score}%</strong><span>{t.score}</span></div></section><section className="progress-detail"><div className="section-heading"><div><span className="eyebrow">{t.journey}</span><h2>{t.scenarioResults}</h2></div><span className="completion-badge">{completion}% {t.completion}</span></div><div className="overall-track"><span style={{ width: `${completion}%` }}/></div><p className="progress-description">{t.completionText.replace('{done}', unique).replace('{total}', scenarios.length)}</p><div className="scenario-progress-list">{scenarios.map((s, i) => { const row = progress.byScenario[s.id] || { attempts: 0, correct: 0, incorrect: 0 }; return <div className="scenario-progress-row" key={s.id}><span className="progress-step-icon">{row.attempts ? <Check size={16}/> : i + 1}</span><div className="scenario-progress-main"><strong>{s.title[language]}</strong><div className="small-track"><span style={{ width: `${row.attempts ? Math.min(row.correct / row.attempts, 1) * 100 : 0}%` }}/></div></div><span className="scenario-progress-score">{row.attempts ? `${row.correct}/${row.attempts} ${t.accurate}` : t.noAttempts}</span></div>})}</div></section><div className="progress-nudge"><span className="nudge-icon"><Sparkles size={21}/></span><div><strong>{t.recommendation}</strong><p>{progress.incorrect ? t.recommendationLow : progress.attempts ? t.recommendationHigh : t.emptyStats}</p></div><Link to="/learn" className="button button-outline">{t.goLearn}<ArrowRight size={16}/></Link></div><CommunityInsightsCard initialInsights={communityInsights}/><div className="privacy-note"><LockKeyhole size={16}/>{t.noData}</div></main>
}

function NotFound() {
  const { t } = useLanguage()
  return <main className="page-shell not-found"><span className="eyebrow">SafeSandbox</span><h1>{t.homeMissing}</h1><Link to="/" className="button button-primary">{t.homeLabel} <ArrowRight size={17}/></Link></main>
}
export default App
