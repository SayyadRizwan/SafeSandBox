import { ArrowRight, BookOpenCheck, CircleCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../../context/LanguageContext.jsx'
import ResultsPanel from '../../../components/ResultsPanel.jsx'
import RetryButton from '../../../components/RetryButton.jsx'
import SpeakButton from '../../voice/SpeakButton.jsx'

export default function LessonResult({ scenario, result, language, onTryAgain, nextScenario }) {
  const { t } = useLanguage()
  const takeawaySpeech = `${scenario.summary[language]}. ${t.rememberThis}: ${scenario.takeaway[language]}`
  return <ResultsPanel className="lesson-result">
    <span className="lesson-result-icon"><CircleCheck size={30}/></span>
    <span className="eyebrow">{t.lessonComplete}</span>
    <h2>{result.mistakes === 0 ? t.perfectLesson : t.lessonFinished}</h2>
    <p className="lesson-result-summary">{t.resultEncouragement}</p>
    <div className="lesson-result-speak"><SpeakButton text={takeawaySpeech}/></div>
    <div className="lesson-score-grid"><div><strong>{result.correct}/{result.questionsAnswered}</strong><span>{t.questionsCorrect}</span></div><div><strong>{result.mistakes}</strong><span>{t.mistakesMade}</span></div><div><strong>{result.score}%</strong><span>{t.lessonScore}</span></div></div>
    <div className="learning-takeaway"><span><BookOpenCheck size={19}/></span><div><strong>{t.knowledgeLearned}</strong><p>{scenario.summary[language]}</p></div></div>
    <div className="learning-takeaway memorable"><span><Sparkles size={19}/></span><div><strong>{t.rememberThis}</strong><p>{scenario.takeaway[language]}</p></div></div>
    <div className="lesson-result-actions"><RetryButton onClick={onTryAgain}>{t.tryAgain}</RetryButton>{nextScenario ? <Link className="button button-primary" to={`/learn/${nextScenario.id}`}>{t.nextLesson}<ArrowRight size={17}/></Link> : <Link className="button button-primary" to="/learn">{t.backLessons}<ArrowRight size={17}/></Link>}</div>
    <Link className="lesson-back-link" to="/learn">{t.backLessons}</Link>
  </ResultsPanel>
}
