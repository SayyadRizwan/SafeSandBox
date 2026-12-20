import { ShieldCheck, UserRound } from 'lucide-react'
import SpeakButton from '../../voice/SpeakButton.jsx'

export default function ChatMessage({ message, guideName }) {
  const guide = message.role === 'guide'
  return <div className={`chat-message-row ${guide ? 'from-guide' : 'from-learner'}`}>
    {guide && <span className="guide-avatar" aria-hidden="true"><ShieldCheck size={18}/></span>}
    <div className={`chat-bubble ${guide ? 'guide-bubble' : 'learner-bubble'} ${message.tip ? 'tip-bubble' : ''} ${message.reaction || ''}`}>
      {guide && <div className="chat-bubble-top"><strong className="bubble-author">{guideName}</strong><SpeakButton text={message.text} compact/></div>}
      <p dir="auto">{message.text}</p>
    </div>
    {!guide && <span className="learner-avatar" aria-hidden="true"><UserRound size={17}/></span>}
  </div>
}
