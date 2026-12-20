import { ArrowRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LessonCard({ to, icon: Icon, iconClass = '', completed, status, topic, title, description, duration, difficulty, action, score }) {
  return <Link className={`lesson-card ${completed ? 'is-complete' : ''}`} to={to}>
    <div className="lesson-card-top"><span className={`lesson-card-icon ${iconClass}`}><Icon size={22}/></span><span className={`lesson-state ${completed ? 'done' : ''}`}>{status}</span></div>
    <span className="lesson-topic">{topic}</span><h3>{title}</h3><p>{description}</p>
    <div className="lesson-meta"><span><Clock3 size={14}/>{duration}</span><span>{difficulty}</span></div>
    <div className="lesson-card-bottom"><strong>{action}{score !== undefined ? ` · ${score}%` : ''}</strong><ArrowRight size={17}/></div>
  </Link>
}
