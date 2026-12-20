import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { scenarios } from '../../../data/scenarios.js'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import Button from '../../../components/Button.jsx'
import ChatMessage from './ChatMessage.jsx'
import LessonResult from './LessonResult.jsx'
import ResponseOptions from './ResponseOptions.jsx'
import { useLearningSession } from '../hooks/useLearningSession.js'

export default function ChatLearningInterface({ scenario, progress, onComplete }) {
  const { language, t } = useLanguage()
  const { session, answer, continueSession, restart } = useLearningSession(scenario, language)
  const endRef = useRef(null)
  const completionRecorded = useRef(false)
  const nextScenario = scenarios[scenarios.findIndex((item) => item.id === scenario.id) + 1]
  const step = session.answered ? session.questionsAnswered : Math.min(session.questionsAnswered + 1, 2)

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }) }, [session.messages.length])

  const moveForward = () => {
    const result = continueSession()
    if (result && !completionRecorded.current) {
      completionRecorded.current = true
      onComplete(scenario.id, result)
    }
  }
  const tryAgain = () => { completionRecorded.current = false; restart() }

  return <main className="page-shell chat-learning-page">
    <div className="chat-lesson-heading"><Link className="chat-back-link" to="/learn"><ArrowLeft size={18}/>{t.backLessons}</Link><div className="chat-lesson-title"><span className="eyebrow">{t.lessonLabel} · {scenario.tag[language]}</span><h1>{scenario.title[language]}</h1></div></div>
    {!session.result && <div className="chat-step-progress"><div className="step-track" role="progressbar" aria-valuenow={session.questionsAnswered} aria-valuemin="0" aria-valuemax="2" aria-label={`${t.questionLabel} ${step} ${t.of} 2`}><span className="active"/><span className={session.questionsAnswered > 0 ? 'active' : ''}/></div><span>{t.questionLabel} {step} {t.of} 2</span></div>}
    <section className="chat-learning-card">
      <header className="chat-guide-header"><span className="chat-guide-avatar"><ShieldCheck size={22}/></span><div><strong>{t.guideName}</strong><small>{t.practiceGuide}</small></div><span className="chat-practice-tag">{t.practiceOnly}</span></header>
      <div className="chat-messages" aria-live="polite" aria-relevant="additions text">{session.messages.map((message) => <ChatMessage message={{ ...message, text: message.localizedText?.[language] ?? message.text }} guideName={t.guideName} key={message.id}/>)}<div ref={endRef}/></div>
      {session.result ? <LessonResult scenario={scenario} result={session.result} language={language} onTryAgain={tryAgain} nextScenario={nextScenario}/> : session.answered ? <div className="chat-continue-row"><p><Check size={16}/>{t.answerSaved}</p><Button onClick={moveForward}>{session.pendingNextId ? t.continueConversation : t.seeResult}<ArrowRight size={17}/></Button></div> : <ResponseOptions options={scenario.questions[session.questionId].options} language={language} onChoose={answer}/>}
    </section>
    <p className="chat-safety-note"><ShieldCheck size={16}/>{t.learningSafetyNote}</p>
    {session.result && <div className="chat-session-footer"><span>{t.completedLessons}: {Object.keys(progress.byScenario || {}).length} / {scenarios.length}</span><Link to="/progress">{t.viewLearningProgress}<ArrowRight size={15}/></Link></div>}
  </main>
}
